import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Container } from './ui/Container';
import { Grid } from './ui/Grid';
import { FacebookIcon, LinkedInIcon } from './ui/SocialIcons';
import { siteConfig } from '../data/siteConfig';
import { footerResources, footerQuickLinks } from '../data/linksData';

const linkClass = 'group inline-flex items-center gap-2 text-sm text-bfsu-muted transition-colors hover:text-bfsu-ink';
const headingClass = 'mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-bfsu-ink';

export const Footer = () => {
    const { social, anniversary } = siteConfig;
    return (
        <footer className="border-t border-bfsu-line bg-bfsu-subtle/60 pb-10 pt-16 sm:pt-20">
            <Container>
                <Grid cols={1} md={2} lg={4} gap={12} className="mb-12">
                    <div>
                        <div className="mb-5 flex items-center gap-3">
                            <img src="/images/logo.png" alt="" width="44" height="44" loading="lazy" className="h-11 w-11 object-contain" />
                            <div className="flex flex-col">
                                <span className="font-bold leading-tight text-bfsu-ink">Business Faculty</span>
                                <span className="text-sm font-medium text-bfsu-gold-text">Students' Union</span>
                            </div>
                        </div>
                        <p className="text-sm leading-relaxed text-bfsu-muted">{siteConfig.footerBlurb}</p>
                        {anniversary.enabled && (
                            <Link
                                to="/10-years"
                                className="mt-5 inline-flex items-center gap-2 rounded-full border border-bfsu-line-strong px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-bfsu-gold-text transition-colors hover:bg-bfsu-btn hover:text-bfsu-btn-fg"
                            >
                                {anniversary.pill}
                            </Link>
                        )}
                    </div>

                    <nav aria-label="Resources">
                        <h2 className={headingClass}>Resources</h2>
                        <ul className="space-y-3.5">
                            {footerResources.map((link) => (
                                <li key={link.url + link.name}>
                                    <a href={link.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                        <ArrowRight size={14} aria-hidden="true" className="text-bfsu-gold-text transition-transform group-hover:translate-x-1" />
                                        {link.name}
                                        <span className="sr-only"> (opens in a new tab)</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <nav aria-label="Site">
                        <h2 className={headingClass}>Quick Links</h2>
                        <ul className="space-y-3.5">
                            {footerQuickLinks.map((link) => (
                                <li key={link.to}>
                                    <Link to={link.to} className={linkClass}>
                                        <ArrowRight size={14} aria-hidden="true" className="text-bfsu-gold-text transition-transform group-hover:translate-x-1" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <h2 className={headingClass}>Connect With Us</h2>
                        <p className="mb-5 text-sm leading-relaxed text-bfsu-muted">
                            Follow our official pages for news, photos and announcements.
                        </p>
                        <ul className="space-y-3">
                            {[
                                { ...social.facebook, Icon: FacebookIcon },
                                { ...social.linkedin, Icon: LinkedInIcon },
                            ].map(({ label, url, Icon }) => (
                                <li key={label}>
                                    <a
                                        href={url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex items-center gap-3 rounded-xl border border-bfsu-line bg-bfsu-surface p-3 transition-[border-color,transform] duration-300 hover:-translate-y-px hover:border-bfsu-line-strong"
                                    >
                                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-bfsu-gold/20 text-bfsu-gold-text transition-colors group-hover:bg-bfsu-gold group-hover:text-bfsu-primary">
                                            <Icon size={18} />
                                        </span>
                                        <span className="text-sm font-medium text-bfsu-ink">{label}</span>
                                        <ArrowUpRight size={14} aria-hidden="true" className="ml-auto text-bfsu-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                        <span className="sr-only">(opens in a new tab)</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Grid>

                <p className="mx-auto mb-8 max-w-3xl text-center text-xs leading-relaxed text-bfsu-muted">{siteConfig.disclaimer}</p>
                <div className="flex flex-col items-center justify-between gap-4 border-t border-bfsu-line pt-8 text-center md:flex-row md:text-left">
                    <p className="text-sm text-bfsu-muted">
                        &copy; {new Date().getFullYear()} {siteConfig.shortName} · {siteConfig.name}, {siteConfig.university}. All rights reserved.
                    </p>
                    <div className="flex gap-3">
                        <a
                            href={social.facebook.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="BFSU on Facebook (opens in a new tab)"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-bfsu-line text-bfsu-ink transition-colors hover:bg-bfsu-gold hover:text-bfsu-primary"
                        >
                            <FacebookIcon />
                        </a>
                        <a
                            href={social.linkedin.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="BFSU on LinkedIn (opens in a new tab)"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-bfsu-line text-bfsu-ink transition-colors hover:bg-bfsu-gold hover:text-bfsu-primary"
                        >
                            <LinkedInIcon />
                        </a>
                    </div>
                </div>
            </Container>
        </footer>
    );
};
