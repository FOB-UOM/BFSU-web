import React from 'react';
import { Container } from '../components/ui/Container';
import { Typography, Eyebrow } from '../components/ui/Typography';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { EventRow } from '../components/EventRow';
import { getEvents } from '../utils/content';
import { siteConfig } from '../data/siteConfig';

export const EventsSection = () => {
    const all = getEvents().filter((e) => e.showOnHome !== false);
    const hasUpcoming = all.some((e) => e.status === 'upcoming');
    const items = all.slice(0, 3);

    return (
        <section id="events" className="relative py-16 sm:py-24">
            <Container>
                <Reveal className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 md:flex-row md:items-end">
                    <div className="max-w-2xl">
                        <Eyebrow>Community</Eyebrow>
                        <Typography variant="h2">
                            Our <span className="text-bfsu-gold-text">Events</span>
                        </Typography>
                        <Typography variant="p" className="mt-5">
                            Be a part of our vibrant student community. Explore memories from our workshops and celebrations.
                        </Typography>
                    </div>
                    <Button to="/events" variant="secondary" arrow className="self-start md:self-auto">View all events</Button>
                </Reveal>

                {!hasUpcoming && (
                    <Reveal className="mb-10 rounded-2xl border border-dashed border-bfsu-line-strong px-6 py-5 text-sm text-bfsu-muted sm:text-base">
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
                            <EventRow event={event} />
                        </Reveal>
                    ))}
                </div>
            </Container>
        </section>
    );
};
