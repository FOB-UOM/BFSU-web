import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/PageHeader';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { Eyebrow, Typography } from '../components/ui/Typography';
import { faculty } from '../data/facultyData';
import { departments } from '../data/departmentsData';
import { usePageMeta } from '../utils/usePageMeta';

const Fact = ({ k, v }) => (
    <div className="border-t border-bfsu-line py-5">
        <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-bfsu-muted">{k}</dt>
        <dd className="mt-1 text-2xl font-semibold text-bfsu-ink">{v}</dd>
    </div>
);

export const AcademicsPage = () => {
    usePageMeta({ title: 'Academics', description: 'The Faculty of Business, University of Moratuwa: the BBSc (Hons) programme and the departments of Decision Sciences, Industrial Management and Management of Technology.' });
    const p = faculty.degreeProgram;
    return (
        <>
            <PageHeader eyebrow="Academics" title={<>Faculty of <span className="text-bfsu-gold-text">Business</span></>} lead="A four-year Bachelor of Business Science (Honours) with three specialisations, taught across three departments of the University of Moratuwa." />

            <section className="pb-16 sm:pb-24">
                <Container>
                    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                        <Reveal className="lg:col-span-7">
                            <Eyebrow>The programme</Eyebrow>
                            <Typography variant="h3" className="mb-5">{p.name}</Typography>
                            <Typography variant="p">{p.structure}</Typography>
                            <Typography variant="p" className="mt-4">
                                The Faculty was established on 8 February 2017 by Gazette Extraordinary No. 2005/12. Its current Dean is {faculty.currentDean.name}, who took office on 15 September 2026.
                            </Typography>
                            <div className="mt-7 flex flex-wrap gap-3">
                                <Button to="/resources?group=curriculum" arrow>Curricula & handbooks</Button>
                                <Button href={faculty.officialUrl} variant="secondary">Official faculty site</Button>
                            </div>
                        </Reveal>
                        <Reveal delay={90} className="lg:col-span-5">
                            <dl className="grid grid-cols-2 gap-x-8">
                                <Fact k="Duration" v={`${p.durationYears} years`} />
                                <Fact k="Credits" v={p.totalCredits} />
                                <Fact k="Research project" v={`${p.creditBreakdown2020Prospectus.researchProject} credits`} />
                                <Fact k="Industrial internship" v={`${p.creditBreakdown2020Prospectus.industrialInternship} credits`} />
                            </dl>
                            <p className="mt-3 text-xs text-bfsu-muted">Credit breakdown from the 2020 prospectus. Check your own intake's curriculum for exact figures.</p>
                        </Reveal>
                    </div>
                </Container>
            </section>

            <section aria-labelledby="specs" className="border-y border-bfsu-line bg-bfsu-subtle/50 py-16 sm:py-24">
                <Container>
                    <Reveal className="mb-10"><Eyebrow>Specialisations at a glance</Eyebrow><Typography variant="h2" id="specs">BA · BPM · FSM</Typography></Reveal>
                    <Reveal className="overflow-x-auto">
                        <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
                            <caption className="sr-only">Comparison of the three specialisations</caption>
                            <thead>
                                <tr className="border-b border-bfsu-line-strong">
                                    <th scope="col" className="w-36 py-3 pr-4 text-xs font-semibold uppercase tracking-wider text-bfsu-muted"><span className="sr-only">Attribute</span></th>
                                    {departments.map((d) => (
                                        <th key={d.slug} scope="col" className="py-3 pr-6 align-bottom">
                                            <Link to={`/academics/${d.slug}`} className="link-underline text-base font-semibold text-bfsu-ink hover:text-bfsu-gold-text">{d.specialization.name} ({d.specialization.code})</Link>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="align-top text-bfsu-muted">
                                {[
                                    ['Department', (d) => d.name],
                                    ['Focus areas', (d) => d.specialization.focusAreas.join('; ')],
                                    ['Minors', (d) => (d.minors.length ? d.minors.map((m) => `${m.name} (${m.code})`).join('; ') : 'None listed')],
                                    ['Postgraduate', (d) => d.postgraduate.map((x) => x.name).join('; ')],
                                    ['Student society', (d) => d.society.toUpperCase()],
                                ].map(([label, fn]) => (
                                    <tr key={label} className="border-b border-bfsu-line">
                                        <th scope="row" className="py-4 pr-4 text-xs font-semibold uppercase tracking-wider text-bfsu-ink">{label}</th>
                                        {departments.map((d) => <td key={d.slug} className="py-4 pr-6 leading-relaxed">{fn(d)}</td>)}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </Reveal>
                    <p className="mt-6 text-xs text-bfsu-muted">Semesters 1–3 are a common foundation; specialisation runs from Semester 4. Confirm the selection process in the Academic Guidelines.</p>
                </Container>
            </section>

            <section className="py-16 sm:py-24">
                <Container>
                    <Reveal className="mb-10"><Eyebrow>Departments</Eyebrow><Typography variant="h2">Choose a department</Typography></Reveal>
                    <ul className="border-t border-bfsu-line">
                        {departments.map((d) => (
                            <li key={d.slug} className="border-b border-bfsu-line">
                                <Link to={`/academics/${d.slug}`} className="group grid items-center gap-4 py-8 sm:grid-cols-[18rem_1fr_auto]">
                                    <img src={d.logo} alt={`${d.name} logo`} width="575" height="72" loading="lazy" className="h-10 w-auto max-w-full rounded bg-white object-contain p-1" />
                                    <span className="text-bfsu-muted">Head: {d.head.name} · {d.specialization.name}</span>
                                    <ArrowRight aria-hidden="true" size={18} className="text-bfsu-gold-text transition-transform duration-300 group-hover:translate-x-1.5" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-6 inline-flex items-center gap-2 text-xs text-bfsu-muted">Department logos © their departments, shown for identification. <a href="https://uom.lk/business" target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1 font-semibold text-bfsu-gold-text">uom.lk/business <ArrowUpRight size={12} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a></p>
                </Container>
            </section>
        </>
    );
};
