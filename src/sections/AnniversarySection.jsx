import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { siteConfig } from '../data/siteConfig';
import { daysBetween, sriLankaToday } from '../utils/time';

/**
 * 10th Anniversary band (2017–2027). The statutory date (8 Feb 2027) is verified and drives the
 * day count. The date of the *celebration* is shown only once siteConfig.anniversary.celebrationDate is set.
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

    const line =
        days > 1 ? `${days} days to 8 February 2027` : days === 1 ? '1 day to 8 February 2027' : days === 0 ? 'Today: ten years since the Faculty was established' : 'Ten years of the Faculty of Business';

    return (
        <section id="anniversary" aria-labelledby="anniversary-heading" className="scope-dark relative overflow-hidden bg-bfsu-primary text-bfsu-ink">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bfsu-gold/60 to-transparent" />
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(55%_90%_at_88%_50%,rgba(212,175,55,0.14),transparent_70%)]" />
            <Container className="relative">
                <div className="grid items-center gap-8 py-16 sm:py-20 lg:grid-cols-12 lg:gap-6 lg:py-24">
                    <Reveal className="lg:col-span-7">
                        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-bfsu-gold-text">{anniversary.eyebrow}</p>
                        <h2 id="anniversary-heading" className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">{anniversary.heading}</h2>
                        <p className="mt-5 text-lg font-medium text-bfsu-gold-text">{line}</p>
                        <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-bfsu-ink/85 sm:text-lg">{anniversary.body}</p>
                        <p className="mt-4 inline-flex items-center gap-3 rounded-full border border-bfsu-line-strong px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-bfsu-gold-text">
                            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-bfsu-gold" />
                            {anniversary.celebrationDate ? `Celebration: ${anniversary.celebrationDate}` : anniversary.status}
                        </p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <Button to="/10-years" arrow>The ten-year story</Button>
                            <Button href={siteConfig.social.facebook.url} variant="secondary">Follow for updates</Button>
                        </div>
                    </Reveal>
                    <Reveal delay={120} className="relative lg:col-span-5">
                        <Link to="/10-years" className="group block overflow-hidden rounded-2xl border border-bfsu-line-strong" aria-label="Open the 10-year timeline">
                            <img src="/images/campus/fob-batch17.webp" alt="Batch 17, the first intake of the Faculty of Business, gathered for a group photograph." width="1140" height="400" loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                        </Link>
                        <p className="mt-3 text-xs text-bfsu-ink/60">Batch 17, the inaugural intake (2017). Photo: Faculty of Business, uom.lk/business.</p>
                    </Reveal>
                </div>
                <div aria-hidden="true" className="pointer-events-none select-none pb-6 text-right text-[clamp(3rem,9vw,6rem)] font-extralight leading-none tracking-tighter" style={{ color: 'rgba(212,175,55,0.07)', WebkitTextStroke: '1px rgba(212,175,55,0.5)' }}>2017 — 2027</div>
            </Container>
        </section>
    );
};
