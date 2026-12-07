import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { Button } from './ui/Button';
import { navLinks, moreLinks, contactLink } from '../data/linksData';
import { siteConfig } from '../data/siteConfig';

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [moreOpen, setMoreOpen] = useState(false);
    const moreRef = useRef(null);
    const { pathname } = useLocation();
    const wrapRef = useRef(null);
    const buttonRef = useRef(null);

    // Shrink the pill slightly once the page has scrolled
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Close the drawer on route change
    useEffect(() => { setIsOpen(false); setMoreOpen(false); }, [pathname]);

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
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('pointerdown', onPointer);
        };
    }, [isOpen]);

    const desktopLink = ({ isActive }) =>
        `relative py-1 text-sm font-semibold uppercase tracking-wider transition-colors duration-200 ${
            isActive ? 'text-bfsu-ink' : 'text-bfsu-muted hover:text-bfsu-gold-text'
        }`;

    return (
        <div ref={wrapRef} className="fixed left-1/2 top-4 z-50 w-[92%] max-w-[1180px] -translate-x-1/2 sm:top-6">
            <nav
                aria-label="Main"
                className={`glass-effect rounded-full shadow-soft transition-[padding] duration-300 ${
                    scrolled ? 'px-4 py-1.5 sm:px-6' : 'px-4 py-2.5 sm:px-8 sm:py-3'
                }`}
            >
                <div className="relative flex items-center justify-between gap-3">
                    <Link to="/" className="flex items-center gap-3 rounded-full" aria-label={`${siteConfig.shortName} — home`}>
                        <img
                            src="/images/logo.png"
                            alt=""
                            width="40"
                            height="40"
                            className="h-10 w-10 object-contain drop-shadow-[0_0_5px_rgba(212,175,55,0.45)]"
                        />
                        <span className="hidden text-lg font-bold uppercase leading-tight tracking-wider text-bfsu-ink sm:block">
                            {siteConfig.shortName}
                        </span>
                    </Link>

                    <div className="hidden items-center gap-6 xl:gap-8 lg:flex">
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
                        <div ref={moreRef} className="relative">
                            <button
                                type="button"
                                aria-expanded={moreOpen}
                                aria-controls="more-menu"
                                onClick={() => setMoreOpen((v) => !v)}
                                className="inline-flex items-center gap-1 py-1 text-sm font-semibold uppercase tracking-wider text-bfsu-muted transition-colors hover:text-bfsu-gold-text"
                            >
                                More <ChevronDown size={14} aria-hidden="true" className={`transition-transform duration-300 ${moreOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {moreOpen && (
                                <ul id="more-menu" className="glass-effect absolute right-0 top-full mt-4 w-64 animate-drawer rounded-2xl p-2 shadow-lift">
                                    {moreLinks.map((l) => (
                                        <li key={l.to}>
                                            <NavLink to={l.to} className={({ isActive }) => `block rounded-xl px-4 py-3 text-sm font-semibold uppercase tracking-wider transition-colors ${isActive ? 'bg-bfsu-subtle text-bfsu-gold-text' : 'text-bfsu-ink hover:bg-bfsu-subtle'}`}>
                                                {l.name}
                                            </NavLink>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                        <ThemeToggle />
                        <div className="hidden lg:block">
                            <Button to={contactLink.to} size="sm">{contactLink.name}</Button>
                        </div>
                        <button
                            ref={buttonRef}
                            type="button"
                            className="flex h-10 w-10 items-center justify-center rounded-full text-bfsu-ink transition-colors hover:bg-bfsu-subtle lg:hidden"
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
                <div id="mobile-menu" className="glass-effect mt-3 animate-drawer overflow-hidden rounded-3xl shadow-lift lg:hidden">
                    <div className="flex max-h-[70vh] flex-col gap-1 overflow-y-auto px-4 py-4">
                        {[{ name: 'Home', to: '/', end: true }, ...navLinks, ...moreLinks].map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                end={link.end}
                                className={({ isActive }) =>
                                    `rounded-2xl px-4 py-3 text-base font-semibold uppercase tracking-wider transition-colors ${
                                        isActive ? 'bg-bfsu-subtle text-bfsu-gold-text' : 'text-bfsu-ink hover:bg-bfsu-subtle'
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}
                        <Button to={contactLink.to} className="mt-2 w-full">{contactLink.name}</Button>
                    </div>
                </div>
            )}
        </div>
    );
};
