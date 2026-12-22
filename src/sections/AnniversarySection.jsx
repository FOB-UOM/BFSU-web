import { useSeason } from '../context/SeasonContext';
import React, { useEffect, useState } from 'react';
import { useEffectsPaused } from '../utils/effects';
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
    const rain = useSeason() === 'rain';
    const paused = useEffectsPaused();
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
            {rain && !paused && !navigator.connection?.saveData && <div className="edge-glass" aria-hidden="true" />}
            <Container className="relative">
                <div className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
                    <Reveal className="lg:col-span-6">
                        <h2
                            id="anniversary-heading"
                            className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl"
                        >
                            <span className="section-line">10 years of the</span>{' '}<span className="section-line">Faculty of Business</span>
                        </h2>
                        <p className="mt-5 text-base font-medium text-bfsu-gold-text sm:text-lg">
                            {statutoryLine}
                        </p>
                        <p className="mt-4 max-w-xl text-base font-light leading-relaxed text-bfsu-ink/85 sm:text-lg">
                            {anniversary.body}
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
