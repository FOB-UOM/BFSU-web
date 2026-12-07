import React from 'react';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { siteConfig } from '../data/siteConfig';

/**
 * "10th Anniversary — Coming soon" announcement band.
 * Deliberately has NO date or countdown: nothing is shown that the union has not announced.
 * Controlled entirely by siteConfig.anniversary (set enabled:false to hide it everywhere).
 */
export const AnniversarySection = () => {
    const { anniversary, social } = siteConfig;
    if (!anniversary.enabled) return null;

    const numeral = (anniversary.heading.match(/\d+/) || ['10'])[0];

    return (
        <section
            id="anniversary"
            aria-labelledby="anniversary-heading"
            className="scope-dark relative overflow-hidden bg-bfsu-primary text-bfsu-ink"
        >
            {/* fine gold rules top and bottom */}
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bfsu-gold/60 to-transparent" />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-bfsu-gold/30 to-transparent" />
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(55%_90%_at_88%_50%,rgba(212,175,55,0.14),transparent_70%)]"
            />

            <Container className="relative">
                <div className="grid items-center gap-8 py-16 sm:py-20 lg:grid-cols-12 lg:gap-6 lg:py-24">
                    <Reveal className="lg:col-span-7">
                        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-bfsu-gold-text">{anniversary.eyebrow}</p>
                        <h2 id="anniversary-heading" className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
                            {anniversary.heading}
                        </h2>
                        <p className="mt-5 inline-flex items-center gap-3 rounded-full border border-bfsu-line-strong px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-bfsu-gold-text">
                            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-bfsu-gold" />
                            {anniversary.status}
                        </p>
                        {anniversary.date && (
                            <p className="mt-4 text-lg font-medium text-bfsu-ink">{anniversary.date}</p>
                        )}
                        <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-bfsu-ink/85 sm:text-lg">{anniversary.body}</p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <Button href={social.facebook.url} arrow>Follow on Facebook</Button>
                            <Button href={social.linkedin.url} variant="secondary">LinkedIn</Button>
                        </div>
                    </Reveal>

                    {/* decorative numeral — outline only, hidden from assistive tech */}
                    <Reveal delay={120} aria-hidden="true" className="relative select-none text-center lg:col-span-5 lg:text-right">
                        <span
                            className="block text-[clamp(9rem,34vw,17rem)] font-extralight leading-[0.85] tracking-tighter"
                            style={{ color: 'rgba(212,175,55,0.07)', WebkitTextStroke: '1.5px rgba(212,175,55,0.85)' }}
                        >
                            {numeral}
                        </span>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
};
