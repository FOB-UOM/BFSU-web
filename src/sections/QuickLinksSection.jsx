import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Typography } from '../components/ui/Typography';
import { Reveal } from '../components/ui/Reveal';
import { getIcon } from '../utils/iconMap';
import { quickLinks } from '../data/linksData';

/** Student Portal: an architectural hairline ledger (zero card clutter) with balanced final row. */
export const QuickLinksSection = () => (
    <section id="quick-links" className="relative py-16 sm:py-24">
        <Container>
            <Reveal className="mb-10 grid gap-4 sm:mb-14 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                    <Typography variant="h2">
                        Student Portal
                    </Typography>
                </div>
                <Typography variant="p" className="lg:col-span-5">
                    Check your timetable, find course documents or send feedback to the Union.
                </Typography>
            </Reveal>

            <ul className="grid border-b border-bfsu-line lg:grid-cols-2 lg:gap-x-12">
                {quickLinks.map((link, i) => {
                    const Icon = getIcon(link.icon);
                    const isOrphanLast = i === quickLinks.length - 1 && quickLinks.length % 2 === 1;
                    return (
                        <li
                            key={link.id}
                            className={`border-t border-bfsu-line ${isOrphanLast ? 'lg:col-span-2' : ''}`}
                        >
                            <a
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-4 py-5 transition-colors duration-300 sm:gap-5 sm:py-6"
                            >
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center text-bfsu-gold-text transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5">
                                    <Icon size={22} aria-hidden="true" />
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="block text-base font-semibold text-bfsu-ink transition-colors duration-200 group-hover:text-bfsu-gold-text sm:text-lg">{link.title}</span>
                                    <span className="mt-0.5 block text-sm leading-snug text-bfsu-muted">{link.description}</span>
                                </span>
                                <span className="hidden shrink-0 items-center gap-2 text-xs font-semibold text-bfsu-gold-text sm:inline-flex">
                                    {link.cta}
                                </span>
                                <ArrowUpRight
                                    size={18}
                                    aria-hidden="true"
                                    className="shrink-0 text-bfsu-muted transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bfsu-gold-text"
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
