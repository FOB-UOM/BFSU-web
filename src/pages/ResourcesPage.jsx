import React, { useMemo } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/PageHeader';
import { Reveal } from '../components/ui/Reveal';
import { FilterBar } from '../components/ui/FilterBar';
import { Eyebrow, Typography } from '../components/ui/Typography';
import { resources, groupLabels, intakeOptions, departmentOptions, supportContacts } from '../data/resourcesData';
import { useFilters } from '../utils/useFilters';
import { usePageMeta } from '../utils/usePageMeta';

const KEYS = ['dept', 'intake', 'group'];
const ORDER = ['utility', 'portal', 'curriculum', 'handbook', 'policy', 'support', 'career'];

export const ResourcesPage = () => {
    usePageMeta({ title: 'Student resources', description: 'Handbooks, curricula, academic calendar, LMS, library, research and career guidance for Faculty of Business students, organised by department and intake.' });
    const { values, set, reset, active } = useFilters(KEYS);
    const fields = [
        { key: 'dept', label: 'Department', allLabel: 'All departments', options: departmentOptions.filter((o) => o.id !== 'all') },
        { key: 'intake', label: 'Your intake', allLabel: 'All intakes', options: intakeOptions.filter((o) => o.id !== 'all') },
        { key: 'group', label: 'Type', allLabel: 'Everything', options: ORDER.map((g) => ({ id: g, label: groupLabels[g] })) },
    ];
    const visible = useMemo(() => resources.filter((r) =>
        (values.dept === 'all' || r.departments.includes('all') || r.departments.includes(values.dept)) &&
        (values.intake === 'all' || r.intakes.includes('all') || r.intakes.includes(values.intake)) &&
        (values.group === 'all' || r.group === values.group)), [values]);
    const grouped = ORDER.map((g) => [g, visible.filter((r) => r.group === g)]).filter(([, l]) => l.length);

    return (
        <>
            <PageHeader eyebrow="Student resources" title={<>Everything in <span className="text-bfsu-gold-text">one place</span></>} lead="Links to the official handbooks, curricula, timetables and tools you need, sorted by department and the year you joined. Documents open on the University of Moratuwa website." />
            <section className="pb-20 sm:pb-28">
                <Container>
                    <FilterBar fields={fields} values={values} onChange={set} onReset={reset} active={active} resultText={`${visible.length} resource${visible.length === 1 ? '' : 's'} shown. Resources that apply to everyone are always included.`} />
                    {grouped.map(([g, list]) => (
                        <Reveal key={g} className="mb-12 grid gap-4 md:grid-cols-12 md:gap-10">
                            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-bfsu-gold-text md:col-span-3">{groupLabels[g]}</h2>
                            <ul className="border-t border-bfsu-line md:col-span-9">
                                {list.map((r) => (
                                    <li key={r.url} className="border-b border-bfsu-line">
                                        <a href={r.url} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-4 py-4">
                                            <span><span className="font-semibold text-bfsu-ink group-hover:text-bfsu-gold-text">{r.name}</span>{r.note && <span className="block text-sm text-bfsu-muted">{r.note}</span>}</span>
                                            <ArrowUpRight size={16} aria-hidden="true" className="mt-1 shrink-0 text-bfsu-gold-text transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /><span className="sr-only"> (opens in a new tab)</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    ))}
                    {visible.length === 0 && <p className="text-bfsu-muted">Nothing matches these filters. Clear a filter to see more.</p>}

                    <div className="mt-16 border-t border-bfsu-line pt-12">
                        <Reveal className="mb-8 max-w-2xl"><Eyebrow>Who to ask</Eyebrow><Typography variant="h2">Student counsellors & UGS support</Typography></Reveal>
                        <div className="grid gap-12 md:grid-cols-2">
                            <ul>{supportContacts.counsellors.map((c) => <li key={c.email} className="border-t border-bfsu-line py-4"><p className="font-semibold text-bfsu-ink">{c.name}</p><p className="text-sm text-bfsu-muted">{c.unit}</p><a className="link-underline inline-flex items-center gap-1.5 text-sm font-semibold text-bfsu-gold-text" href={`mailto:${c.email}`}><Mail size={13} aria-hidden="true" />{c.email}</a>{c.phone && <p className="text-sm text-bfsu-muted">{c.phone}</p>}</li>)}</ul>
                            <ul>{supportContacts.ugs.map((c) => <li key={c.email} className="border-t border-bfsu-line py-4"><p className="font-semibold text-bfsu-ink">{c.name}</p><p className="text-sm text-bfsu-muted">{c.scope}</p><a className="link-underline inline-flex items-center gap-1.5 text-sm font-semibold text-bfsu-gold-text" href={`mailto:${c.email}`}><Mail size={13} aria-hidden="true" />{c.email}</a></li>)}<li className="border-t border-bfsu-line pt-4 text-xs text-bfsu-muted">{supportContacts.note}</li></ul>
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
};
