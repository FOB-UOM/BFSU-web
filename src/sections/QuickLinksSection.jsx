import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Typography, Eyebrow } from '../components/ui/Typography';
import { Reveal } from '../components/ui/Reveal';
import { getIcon } from '../utils/iconMap';
import { quickLinks } from '../data/linksData';

/** Student Portal: a compact directory (not five stacked cards) — ~380px tall on a phone instead of ~1,600px. */
export const QuickLinksSection = () => (
    <section id="quick-links" className="relative py-16 sm:py-24">
        <Container>
            <Reveal className="mb-10 grid gap-4 sm:mb-14 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                    <Eyebrow>Student resources</Eyebrow>
                    <Typography variant="h2">
                        Student <span className="text-bfsu-gold-text">Portal</span>
                    </Typography>
                </div>
                <Typography variant="p" className="lg:col-span-5">
                    High-utility links to help you navigate your daily academic life.
                </Typography>
            </Reveal>

            <ul className="grid overflow-hidden rounded-2xl border border-bfsu-line bg-bfsu-surface shadow-soft lg:grid-cols-2">
                {quickLinks.map((link, i) => {
                    const Icon = getIcon(link.icon);
                    const isLast = i === quickLinks.length - 1;
                    return (
                        <li
                            key={link.id}
                            className={`border-bfsu-line ${i !== quickLinks.length - 1 ? 'border-b' : ''} ${
                                // on desktop: even index = left column (right border), last row spans both columns
                                isLast && quickLinks.length % 2 === 1 ? 'lg:col-span-2 lg:border-b-0' : i % 2 === 0 ? 'lg:border-r' : ''
                            } ${i >= quickLinks.length - 2 && quickLinks.length % 2 === 0 ? 'lg:border-b-0' : ''}`}
                        >
                            <a
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-4 px-5 py-4 transition-colors duration-300 hover:bg-bfsu-subtle/70 focus-visible:bg-bfsu-subtle/70 sm:gap-5 sm:px-7 sm:py-6"
                            >
                                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-bfsu-line bg-bfsu-primary text-bfsu-gold transition-colors duration-300 group-hover:border-bfsu-line-strong sm:h-14 sm:w-14">
                                    <Icon size={24} aria-hidden="true" />
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="block text-base font-semibold text-bfsu-ink sm:text-lg">{link.title}</span>
                                    <span className="mt-0.5 block text-sm leading-snug text-bfsu-muted">{link.description}</span>
                                </span>
                                <span className="hidden shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-wider text-bfsu-gold-text sm:inline-flex">
                                    {link.cta}
                                </span>
                                <ArrowUpRight
                                    size={18}
                                    aria-hidden="true"
                                    className="shrink-0 text-bfsu-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bfsu-gold-text"
                                />
                                <span className="sr-only">(opens in a new tab)</span>
                            </a>
                        </li>
                    );
                })}
            </ul>
        </Container>
    </section>
);
