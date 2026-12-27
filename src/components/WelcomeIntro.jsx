import { DevelopmentNotice } from './DevelopmentNotice';
import { siteConfig } from '../data/siteConfig';
import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { markWelcomeShown, shouldShowWelcome, WELCOME_TIMING } from '../utils/welcome';

const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function session() {
    try { return window.sessionStorage; } catch { return null; }
}

const getInitialVisible = () => {
    if (typeof window === 'undefined') return false;
    return shouldShowWelcome({
        storage: session(),
        reducedMotion: prefersReducedMotion(),
    });
};

/**
 * BFSU V4.2 Crest-to-Masthead Welcome Sequence.
 * Plays once per browsing session (~1.4s), sweeping a subtle liquid-gold reflection
 * across the authentic BFSU crest before gliding it directly toward the compact
 * masthead while the seasonal campus hero reveals behind it.
 * Zero spinners or progress bars; immediately skippable via click or Escape;
 * skipped automatically under prefers-reduced-motion.
 */
export const WelcomeIntro = () => {
    const [phase, setPhase] = useState(() => (getInitialVisible() ? 'entering' : 'done'));
    const [glide, setGlide] = useState(null);
    const crestRef = useRef(null);
    const timersRef = useRef([]);

    const clearTimers = useCallback(() => {
        timersRef.current.forEach((id) => clearTimeout(id));
        timersRef.current = [];
    }, []);

    const computeGlide = useCallback(() => {
        const crestEl = crestRef.current;
        const navCrest = document.querySelector('.masthead .signature img');
        if (!crestEl || !navCrest) {
            return { x: 0, y: -32, s: 0.42 };
        }
        const from = crestEl.getBoundingClientRect();
        const to = navCrest.getBoundingClientRect();
        if (!from.width || !to.width) {
            return { x: 0, y: -32, s: 0.42 };
        }
        const dx = (to.left + to.width / 2) - (from.left + from.width / 2);
        const dy = (to.top + to.height / 2) - (from.top + from.height / 2);
        const s = Math.max(0.28, Math.min(0.6, to.width / from.width));
        return { x: Math.round(dx), y: Math.round(dy), s: Number(s.toFixed(3)) };
    }, []);

    const beginExit = useCallback(() => {
        setPhase((prev) => {
            if (prev === 'done' || prev === 'exiting') return prev;
            clearTimers();
            setGlide(computeGlide());
            return 'exiting';
        });
    }, [clearTimers, computeGlide]);

    useLayoutEffect(() => {
        if (phase !== 'entering') return undefined;
        markWelcomeShown(session());
        const exitTimer = setTimeout(beginExit, WELCOME_TIMING.exitStartMs);
        timersRef.current = [exitTimer];

        const onKey = (e) => {
            if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                beginExit();
            }
        };
        window.addEventListener('keydown', onKey);
        return () => {
            clearTimers();
            window.removeEventListener('keydown', onKey);
        };
    }, [beginExit, clearTimers, phase]);

    useEffect(() => {
        if (phase !== 'exiting') return undefined;
        const duration = Math.max(240, WELCOME_TIMING.unmountMs - WELCOME_TIMING.exitStartMs);
        const timer = setTimeout(() => setPhase('done'), duration);
        return () => clearTimeout(timer);
    }, [phase]);

    if (phase === 'done') return siteConfig.developmentNotice ? <DevelopmentNotice /> : null;

    const isExiting = phase === 'exiting';
    const crestStyle = isExiting && glide
        ? { '--glide-x': `${glide.x}px`, '--glide-y': `${glide.y}px`, '--glide-s': String(glide.s) }
        : undefined;

    return (
        <div
            role="presentation"
            aria-hidden="true"
            onClick={beginExit}
            className={`welcome-overlay welcome-v42 fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 text-center select-none ${
                isExiting ? 'welcome-overlay--exiting pointer-events-none' : ''
            }`}
        >
            <div className="welcome-aura" />
            <div className="welcome-stage">
                <div ref={crestRef} className="welcome-crest-wrap" style={crestStyle}>
                    <img
                        src="/images/logo.png"
                        alt=""
                        width="112"
                        height="112"
                        decoding="sync"
                        fetchPriority="high"
                        className="welcome-crest-img"
                    />
                    <span className="welcome-gold-sheen" />
                </div>

                <div className="welcome-identity">
                    <p className="welcome-wordmark">BFSU</p>
                    <p className="welcome-subtitle">{siteConfig.university}</p>
                </div>
            </div>
        </div>
    );
};
