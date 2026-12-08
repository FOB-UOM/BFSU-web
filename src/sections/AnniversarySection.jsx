import React, { useEffect, useState } from 'react';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { AnniversaryArtwork } from '../components/AnniversaryArtwork';
import { siteConfig } from '../data/siteConfig';
import { daysBetween, sriLankaToday } from '../utils/time';

/**
 * 10th Anniversary band (2017–2027).
 * The statutory establishment date (8 Feb 2017 -> 8 Feb 2027) is verified and kept separate
 * from the centralized celebration countdown date in siteConfig.anniversary.
 */
export const useAnniversaryDays = () => {
    const { statutoryDate } = siteConfig.anniversary;
    const [days, setDays] = useState(() => daysBetween(sriLankaToday(), statutoryDate));
    useEffect(() => {
        const t = setInterval(() => setDays(daysBetween(sriLankaToday(), statutoryDate)), 60 * 60 * 1000);
        return () => clearInterval(t);
    }, [statutoryDate]);
    return days;
};

export const AnniversarySection = () => {
    const { anniversary } = siteConfig;
    const days = useAnniversaryDays();
    if (!anniversary.enabled) return null;

    const statutoryLine =
        days > 1
            ? `${days} days to the statutory 10-year milestone (8 February 2027)`
            : days === 1
                ? '1 day to the statutory 10-year milestone (8 February 2027)'
                : days === 0
                    ? 'Today: ten years since the Faculty was established'
                    : 'Ten years since establishment on 8 February 2017';

    return (
        <section id="anniversary" aria-labelledby="anniversary-heading" className="scope-dark relative overflow-hidden bg-bfsu-primary text-bfsu-ink">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bfsu-gold/60 to-transparent" />
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(55%_90%_at_82%_45%,rgba(212,175,55,0.14),transparent_70%)]" />
            <Container className="relative">
                <div className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
                    <Reveal className="lg:col-span-6">
                        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-bfsu-gold-text">
                            {anniversary.eyebrow}
                        </p>
                        <h2
                            id="anniversary-heading"
                            className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl"
                        >
                            {anniversary.heading}
                        </h2>
                        <p className="mt-5 text-base font-medium text-bfsu-gold-text sm:text-lg">
                            {statutoryLine}
                        </p>
                        <p className="mt-4 max-w-xl text-base font-light leading-relaxed text-bfsu-ink/85 sm:text-lg">
                            {anniversary.body}
                        </p>
                        <p className="mt-5 inline-flex items-center gap-3 rounded-full border border-bfsu-line-strong px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-bfsu-gold-text">
                            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-bfsu-gold" />
                            {anniversary.status}
                        </p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <Button to="/10-years" arrow>The ten-year story</Button>
                            <Button href={siteConfig.social.facebook.url} variant="secondary">Follow for updates</Button>
                        </div>
                    </Reveal>

                    <Reveal delay={120} className="relative lg:col-span-6">
                        <AnniversaryArtwork />
                    </Reveal>
                </div>
            </Container>
        </section>
    );
};
