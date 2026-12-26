import { SeasonExplorer } from './SeasonExplorer';
import { Snow } from './Snow';
import { LiquidGoldWordmark } from './LiquidGoldWordmark';
import { useSeason } from '../context/SeasonContext';
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Container } from './ui/Container';
import { FacebookIcon, LinkedInIcon } from './ui/SocialIcons';
import { siteConfig } from '../data/siteConfig';
import { footerResources, footerQuickLinks } from '../data/linksData';
import { useEffectsPaused } from '../utils/effects';

export const Footer = () => {
    const rain = useSeason() === 'rain';
    const home = useLocation().pathname === '/';
    const paused = useEffectsPaused();
    return (
        <footer className={'colophon scope-dark' + (home ? ' home-end' : '')}>
            {home && (
                <div className="gateway" aria-hidden="true">
                    <img loading="lazy" decoding="async" src="/images/hero.webp" alt="" />
                    <Snow area="footer" />
                    {rain && !paused && !navigator.connection?.saveData && (
                        <img className="wet-pane" loading="lazy" decoding="async" src="/images/campus/rain-still.webp" alt="" />
                    )}
                    <div className="gateway-caption frame">
                        <span>Faculty of Business · University of Moratuwa</span>
                    </div>
                </div>
            )}
            <Container>
                <div className="footer-title">
                    <Link to="/" className="signature">
                        <img src="/images/logo.png" width="60" height="60" loading="lazy" alt="" />
                        <span>Business Faculty Students’ Union</span>
                    </Link>
                    <a className="back-top" href="#main" aria-label="Back to top"><ArrowUp size={21} /></a>
                </div>
                <div className="footer-links">
                    <div>
                        <h2>{siteConfig.university}</h2>
                        <p>{siteConfig.footerBlurb}</p>
                        {siteConfig.anniversary.enabled && <Link to="/10-years">{siteConfig.anniversary.pill}</Link>}
                    </div>
                    <nav aria-label="Site">
                        <h2>Explore</h2>
                        <ul className="grid grid-cols-2 gap-x-4">
                            {footerQuickLinks.map(({ name, to }) => <li key={to}><Link to={to}>{name}</Link></li>)}
                        </ul>
                    </nav>
                    <nav aria-label="Resources">
                        <h2>Student links</h2>
                        {footerResources.map(({ name, url }) => (
                            <a href={url} key={url} target="_blank" rel="noopener noreferrer">
                                {name}<ArrowUpRight aria-hidden="true" size={15} />
                                <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        ))}
                    </nav>
                    <div>
                        <h2>Connect</h2>
                        <a className="footer-email" href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
                        {[[siteConfig.social.facebook, FacebookIcon], [siteConfig.social.linkedin, LinkedInIcon]].map(([s, Icon]) =>
                            <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">
                                <Icon size={17} />{s.label}<span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        )}
                    </div>
                </div>
                <SeasonExplorer />
            </Container>

            <div className="colophon-wordmark-band">
                <LiquidGoldWordmark />
            </div>

            <Container>
                <div className="imprint">
                    <p>{siteConfig.disclaimer}</p>
                    <p>© {new Date().getFullYear()} {siteConfig.shortName}. All rights reserved.</p>
                </div>
            </Container>
        </footer>
    );
};
