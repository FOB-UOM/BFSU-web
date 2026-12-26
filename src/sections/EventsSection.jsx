import React from 'react';
import { Container } from '../components/ui/Container';
import { Typography } from '../components/ui/Typography';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { EventRow } from '../components/EventRow';
import { getEvents } from '../utils/content';
import { siteConfig } from '../data/siteConfig';

export const EventsSection = () => {
    const all = getEvents().filter((e) => e.showOnHome !== false);
    const hasUpcoming = all.some((e) => e.status === 'upcoming');
    // Keep upcoming dates first. Reserve room for the Union's own programme,
    // then sort past entries chronologically (most recent first) so dates read cleanly.
    const recent = all.filter(e => e.status !== 'upcoming');
    const union = recent.filter(e => e.society === 'BFSU' && e.sources?.length);
    const upcoming = all.filter(e => e.status === 'upcoming');
    const pastPool = [...new Set([...union.slice(0, 2), ...recent])].slice(0, Math.max(0, 4 - upcoming.length));
    pastPool.sort((a, b) => String(b.isoDate || '').localeCompare(String(a.isoDate || '')));
    const items = [...upcoming, ...pastPool].slice(0, 4);

    return (
        <section id="events" className="relative py-16 sm:py-24">
            <Container>
                <Reveal className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 md:flex-row md:items-end">
                    <div className="max-w-2xl">

                        <Typography variant="h2">
                            Student activities
                        </Typography>
                        <Typography variant="p" className="mt-5">
                            From the first day on campus to school outreach, see what students have organised together.
                        </Typography>
                    </div>
                    <Button to="/events" variant="secondary" arrow className="self-start md:self-auto">View all events</Button>
                </Reveal>

                {!hasUpcoming && (
                    <Reveal className="mb-7 text-sm text-bfsu-muted sm:text-base">
                        No upcoming events have been announced yet. Follow our{' '}
                        <a
                            href={siteConfig.social.facebook.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-underline font-semibold text-bfsu-gold-text hover:text-bfsu-ink"
                        >
                            Facebook page<span className="sr-only"> (opens in a new tab)</span>
                        </a>{' '}
                        for the latest.
                    </Reveal>
                )}

                <div>
                    {items.map((event, i) => (
                        <Reveal key={event.slug} delay={i * 80}>
                            <EventRow event={event} deferCover />
                        </Reveal>
                    ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-6">
                    <Button to="/events?society=BFSU" variant="ghost" arrow>Union activities</Button>
                    <Button to="/events/sarasavi-panhida-2025" variant="ghost" arrow>A/L outreach</Button>
                    <Button to="/events?category=Sports" variant="ghost" arrow>Sport</Button>
                </div>
            </Container>
        </section>
    );
};
