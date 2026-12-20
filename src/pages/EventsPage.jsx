import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ArchiveImage } from '../components/ArchiveImage';
import React, { useMemo, useState } from 'react';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/PageHeader';
import { Reveal } from '../components/ui/Reveal';
import { EventRow } from '../components/EventRow';
import { FilterBar } from '../components/ui/FilterBar';
import { getEvents, DEPARTMENTS, optionsFor, yearOf, yearOptions } from '../utils/content';
import { useFilters } from '../utils/useFilters';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../utils/usePageMeta';

const KEYS = ['dept', 'society', 'category', 'year'];

const FILTERS = [
    { id: 'all', label: 'All' },
    { id: 'upcoming', label: 'Upcoming' },
    { id: 'completed', label: 'Past & archive' },
];

export const EventsPage = () => {
    usePageMeta({ title: 'Events', description: 'Upcoming and past events organised by the Business Faculty Students’ Union.' });
    const all = useMemo(() => getEvents(), []);
    const trip = all.find(event => event.slug === 'hanthana-trip-batch-24');
    const [filter, setFilter] = useState('all');
    const { values, set, reset, active } = useFilters(KEYS);

    const base = useMemo(
        () => all.filter((e) => (values.dept === 'all' || e.department === values.dept) && (values.society === 'all' || e.society === values.society) && (values.category === 'all' || e.category === values.category) && (values.year === 'all' || yearOf(e) === values.year)),
        [all, values]
    );
    const fields = [
        { key: 'dept', label: 'Department', allLabel: 'All departments', options: DEPARTMENTS.filter((d) => all.some((i) => i.department === d.id)) },
        { key: 'society', label: 'Society', allLabel: 'All societies', options: optionsFor(all, 'society').map((s) => ({ id: s, label: s })) },
        { key: 'category', label: 'Category', allLabel: 'All categories', options: optionsFor(all, 'category').map((s) => ({ id: s, label: s })) },
        { key: 'year', label: 'Year', allLabel: 'All years', options: yearOptions(all).map((y) => ({ id: y, label: y })) },
    ];
    const counts = {
        all: base.length,
        upcoming: base.filter((e) => e.status === 'upcoming').length,
        completed: base.filter((e) => e.status !== 'upcoming').length,
    };

    const visible = base.filter((e) => (filter === 'all' ? true : filter === 'upcoming' ? e.status === 'upcoming' : e.status !== 'upcoming'));

    // Group by year (undated events go last under "Earlier")
    const groups = useMemo(() => {
        const map = new Map();
        visible.forEach((e) => {
            const y = yearOf(e);
            const key = e.status === 'upcoming' ? 'Upcoming' : y || 'Date to be confirmed';
            if (!map.has(key)) map.set(key, []);
            map.get(key).push(e);
        });
        return [...map.entries()];
    }, [visible]);

    return (
        <>
            <PageHeader

                title="Events"
                media={trip?.cover && !active && filter === 'all' && (
                    <Link to={`/events/${trip.slug}`} className="event-portrait">
                        <ArchiveImage src={trip.cover} sizes="(min-width: 950px) 400px, 100vw" />
                        <span>Hanthana, Batch 24 <ArrowUpRight size={16} aria-hidden="true" /></span>
                    </Link>
                )}
                lead="Find student competitions, celebrations, workshops and community projects by year or organiser."
            />
            <section className="pb-20 sm:pb-28">
                <Container>
                    <FilterBar fields={fields} values={values} onChange={set} onReset={reset} active={active} resultText={`${visible.length} event${visible.length === 1 ? '' : 's'} shown.`} />
                    <div role="group" aria-label="Event status" className="mb-10 flex flex-wrap gap-2">
                        {FILTERS.map((f) => (
                            <button
                                key={f.id}
                                type="button"
                                aria-pressed={filter === f.id}
                                onClick={() => setFilter(f.id)}
                                className={`rounded-full border px-5 py-2 text-xs font-semibold transition-colors duration-200 ${
                                    filter === f.id
                                        ? 'border-transparent bg-bfsu-btn text-bfsu-btn-fg'
                                        : 'border-bfsu-line text-bfsu-muted hover:border-bfsu-line-strong hover:text-bfsu-ink'
                                }`}
                            >
                                {f.label} <span className="ml-1 font-normal">{counts[f.id]}</span>
                            </button>
                        ))}
                    </div>

                    {visible.length === 0 && !active && (
                        <div className="rounded-2xl border border-dashed border-bfsu-line-strong px-6 py-10 text-center text-bfsu-muted">
                            <p className="font-medium text-bfsu-ink">No upcoming events have been announced yet.</p>
                            <p className="mt-2 text-sm">
                                Follow the union on{' '}
                                <a href={siteConfig.social.facebook.url} target="_blank" rel="noopener noreferrer" className="link-underline font-semibold text-bfsu-gold-text hover:text-bfsu-ink">
                                    Facebook<span className="sr-only"> (opens in a new tab)</span>
                                </a>{' '}
                                or{' '}
                                <a href={siteConfig.social.linkedin.url} target="_blank" rel="noopener noreferrer" className="link-underline font-semibold text-bfsu-gold-text hover:text-bfsu-ink">
                                    LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                                </a>{' '}
                                for announcements.
                            </p>
                        </div>
                    )}

                    {visible.length === 0 && active && <p className="rounded-2xl border border-dashed border-bfsu-line-strong px-6 py-10 text-center text-bfsu-muted">No events match these filters. Clear a filter to see more.</p>}

                    {groups.map(([label, events]) => (
                        <div key={label} className="mb-12 last:mb-0">
                            <Reveal as="h2" className="mb-6 type-h3 text-bfsu-gold-text">
                                {label}
                            </Reveal>
                            <div className="events-feed">
                                {events.map((event, i) => (
                                    <Reveal key={event.slug} delay={Math.min(i, 4) * 60}>
                                        <EventRow event={event} />
                                    </Reveal>
                                ))}
                            </div>
                        </div>
                    ))}
                </Container>
            </section>
        </>
    );
};
