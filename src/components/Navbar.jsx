import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { Button } from './ui/Button';
import { navLinks, contactLink } from '../data/linksData';
import { siteConfig } from '../data/siteConfig';

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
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
    useEffect(() => setIsOpen(false), [pathname]);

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
        <div ref={wrapRef} className="fixed left-1/2 top-4 z-50 w-[92%] max-w-[1100px] -translate-x-1/2 sm:top-6">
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

                    <div className="hidden items-center gap-8 md:flex">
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
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                        <ThemeToggle />
                        <div className="hidden md:block">
                            <Button to={contactLink.to} size="sm">{contactLink.name}</Button>
                        </div>
                        <button
                            ref={buttonRef}
                            type="button"
                            className="flex h-10 w-10 items-center justify-center rounded-full text-bfsu-ink transition-colors hover:bg-bfsu-subtle md:hidden"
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
                <div id="mobile-menu" className="glass-effect mt-3 animate-drawer overflow-hidden rounded-3xl shadow-lift md:hidden">
                    <div className="flex flex-col gap-1 px-4 py-4">
                        {navLinks.map((link) => (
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
