import React, { useMemo, useState } from 'react';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/PageHeader';
import { Reveal } from '../components/ui/Reveal';
import { EventRow } from '../components/EventRow';
import { getEvents } from '../utils/content';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../utils/usePageMeta';

const FILTERS = [
    { id: 'all', label: 'All' },
    { id: 'upcoming', label: 'Upcoming' },
    { id: 'completed', label: 'Completed' },
];

export const EventsPage = () => {
    usePageMeta({ title: 'Events', description: 'Upcoming and past events organised by the Business Faculty Students’ Union.' });
    const all = useMemo(() => getEvents(), []);
    const [filter, setFilter] = useState('all');

    const counts = useMemo(
        () => ({
            all: all.length,
            upcoming: all.filter((e) => e.status === 'upcoming').length,
            completed: all.filter((e) => e.status !== 'upcoming').length,
        }),
        [all]
    );

    const visible = all.filter((e) => (filter === 'all' ? true : filter === 'upcoming' ? e.status === 'upcoming' : e.status !== 'upcoming'));

    // Group by year (undated events go last under "Earlier")
    const groups = useMemo(() => {
        const map = new Map();
        visible.forEach((e) => {
            const key = e.status === 'upcoming' ? 'Upcoming' : e.isoDate ? e.isoDate.slice(0, 4) : 'Date to be confirmed';
            if (!map.has(key)) map.set(key, []);
            map.get(key).push(e);
        });
        return [...map.entries()];
    }, [visible]);

    return (
        <>
            <PageHeader
                eyebrow="Community"
                title="Events"
                lead="Stay updated with the latest happenings and past activities."
            />
            <section className="pb-20 sm:pb-28">
                <Container>
                    <div role="group" aria-label="Filter events" className="mb-10 flex flex-wrap gap-2">
                        {FILTERS.map((f) => (
                            <button
                                key={f.id}
                                type="button"
                                aria-pressed={filter === f.id}
                                onClick={() => setFilter(f.id)}
                                className={`rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors duration-200 ${
                                    filter === f.id
                                        ? 'border-transparent bg-bfsu-btn text-bfsu-btn-fg'
                                        : 'border-bfsu-line text-bfsu-muted hover:border-bfsu-line-strong hover:text-bfsu-ink'
                                }`}
                            >
                                {f.label} <span className="ml-1 opacity-70">{counts[f.id]}</span>
                            </button>
                        ))}
                    </div>

                    {visible.length === 0 && (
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

                    {groups.map(([label, events]) => (
                        <div key={label} className="mb-12 last:mb-0">
                            <Reveal as="h2" className="mb-6 flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.22em] text-bfsu-gold-text">
                                {label}
                                <span aria-hidden="true" className="h-px flex-1 bg-bfsu-line" />
                            </Reveal>
                            <div className="max-w-5xl">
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
