import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { siteConfig } from '../data/siteConfig';

/**
 * Hero: authentic night photograph of the University of Moratuwa entrance (already published
 * on this site). Always-dark region (`scope-dark`) so text is identical in both themes.
 * A ledger of the portal's main destinations sits under the headline so the page works as a
 * front door, not just a banner.
 */
const DOORS = [
    { to: '/academics', label: 'Academics', note: 'Departments & programmes' },
    { to: '/societies', label: 'Societies', note: 'BFSU · SOBA · FSS · BPMSS' },
    { to: '/careers', label: 'Career Hub', note: 'Live openings, auto-expiring' },
    { to: '/resources', label: 'Student resources', note: 'Handbooks · LMS · calendar' },
];

export const HeroSection = () => {
    const { hero, anniversary } = siteConfig;
    return (
        <section id="home" className="relative">
            <div className="scope-dark relative flex min-h-[92vh] flex-col justify-end overflow-hidden bg-bfsu-dark pb-10 pt-32 text-bfsu-ink sm:pb-14">
                <img
                    src="/images/hero.webp"
                    alt="Night view of the University of Moratuwa entrance wall, lit among trees."
                    width="913"
                    height="460"
                    fetchPriority="high"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(10,10,10,0.45),rgba(10,10,10,0.55)_45%,rgba(10,10,10,0.92))]" />

                <Container className="relative z-10">
                    <div className="max-w-3xl">
                        {anniversary.enabled && (
                            <Link
                                to="/10-years"
                                className="group mb-7 inline-flex animate-rise items-center gap-3 rounded-full border border-bfsu-line-strong bg-black/35 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-bfsu-gold-text backdrop-blur-md transition-colors hover:bg-black/55 sm:text-[0.7rem]"
                            >
                                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-bfsu-gold" />
                                {anniversary.pill}
                                <ArrowRight size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>
                        )}
                        <h1 className="animate-rise text-[clamp(2.6rem,8.5vw,5.4rem)] font-bold leading-[1.04] tracking-tight" style={{ animationDelay: '80ms' }}>
                            {hero.titleLine1}
                            <br />
                            <span className="text-bfsu-gold-text">{hero.titleLine2}</span>
                        </h1>
                        <p className="mt-6 max-w-2xl animate-rise text-base font-light leading-relaxed text-bfsu-ink/85 sm:text-lg" style={{ animationDelay: '170ms' }}>
                            {hero.subHeadline}
                        </p>
                        <div className="mt-8 flex animate-rise flex-wrap gap-3" style={{ animationDelay: '260ms' }}>
                            <Button to="/academics" size="lg" arrow>Explore academics</Button>
                            <Button to="/careers" size="lg" variant="secondary">Career Hub</Button>
                        </div>
                    </div>

                    <ul className="mt-12 grid animate-rise border-t border-white/15 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4" style={{ animationDelay: '340ms' }}>
                        {DOORS.map((d, i) => (
                            <li key={d.to} className={`border-b border-white/15 sm:border-b-0 ${i > 0 ? 'lg:border-l' : ''} ${i % 2 === 1 ? 'sm:border-l' : ''} lg:border-white/15`}>
                                <Link to={d.to} className="group flex items-center justify-between gap-4 px-1 py-5 sm:px-6 sm:first:pl-0">
                                    <span>
                                        <span className="block text-sm font-semibold uppercase tracking-[0.16em] text-bfsu-ink">{d.label}</span>
                                        <span className="mt-1 block text-xs text-bfsu-ink/65">{d.note}</span>
                                    </span>
                                    <ArrowRight size={18} aria-hidden="true" className="shrink-0 text-bfsu-gold-text transition-transform duration-300 group-hover:translate-x-1.5" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </Container>
            </div>
        </section>
    );
};
