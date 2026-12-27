import { Snow } from '../components/Snow';
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Briefcase, Mail } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { Eyebrow } from '../components/ui/Typography';
import { SectionHead } from '../components/ui/SectionHead';
import { OrgMark } from '../components/ui/OrgMark';
import { EventRow } from '../components/EventRow';
import { departments } from '../data/departmentsData';
import { societies } from '../data/societiesData';
import { resources, intakeOptions } from '../data/resourcesData';
import { getEvents } from '../utils/content';
import { NotFoundPage } from './NotFoundPage';
import { usePageMeta } from '../utils/usePageMeta';

const Block = ({ title, children }) => (
    <div>
        <h2 className="mb-3 text-xs font-semibold text-bfsu-gold-text">{title}</h2>
        {children}
    </div>
);

const linkCls = 'link-underline inline-flex items-center gap-1.5 font-semibold text-bfsu-ink hover:text-bfsu-gold-text';
const URL_LABELS = {
    undergraduate: 'Undergraduate programme',
    postgraduate: 'Postgraduate programmes',
    facebook: 'Department Facebook',
    overview: 'Department overview',
    department: 'Department website',
};

export const DepartmentPage = () => {
    const { dept } = useParams();
    const d = departments.find((x) => x.slug === dept);
    usePageMeta({
        title: d?.name || 'Department not found',
        description: d
            ? `${d.name}: ${d.specialization.name} (${d.specialization.code}) specialisation, minors, postgraduate programmes, resources, events and student society.`
            : undefined,
    });
    if (!d) return <NotFoundPage what="department" backTo="/academics" backLabel="Return to Academics" />;

    const official = d.officialUrls.department || d.officialUrls.overview || d.officialUrls.undergraduate;
    const society = societies.find((s) => s.id === d.society);
    const deptDocs = resources.filter(
        (r) => ['curriculum', 'handbook'].includes(r.group) && (r.departments.includes('all') || r.departments.includes(d.slug))
    );
    const extraResources = resources.filter(
        (r) => !['curriculum', 'handbook'].includes(r.group) && r.departments.includes(d.slug)
    );
    const allDocs = [...deptDocs, ...extraResources];
    const events = getEvents().filter((e) => e.department === d.code).slice(0, 3);
    const intakeLabel = (id) => intakeOptions.find((o) => o.id === id)?.label || id;

    return (
        <>
            <header className="department page-title">
            <Snow />
                <Container>
                    <Link
                        to="/academics"
                        className="group mb-8 inline-flex items-center gap-2 text-sm font-semibold text-bfsu-muted transition-colors hover:text-bfsu-gold-text"
                    >
                        <ArrowLeft size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1" />
                        All academics
                    </Link>
                    <div className="grid items-end gap-8 lg:grid-cols-12">
                        <div className="animate-rise lg:col-span-8">
                            <Eyebrow>{d.name}</Eyebrow>
                            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-bfsu-ink sm:text-5xl md:text-6xl">
                                {d.specialization.name} <span className="whitespace-nowrap text-bfsu-gold-text">({d.specialization.code})</span>
                            </h1>
                            <p className="mt-4 max-w-2xl text-base leading-relaxed text-bfsu-muted sm:text-lg">
                                BBSc (Hons) specialisation offered by the {d.name}
                                {d.foundedYear ? `, founded in ${d.foundedYear}` : ''}.
                            </p>
                            {d.specialization.introducedYear && (
                                <p className="mt-2 text-sm text-bfsu-muted">
                                    Introduced in {d.specialization.introducedYear}. First graduating batch: {d.specialization.firstGraduatingBatch}.
                                </p>
                            )}
                        </div>
                        <div className="lg:col-span-4 lg:justify-self-end">
                            <a className="inline-flex max-w-full flex-col items-start gap-3 lg:items-end"
                                href={official} target="_blank" rel="noopener noreferrer">
                                <img src={d.logo} alt="" width="575" height="72"
                                    className="h-auto w-full max-w-sm rounded border border-bfsu-line bg-white p-3" />
                                <span className="link-underline text-sm font-semibold text-bfsu-gold-text">
                                    {d.officialUrls.undergraduate ? 'Undergraduate programme' : 'Department website'}
                                    <ArrowUpRight className="ml-1 inline" size={15} aria-hidden />
                                    <span className="sr-only"> (opens in a new tab)</span>
                                </span>
                            </a>
                        </div>
                    </div>
                </Container>
            </header>

            <section className="pb-16 sm:pb-24">
                <Container>
                    <Reveal className="grid gap-12 lg:grid-cols-12">
                        <div className="space-y-10 lg:col-span-7">
                            <Block title="Focus areas">
                                <ul className="grid gap-3 sm:grid-cols-2">
                                    {d.specialization.focusAreas.map((f) => (
                                        <li key={f} className="border-t border-bfsu-line py-3 text-base text-bfsu-ink">
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                            </Block>

                            <Block title="Minors">
                                {d.minors.length > 0 ? (
                                    <ul className="space-y-2">
                                        {d.minors.map((m) => (
                                            <li key={m.code} className="text-lg text-bfsu-ink">
                                                {m.name} <span className="whitespace-nowrap text-bfsu-muted">({m.code})</span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-bfsu-muted">No minor is listed for this department. See the curriculum for minors open to all students.</p>
                                )}
                            </Block>

                            {(d.affiliations?.length > 0 || d.initiatives?.length > 0) && (
                                <Block title="Affiliations & initiatives">
                                    {d.affiliations?.map((a) => (
                                        <p key={a.name} className="text-lg text-bfsu-ink">
                                            {a.name} <span className="text-bfsu-muted">(joined {a.joinedDate})</span>
                                            <span className="mt-1 block text-sm text-bfsu-muted">
                                                {a.benefits}.{' '}
                                                <a href={a.url} target="_blank" rel="noopener noreferrer" className={linkCls}>
                                                    Announcement
                                                    <ArrowUpRight size={13} aria-hidden="true" />
                                                    <span className="sr-only"> (opens in a new tab)</span>
                                                </a>
                                            </span>
                                        </p>
                                    ))}
                                    {d.initiatives?.map((i) => (
                                        <p key={i} className="mt-3 text-base font-medium text-bfsu-ink">{i}</p>
                                    ))}
                                </Block>
                            )}

                            <Block title="Postgraduate programmes">
                                <ul className="space-y-4">
                                    {d.postgraduate.map((p) => (
                                        <li key={p.name}>
                                            <a href={p.url} target="_blank" rel="noopener noreferrer" className={`${linkCls} text-lg`}>
                                                {p.name}
                                                <ArrowUpRight size={14} aria-hidden="true" />
                                                <span className="sr-only"> (opens in a new tab)</span>
                                            </a>
                                            {(p.level || p.duration) && (
                                                <p className="text-sm text-bfsu-muted">{[p.level, p.duration].filter(Boolean).join(', ')}</p>
                                            )}
                                            {p.contactEmail && (
                                                <p className="text-sm text-bfsu-muted">
                                                    Enquiries: <a className={linkCls} href={`mailto:${p.contactEmail}`}>{p.contactEmail}</a>
                                                </p>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </Block>
                        </div>

                        <aside className="space-y-6 lg:col-span-5" aria-label="Department contacts and links">
                            <div className="department-note">
                                <p className="text-[0.7rem] font-semibold text-bfsu-gold-text">Head of Department</p>
                                <p className="mt-2 text-xl font-semibold text-bfsu-ink">{d.head.name}</p>
                                <p className="text-sm text-bfsu-muted">{d.head.roles.join(', ')}</p>
                                <ul className="mt-4 space-y-1.5 text-sm">
                                    {d.head.email.map((e) => (
                                        <li key={e}>
                                            <a className={linkCls} href={`mailto:${e}`}>
                                                <Mail size={14} aria-hidden="true" />
                                                {e}
                                            </a>
                                        </li>
                                    ))}
                                    {d.head.phone && <li className="text-bfsu-muted">{d.head.phone}</li>}
                                </ul>
                            </div>

                            <div className="department-note">
                                <p className="text-[0.7rem] font-semibold text-bfsu-gold-text">Official pages</p>
                                <ul className="mt-3 space-y-2.5 text-sm">
                                    {Object.entries(d.officialUrls).map(([k, u]) => (
                                        <li key={k}>
                                            <a href={u} target="_blank" rel="noopener noreferrer" className={linkCls}>
                                                {URL_LABELS[k] || k}
                                                <ArrowUpRight size={14} aria-hidden="true" />
                                                <span className="sr-only"> (opens in a new tab)</span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {society && (
                                <div className="department-note">
                                    <p className="text-[0.7rem] font-semibold text-bfsu-gold-text">Departmental society</p>
                                    <Link to={`/societies/${society.id}`} className="society-entry group mt-3 flex items-center gap-4">
                                        <OrgMark name={society.name} short={society.shortName} logo={society.logo} />
                                        <span className="min-w-0">
                                            <span className="block font-semibold text-bfsu-ink group-hover:text-bfsu-gold-text">
                                                {society.name} ({society.shortName})
                                            </span>
                                            <span className="mt-0.5 block text-xs text-bfsu-muted">
                                                {society.flagshipInitiatives.map((f) => f.split(' (')[0]).join(', ')}
                                            </span>
                                        </span>
                                    </Link>
                                </div>
                            )}

                            <div className="department-note">
                                <p className="flex items-center gap-2 text-[0.7rem] font-semibold text-bfsu-gold-text">
                                    <Briefcase size={13} aria-hidden="true" />
                                    Career pathways
                                </p>
                                <p className="mt-2 text-sm text-bfsu-muted">
                                    Explore common roles, practical skills and further study for {d.specialization.name} ({d.specialization.code}) students.
                                </p>
                                <div className="mt-4">
                                    <Button to={`/careers?track=${d.specialization.code}`} variant="secondary" size="sm" arrow>
                                        {d.specialization.code} careers &amp; pathways
                                    </Button>
                                </div>
                            </div>
                        </aside>
                    </Reveal>
                </Container>
            </section>

            <section className="border-t border-bfsu-line py-14 sm:py-20">
                <Container>
                    <SectionHead

                        title="Department resources & curricula"
                        lead="Each document is labelled with the intakes it applies to. Open the one that matches your intake."
                        to={`/resources?dept=${d.slug}`}
                        linkLabel={`All resources for ${d.code}`}
                    />
                    <ul className="divide-y divide-bfsu-line border-y border-bfsu-line">
                        {allDocs.map((r) => (
                            <li key={r.url + r.name} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                                <div className="min-w-0">
                                    <a href={r.url} target="_blank" rel="noopener noreferrer" className={linkCls}>
                                        {r.name}
                                        <ArrowUpRight size={14} aria-hidden="true" />
                                        <span className="sr-only"> (opens in a new tab)</span>
                                    </a>
                                    {r.note && <p className="text-sm text-bfsu-muted">{r.note}</p>}
                                </div>
                                <span className="text-xs font-semibold text-bfsu-muted">
                                    {r.intakes.includes('all') ? 'All intakes' : r.intakes.map(intakeLabel).join(', ')}
                                </span>
                            </li>
                        ))}
                    </ul>
                </Container>
            </section>

            {events.length > 0 && (
                <section className="py-14 sm:py-20">
                    <Container>
                        <SectionHead

                            title="Related events"
                            to={`/events?dept=${d.code}`}
                            linkLabel={`All ${d.code} events`}
                        />
                        <div className="max-w-5xl">
                            {events.map((e) => (
                                <EventRow key={e.slug} event={e} />
                            ))}
                        </div>
                    </Container>
                </section>
            )}
        </>
    );
};
