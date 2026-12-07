import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { siteConfig } from '../data/siteConfig';

/**
 * The hero is a photo, so it is an always-dark region (`scope-dark`): the same ivory/gold
 * text and gold button in both themes. The bottom edge dissolves into the active page colour.
 */
export const HeroSection = () => {
    const { hero, anniversary } = siteConfig;
    return (
        <section id="home" className="relative">
            <div className="scope-dark relative flex min-h-[88vh] items-center justify-center overflow-hidden bg-bfsu-dark pb-20 pt-32 text-bfsu-ink">
                <img
                    src="/images/hero.webp"
                    alt=""
                    width="913"
                    height="460"
                    fetchPriority="high"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(10,10,10,0.55),rgba(10,10,10,0.6)_55%,rgba(10,10,10,0.88))]"
                />
                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,rgba(45,27,16,0.45),transparent_75%)]"
                />

                <Container className="relative z-10 flex w-full justify-center">
                    <div className="max-w-[820px] text-center">
                        {anniversary.enabled && (
                            <a
                                href="#anniversary"
                                className="group mb-8 inline-flex animate-rise items-center gap-3 rounded-full border border-bfsu-line-strong bg-black/35 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-bfsu-gold-text backdrop-blur-md transition-colors hover:bg-black/55 sm:text-[0.7rem]"
                            >
                                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-bfsu-gold" />
                                {anniversary.pill}
                                <ArrowRight size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                            </a>
                        )}

                        <h1
                            className="animate-rise text-[clamp(2.6rem,9vw,5rem)] font-bold leading-[1.08] tracking-tight text-bfsu-ink"
                            style={{ animationDelay: '80ms' }}
                        >
                            {hero.titleLine1}
                            <br />
                            <span className="text-bfsu-gold-text">{hero.titleLine2}</span>
                        </h1>

                        <p
                            className="mx-auto mt-7 max-w-2xl animate-rise text-base font-light leading-relaxed text-bfsu-ink/85 sm:text-lg"
                            style={{ animationDelay: '170ms' }}
                        >
                            {hero.subHeadline}
                        </p>

                        <div className="mt-10 flex animate-rise flex-wrap items-center justify-center gap-4" style={{ animationDelay: '260ms' }}>
                            <Button to="/news" size="lg" arrow>News</Button>
                            <Button to="/events" size="lg" variant="secondary">Events</Button>
                        </div>
                    </div>
                </Container>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-bfsu-bg to-transparent" />
        </section>
    );
};
