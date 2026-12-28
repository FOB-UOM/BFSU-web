import { useSeason } from '../context/SeasonContext';
import { glassEvents } from '../utils/glass';
import React, { useLayoutEffect, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Check, Menu, X, CloudRain, Snowflake, Wind, Play, Pause } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { SiteSearch } from './SiteSearch';
import { navLinks, moreLinks, contactLink } from '../data/linksData';
import { siteConfig } from '../data/siteConfig';

import { useEffectsPaused, toggleEffects } from '../utils/effects';

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const paused = useEffectsPaused();
    const season = useSeason();
    const winter = season === 'christmas';
    const Icon = winter ? Snowflake : season === 'rain' ? CloudRain : Wind;
    const action = (paused ? 'Resume' : 'Pause') + (winter ? ' snow' : season === 'rain' ? ' rain' : ' seasonal') + ' effects';
    const [moreOpen, setMoreOpen] = useState(false);
    const moreRef = useRef(null);
    const { pathname, key } = useLocation();
    const wrapRef = useRef(null);
    const buttonRef = useRef(null);

    const transparent = pathname === '/' && !isOpen;
    useLayoutEffect(() => {
        const header = wrapRef.current;
        if (!header) return undefined;
        let lastFrost;
        let lastScrolled;
        const onScroll = () => {
            const y = window.scrollY;
            const scrolled = y > 36;
            if (lastScrolled !== scrolled) {
                header.classList.toggle('is-scrolled', scrolled);
                lastScrolled = scrolled;
            }
            if (transparent) {
                const frost = Math.max(0, Math.min(1, y / 118));
                if (lastFrost !== frost) {
                    header.style.setProperty('--frost', String(frost));
                    header.classList.toggle('past-hero-top', frost === 1);
                    lastFrost = frost;
                }
            } else if (lastFrost !== 1) {
                header.style.setProperty('--frost', '1');
                header.classList.remove('past-hero-top');
                lastFrost = 1;
            }
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [transparent]);

    // Prevent hidden navigation from keeping the page locked after a rotation.
    useEffect(() => {
        const desktop = matchMedia('(min-width: 1024px)');
        const close = () => { setIsOpen(false); setMoreOpen(false); };
        desktop.addEventListener('change', close);
        return () => desktop.removeEventListener('change', close);
    }, []);

    // Close the drawer on route change
    useLayoutEffect(() => { setIsOpen(false); setMoreOpen(false); }, [pathname]);

    // "More" menu: Escape and outside click close it
    useEffect(() => {
        if (!moreOpen) return undefined;
        const onKey = (e) => { if (e.key === 'Escape') { setMoreOpen(false); moreRef.current?.querySelector('button')?.focus(); } };
        const onPointer = (e) => { if (moreRef.current && !moreRef.current.contains(e.target)) setMoreOpen(false); };
        document.addEventListener('keydown', onKey);
        document.addEventListener('pointerdown', onPointer);
        return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onPointer); };
    }, [moreOpen]);

    // Escape closes (and returns focus to the button); clicking/tapping outside closes
    useEffect(() => {
        if (!isOpen) return undefined;
        const content = document.querySelectorAll('#main, footer, a[href="#main"].sr-only');
        content.forEach(el => { el.inert = true; });
        const onKey = (e) => {
            if (e.key === 'Escape') {
                setIsOpen(false);
                buttonRef.current?.focus();
            }
        };
        const onPointer = (e) => {
            if (wrapRef.current && !wrapRef.current.contains(e.target)) setIsOpen(false);
        };
        document.addEventListener('keydown', onKey);
        document.addEventListener('pointerdown', onPointer);
        return () => {
            content.forEach(el => { el.inert = false; });
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('pointerdown', onPointer);
        };
    }, [isOpen]);

    // Keep normal Tab order for this navigation disclosure. Arrow keys
    // provide a shortcut through the links without imposing menu semantics.
    function navigateMore(event) {
        const { key } = event;
        if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key)) return;
        event.preventDefault();
        setMoreOpen(true);
        requestAnimationFrame(() => {
            const links = Array.from(moreRef.current?.querySelectorAll('a') || []);
            const i = links.indexOf(document.activeElement);
            const last = links.length - 1;
            const next = key === 'Home' ? 0 : key === 'End' ? last
                : key === 'ArrowDown' ? (i + 1) % links.length : i <= 0 ? last : i - 1;
            links[next]?.focus();
        });
    }

    const desktopLink = ({ isActive }) => 'nav-item ' + (isActive ? 'current' : '');

    return (
        <div ref={wrapRef} className={`masthead ${transparent ? 'over-window' : ''}`}>
            <nav aria-label="Main">
                <div className="mast-inner">
                    <Link to="/" className="signature" aria-label={`${siteConfig.shortName}, home`}>
                        <img src="/images/logo.png" alt="" width="34" height="34" />
                        <span>BFSU</span>
                    </Link>

                    <div className="main-links hidden items-center lg:flex">
                        {navLinks.map((link) => (
                            <NavLink key={link.to} to={link.to} end={link.end} className={desktopLink}>
                                {({ isActive }) => (
                                    <>
                                        {link.name}
                                        <span
                                            aria-hidden="true"
                                            className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-bfsu-gold-text transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                                isActive ? 'scale-x-100' : 'scale-x-0'
                                            }`}
                                        />
                                    </>
                                )}
                            </NavLink>
                        ))}
                        <div ref={moreRef} className="relative" onKeyDown={navigateMore}
                            onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setMoreOpen(false); }}>
                            <button
                                type="button"
                                aria-expanded={moreOpen}
                                aria-controls="more-menu"
                                onClick={() => setMoreOpen((v) => !v)}
                                className="nav-item flex items-center gap-1"
                            >
                                More <ChevronDown size={14} aria-hidden="true" className={`transition-transform duration-300 ${moreOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {moreOpen && (
                                <ul onClick={(e) => { if (e.target.closest('a')) setMoreOpen(false); }} id="more-menu" className="dropdown absolute right-0 top-full mt-2.5 w-64 animate-drawer rounded-2xl p-2 shadow-lift">
                                    {moreLinks.map((l) => (
                                        <li key={l.to}>
                                            <NavLink to={l.to} className={({ isActive }) => `block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${isActive ? 'text-bfsu-gold-text' : 'text-bfsu-ink hover:bg-bfsu-subtle'}`}>
                                                {l.name}{pathname === l.to && <Check aria-hidden size={16} />}
                                            </NavLink>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                        <NavLink className={desktopLink} to={contactLink.to}>
                            {({ isActive }) => (
                                <>
                                    {contactLink.name}
                                    <span
                                        aria-hidden="true"
                                        className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-bfsu-gold-text transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                            isActive ? 'scale-x-100' : 'scale-x-0'
                                        }`}
                                    />
                                </>
                            )}
                        </NavLink>
                    </div>

                    <div className="utilities">
                        <SiteSearch key={key} onOpen={() => { setIsOpen(false); setMoreOpen(false); }} />
                        <button className="effects-toggle utility liquid" {...glassEvents} type="button" aria-label={action} title={action} onClick={toggleEffects}>
                            <Icon size={19} aria-hidden="true" />
                            {paused ? <Play size={10} /> : <Pause size={10} />}
                        </button>
                        <ThemeToggle />
                        <button
                            ref={buttonRef}
                            type="button"
                            className="utility liquid menu-switch lg:hidden" {...glassEvents}
                            onClick={() => setIsOpen((v) => !v)}
                            aria-label={isOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={isOpen}
                            aria-controls="mobile-menu"
                        >
                            {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
                        </button>
                    </div>
                </div>
            </nav>

            {isOpen && (
                <div onClick={(e) => { if (e.target.closest('a')) setIsOpen(false); }} id="mobile-menu" className="mobile-sheet animate-drawer lg:hidden">
                    <div className="flex max-h-[calc(100dvh-56px)] flex-col gap-1 overflow-y-auto px-4 py-4">
                        {[{ name: 'Home', to: '/', end: true }, ...navLinks].map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                end={link.end}
                                className={({ isActive }) =>
                                    `px-4 py-3 text-base font-medium transition-colors ${
                                        isActive ? 'text-bfsu-gold-text' : 'text-bfsu-ink hover:text-bfsu-gold-text'
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}
                        <details>
                            <summary className="flex cursor-pointer items-center justify-between px-4 py-3 font-medium">More <ChevronDown aria-hidden size={18} /></summary>
                            {moreLinks.map(({ name, to }) => (
                                <NavLink key={to} to={to} className={({ isActive }) => `block py-2.5 pl-8 font-medium transition-colors ${isActive ? 'text-bfsu-gold-text' : 'text-bfsu-ink hover:text-bfsu-gold-text'}`}>{name}</NavLink>
                            ))}
                        </details>
                        <NavLink className={({ isActive }) => 'px-4 py-3 ' + (isActive ? 'text-bfsu-gold-text' : 'text-bfsu-ink hover:text-bfsu-gold-text')}
                            to={contactLink.to}>{contactLink.name}</NavLink>
                    </div>
                </div>
            )}
        </div>
    );
};
