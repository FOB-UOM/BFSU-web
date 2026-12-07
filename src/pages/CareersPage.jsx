import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown, Clock, MapPin } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/PageHeader';
import { Reveal } from '../components/ui/Reveal';
import { PillGroup } from '../components/ui/FilterBar';
import { Eyebrow, Typography } from '../components/ui/Typography';
import careerData from '../data/careerOpportunities.json';
import { careerPathways } from '../data/careerPathwaysData';
import { locationOptions, matchesFilters, splitListings, urgencyLabel } from '../utils/careers';
import { formatDate } from '../utils/format';
import { useFilters } from '../utils/useFilters';
import { usePageMeta } from '../utils/usePageMeta';

const KEYS = ['track', 'type', 'location'];
const TRACKS = [{ id: 'all', label: 'All' }, ...careerData.tracks.map((t) => ({ id: t.code, label: t.code }))];
const TYPES = [
    { id: 'all', label: 'All types' },
    { id: 'Internship', label: 'Internship' },
    { id: 'Management Trainee', label: 'Management trainee' },
    { id: 'Graduate / Entry-Level', label: 'Graduate' },
];

const Badge = ({ status }) => {
    const soon = status.state === 'soon';
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${soon ? 'bg-bfsu-btn text-bfsu-btn-fg' : 'border border-bfsu-line-strong text-bfsu-gold-text'}`}>
            <Clock size={12} aria-hidden="true" />{urgencyLabel(status)}
        </span>
    );
};

const Listing = ({ o }) => (
    <Reveal as="li" className="grid gap-4 border-b border-bfsu-line py-7 md:grid-cols-[1fr_15rem] md:gap-10">
        <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                <Badge status={o.status} />
                <span className="text-xs font-semibold uppercase tracking-wider text-bfsu-muted">{o.type || 'Scholarship'}</span>
                {(o.tracks || []).map((t) => (
                    <span key={t} className="rounded-full border border-bfsu-line px-2.5 py-0.5 text-[0.68rem] font-semibold tracking-wider text-bfsu-muted">{t}</span>
                ))}
            </div>
            <h3 className="text-xl font-semibold leading-snug text-bfsu-ink">{o.title}</h3>
            <p className="mt-1 text-bfsu-muted">
                {o.employer || o.provider}
                {o.location && (
                    <span className="ml-2 inline-flex items-center gap-1 text-sm">
                        <MapPin size={13} aria-hidden="true" />
                        {o.location}{o.workMode ? ` · ${o.workMode}` : ''}
                    </span>
                )}
            </p>
            {(o.eligibility || o.benefits) && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-bfsu-muted">{o.eligibility || o.benefits}</p>}
            {(o.closingDateNote || o.statusNote) && <p className="mt-2 max-w-2xl text-sm text-bfsu-muted">{o.closingDateNote || o.statusNote}</p>}
        </div>
        <div className="flex flex-col gap-2 md:items-end md:text-right">
            <p className="text-sm text-bfsu-ink">{o.closingDate ? <>Closes <strong>{formatDate(o.closingDate)}</strong></> : 'No fixed closing date'}</p>
            <p className="text-xs text-bfsu-muted">Last verified {formatDate(o.verifiedDate)}{o.sourcePortal ? ` · via ${o.sourcePortal}` : ''}</p>
            <a
                href={o.applicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-1 inline-flex h-11 items-center gap-2 self-start rounded-full bg-bfsu-btn px-6 text-xs font-semibold uppercase tracking-wider text-bfsu-btn-fg shadow-soft transition-[background-color,transform] duration-300 hover:-translate-y-px hover:bg-bfsu-btn-hover md:self-end"
            >
                Apply
                <ArrowUpRight size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <span className="sr-only"> for {o.title} at {o.employer || o.provider} (opens in a new tab)</span>
            </a>
            {o.officialPortalUrl && (
                <a href={o.officialPortalUrl} target="_blank" rel="noopener noreferrer" className="link-underline text-xs font-semibold text-bfsu-gold-text">
                    Employer portal<span className="sr-only"> (opens in a new tab)</span>
                </a>
            )}
        </div>
    </Reveal>
);

export const CareersPage = () => {
    usePageMeta({
        title: 'Career Hub',
        description:
            'Career pathways and verified internships, management trainee programmes, graduate roles and scholarships for Business Analytics, Business Process Management and Financial Services Management students.',
    });
    const { values, set, reset, active } = useFilters(KEYS);

    // Re-evaluate expiry every 5 minutes and whenever the tab becomes visible again.
    const [now, setNow] = useState(() => new Date());
    useEffect(() => {
        const tick = () => setNow(new Date());
        const t = setInterval(tick, 5 * 60 * 1000);
        document.addEventListener('visibilitychange', tick);
        return () => {
            clearInterval(t);
            document.removeEventListener('visibilitychange', tick);
        };
    }, []);

    const jobs = useMemo(
        () => splitListings([...careerData.fixedDeadlineOpportunities, ...careerData.rollingOpportunities], now),
        [now]
    );
    const sch = useMemo(() => splitListings(careerData.scholarshipsAndFellowships, now), [now]);
    const locations = useMemo(() => locationOptions(jobs.visible), [jobs.visible]);

    const shownJobs = jobs.visible.filter((o) => matchesFilters(o, values));
    const shownSch = values.type === 'all' && values.location === 'all'
        ? sch.visible.filter((o) => matchesFilters(o, { track: values.track }))
        : [];
    const hidden = jobs.hiddenCount + sch.hiddenCount;

    const groups = useMemo(() => {
        const m = new Map();
        careerData.permanentCareerResources
            .filter((r) => values.track === 'all' || (r.tracks || []).includes(values.track))
            .forEach((r) => {
                if (!m.has(r.category)) m.set(r.category, []);
                m.get(r.category).push(r);
            });
        return [...m.entries()];
    }, [values.track]);

    const selectTrackAndScroll = (code) => {
        set('track', code);
        const el = document.getElementById('open-vacancies');
        if (el) el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    };

    return (
        <>
            <PageHeader
                eyebrow="Career Hub"
                title={<>Pathways &amp; openings, <span className="text-bfsu-gold-text">kept honest</span></>}
                lead="Explore graduate career pathways for BA, BPM and FSM alongside verified internships, management trainee programmes and graduate roles. A listing disappears the moment its closing date passes in Sri Lanka."
            />

            <section aria-labelledby="pathways-heading" className="pb-14 sm:pb-20">
                <Container>
                    <Reveal className="mb-8 max-w-2xl">
                        <Eyebrow>Graduate pathways</Eyebrow>
                        <Typography variant="h2" id="pathways-heading">Where each <span className="text-bfsu-gold-text">specialisation</span> leads</Typography>
                        <Typography variant="p" className="mt-3">
                            Typical professional roles and industries for Business Analytics, Business Process Management and Financial Services Management graduates.
                        </Typography>
                    </Reveal>
                    <div className="grid gap-6 lg:grid-cols-3">
                        {careerPathways.map((p, i) => {
                            const selected = values.track === p.code;
                            const openCount = jobs.visible.filter((o) => (o.tracks || []).includes(p.code)).length;
                            return (
                                <Reveal
                                    key={p.code}
                                    delay={i * 70}
                                    as="article"
                                    className={`flex flex-col rounded-2xl border bg-bfsu-surface p-6 shadow-soft transition-colors ${
                                        selected ? 'border-bfsu-gold-text' : 'border-bfsu-line'
                                    }`}
                                >
                                    <div className="flex items-baseline justify-between gap-3">
                                        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-bfsu-gold-text">{p.code}</span>
                                        <span className="text-xs text-bfsu-muted">{openCount} open listing{openCount === 1 ? '' : 's'}</span>
                                    </div>
                                    <h3 className="mt-2 text-xl font-semibold text-bfsu-ink">{p.name}</h3>
                                    <p className="mt-1 text-xs text-bfsu-muted">{p.department}</p>
                                    <p className="mt-3 text-sm leading-relaxed text-bfsu-muted">{p.summary}</p>

                                    <p className="mt-5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-bfsu-gold-text">Typical roles</p>
                                    <ul className="mt-2 space-y-1.5 text-sm text-bfsu-ink">
                                        {p.roles.map((role) => (
                                            <li key={role} className="flex gap-2.5">
                                                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bfsu-gold" />
                                                <span>{role}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <p className="mt-4 text-xs leading-relaxed text-bfsu-muted">{p.alignment}</p>

                                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-bfsu-line pt-5">
                                        <button
                                            type="button"
                                            onClick={() => selectTrackAndScroll(selected ? 'all' : p.code)}
                                            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-bfsu-gold-text transition-colors hover:text-bfsu-ink"
                                        >
                                            {selected ? 'Showing this track' : `Filter ${p.code} openings`}
                                            <ArrowRight size={14} aria-hidden="true" />
                                        </button>
                                        <Link to={`/academics/${p.deptSlug}`} className="link-underline text-xs font-semibold text-bfsu-muted hover:text-bfsu-ink">
                                            Department page
                                        </Link>
                                    </div>
                                </Reveal>
                            );
                        })}
                    </div>
                </Container>
            </section>

            <section id="open-vacancies" aria-labelledby="vacancies-heading" className="scroll-mt-28 border-t border-bfsu-line pb-12 pt-14 sm:pt-20">
                <Container>
                    <Reveal className="mb-8 max-w-2xl">
                        <Eyebrow>Live vacancies</Eyebrow>
                        <Typography variant="h2" id="vacancies-heading">Current <span className="text-bfsu-gold-text">opportunities</span></Typography>
                    </Reveal>

                    <div className="mb-8 flex flex-col gap-4 border-y border-bfsu-line py-5">
                        <PillGroup label="Track" options={TRACKS} value={values.track} onChange={(v) => set('track', v)} />
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <PillGroup label="Type" options={TYPES} value={values.type} onChange={(v) => set('type', v)} />
                            <label className="flex max-w-full flex-wrap items-center gap-2.5">
                                <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-bfsu-muted">Location</span>
                                <span className="relative max-w-full">
                                    <select
                                        aria-label="Filter by location"
                                        value={values.location}
                                        onChange={(e) => set('location', e.target.value)}
                                        className="h-10 max-w-full appearance-none rounded-full border border-bfsu-line-strong bg-bfsu-bg pl-4 pr-9 text-xs font-semibold uppercase tracking-wider text-bfsu-ink transition-colors hover:border-bfsu-gold-text focus-visible:outline-none"
                                    >
                                        <option value="all">Any location</option>
                                        {locations.map((loc) => (
                                            <option key={loc} value={loc}>{loc}</option>
                                        ))}
                                    </select>
                                    <ChevronDown size={14} aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-bfsu-muted" />
                                </span>
                            </label>
                        </div>
                        {active && (
                            <button type="button" onClick={reset} className="self-start text-xs font-semibold uppercase tracking-wider text-bfsu-gold-text hover:text-bfsu-ink">
                                Clear filters
                            </button>
                        )}
                    </div>

                    <p role="status" aria-live="polite" className="mb-2 text-sm text-bfsu-muted">
                        {shownJobs.length} open listing{shownJobs.length === 1 ? '' : 's'}{active ? ' matching your filters' : ''}. Last full check: {formatDate(careerData.lastVerifiedDate)}.
                        {hidden > 0 && ` ${hidden} closed or unverified listing${hidden === 1 ? ' is' : 's are'} hidden.`}
                    </p>
                    {shownJobs.length > 0 ? (
                        <ul>{shownJobs.map((o) => <Listing key={o.id} o={o} />)}</ul>
                    ) : (
                        <div className="my-8 rounded-2xl border border-dashed border-bfsu-line-strong px-6 py-10 text-center">
                            <p className="font-medium text-bfsu-ink">{active ? 'No open listings match these filters.' : 'No open listings right now.'}</p>
                            <p className="mt-2 text-sm text-bfsu-muted">
                                {active ? 'Try another track or location, or use' : 'New openings are added after each weekly check. Meanwhile, use'} the permanent career portals below.
                            </p>
                        </div>
                    )}
                    <p className="mt-6 rounded-xl bg-bfsu-subtle px-5 py-4 text-sm leading-relaxed text-bfsu-muted">
                        The union lists these openings as a courtesy and is not the employer. Deadlines can change, so confirm on the employer&apos;s page before you apply. Never pay a fee to apply; report suspicious adverts to the Career Guidance Unit.
                    </p>
                </Container>
            </section>

            {shownSch.length > 0 && (
                <section className="border-t border-bfsu-line py-12 sm:py-16">
                    <Container>
                        <Reveal className="mb-6">
                            <Eyebrow>Scholarships &amp; fellowships</Eyebrow>
                            <Typography variant="h2">Study further</Typography>
                        </Reveal>
                        <ul>{shownSch.map((o) => <Listing key={o.id} o={o} />)}</ul>
                    </Container>
                </section>
            )}

            <section className="border-t border-bfsu-line bg-bfsu-subtle/50 py-16 sm:py-24">
                <Container>
                    <Reveal className="mb-10 max-w-2xl">
                        <Eyebrow>Always available</Eyebrow>
                        <Typography variant="h2">Permanent career portals</Typography>
                        <Typography variant="p" className="mt-4">
                            These stay here even when no dated vacancy is open. Bookmark the employers you want to follow.
                        </Typography>
                    </Reveal>
                    <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
                        {groups.map(([cat, list]) => (
                            <div key={cat}>
                                <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-bfsu-gold-text">{cat}</h3>
                                <ul className="border-t border-bfsu-line">
                                    {list.map((r) => (
                                        <li key={r.url} className="border-b border-bfsu-line py-3">
                                            <a href={r.url} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-4">
                                                <span>
                                                    <span className="font-semibold text-bfsu-ink group-hover:text-bfsu-gold-text">{r.name}</span>
                                                    {r.description && <span className="block text-sm text-bfsu-muted">{r.description}</span>}
                                                </span>
                                                <ArrowUpRight size={16} aria-hidden="true" className="mt-1 shrink-0 text-bfsu-gold-text transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                                <span className="sr-only"> (opens in a new tab)</span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>
        </>
    );
};
