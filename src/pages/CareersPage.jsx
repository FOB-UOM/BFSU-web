import { Link, useSearchParams } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { careerPathways } from '../data/careerPathwaysData';
import { departments } from '../data/departmentsData';
import { usePageMeta } from '../utils/usePageMeta';

const guide = 'Explore typical graduate roles, industries, practical skills and further study in Business Analytics, Business Process Management and Financial Services Management.';

function Pathway({ path }) {
    const department = departments.find(d => d.slug === path.deptSlug);
    const topics = [
        ['Typical roles', <ul className="space-y-1">{path.roles.map(role => <li key={role}>{role}</li>)}</ul>],
        ['Industries', path.sectors.join(', ')],
        ['Skills to develop', path.skills],
        ['A project to try', path.project],
        ['Professional qualifications', path.qualification],
        ['Further study', department.postgraduate.map(course => <p key={course.name}>{course.name}</p>)],
    ];
    return (
        <section aria-labelledby={path.code} className="grid gap-8 border-t border-bfsu-line py-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
            <div>
                <p className="mb-4 text-sm font-semibold text-bfsu-gold-text">{path.code}</p>
                <h2 className="type-h3" id={path.code}>{path.name}</h2>
                <p className="my-5 max-w-lg text-bfsu-muted">{path.summary}</p>
                <Link to={`/academics/${path.deptSlug}`} className="link-underline font-semibold text-bfsu-gold-text">{path.department}</Link>
            </div>
            <dl className="space-y-6">
                {topics.map(([label, value]) => <div key={label} className="grid gap-2 sm:grid-cols-[10rem_1fr] sm:gap-6">
                    <dt className="font-semibold">{label}</dt>
                    <dd className="text-bfsu-muted">{value}</dd>
                </div>)}
            </dl>
        </section>
    );
}

export function CareersPage() {
    usePageMeta({ title: 'Career pathways', description: guide });
    const [params] = useSearchParams();
    const chosen = careerPathways.find(p => p.code === params.get('track'));
    return <>
        <PageHeader title="Career pathways" lead={guide} />
        <Container>
            <nav aria-label="Compare career pathways" className="mb-7 flex flex-wrap gap-x-8 gap-y-2">
                {[{ code: '', name: 'All specialisations' }, ...careerPathways].map(p => {
                    const current = (chosen?.code || '') === p.code;
                    return <Link key={p.code} aria-current={current ? 'page' : undefined}
                        className={`py-3 font-semibold ${current ? 'border-b border-current text-bfsu-gold-text' : 'hover:underline'}`}
                        to={p.code ? `/careers?track=${p.code}` : '/careers'}>{p.code || p.name}</Link>;
                })}
            </nav>
            {(chosen ? [chosen] : careerPathways).map(p => <Pathway key={p.code} path={p} />)}
            <section className="border-t border-bfsu-line py-14 sm:py-20">
                <h2 className="type-h3">Planning your next step</h2>
                <p className="my-5 max-w-2xl text-bfsu-muted">Ask a lecturer which electives fit your interests. Check entry requirements with the department or professional body before choosing a qualification. The University’s Career Guidance Unit can help you prepare a CV and practise interviews.</p>
                <Button href="https://uom.lk/cgu" variant="ghost" arrow>Career Guidance Unit</Button>
            </section>
        </Container>
    </>;
}
