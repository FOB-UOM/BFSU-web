import { DevelopmentNotice } from './DevelopmentNotice';
import { siteConfig } from '../data/siteConfig';
import React, { useCallback, useEffect, useRef, useState } from 'react';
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
 * Full-screen 10th Anniversary introductory experience.
 * Plays once per browsing session with a 1.4s choreographed reveal,
 * supports both Light (#FAF9F6) and Dark (#0A0A0A) themes, and respects
 * prefers-reduced-motion without delaying initial content access.
 */
export const WelcomeIntro = () => {
    const [phase, setPhase] = useState(() => (getInitialVisible() ? 'entering' : 'done'));
    const timersRef = useRef([]);

    const clearTimers = useCallback(() => {
        timersRef.current.forEach((id) => clearTimeout(id));
        timersRef.current = [];
    }, []);

    const dismissEarly = useCallback(() => {
        if (phase === 'done' || phase === 'exiting') return;
        clearTimers();
        setPhase('exiting');
    }, [clearTimers, phase]);

    useEffect(() => {
        if (phase === 'exiting') {
            const timer = setTimeout(() => setPhase('done'), 400);
            return () => clearTimeout(timer);
        }
        if (phase !== 'entering') return undefined;

        markWelcomeShown(session());

        const exitTimer = setTimeout(() => setPhase('exiting'), WELCOME_TIMING.exitStartMs);
        timersRef.current = [exitTimer];

        const onKey = (e) => {
            if (e.key === 'Escape') dismissEarly();
        };
        window.addEventListener('keydown', onKey);

        return () => {
            clearTimers();
            window.removeEventListener('keydown', onKey);
        };
    }, [clearTimers, dismissEarly, phase]);

    if (phase === 'done') return siteConfig.developmentNotice ? <DevelopmentNotice /> : null;

    const isExiting = phase === 'exiting';

    return (
        <div
            role="presentation"
            aria-hidden="true"
            onClick={dismissEarly}
            className={`welcome-overlay fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 text-center select-none bg-[#FAF9F6] dark:bg-[#0A0A0A] ${
                isExiting ? 'welcome-overlay--exiting pointer-events-none' : ''
            }`}
        >

            <div className="relative flex w-full max-w-lg flex-col items-center">
                {/* 0–350ms: Large gold serif numeral "10" (~125px on desktop) */}
                <div className="welcome-numeral font-serif text-[clamp(4.75rem,13vw,7.8125rem)] font-normal leading-[0.9] tracking-[-0.04em] text-bfsu-gold-text">
                    10
                </div>

                {/* 200–650ms: Sequential academic typography */}
                <p className="welcome-step-1 mt-4 text-xs font-medium text-[#8A5A00]/90 sm:text-[13px] dark:text-[#D4AF37]/90">
                    2017–2027
                </p>

                <h2 className="welcome-step-3 mt-3 font-serif text-[clamp(2rem,5.5vw,3.15rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[#2D1B10] dark:text-[#F5F5F4]">
                    {siteConfig.name}
                </h2>

                <p className="welcome-step-4 mt-2.5 text-sm font-normal tracking-[0.06em] text-[#574E49] sm:text-base dark:text-[#A8A29E]">
                    University of Moratuwa
                </p>

                {/* 350–1000ms: Thin animated gold progress line */}
                <div className="mt-9 h-px w-40 overflow-hidden bg-[#2D1B10]/10 sm:w-48 dark:bg-white/10">
                    <div className="welcome-progress h-full w-full origin-left bg-gradient-to-r from-[#B8860B]/80 via-[#D4AF37] to-[#F3D88B]" />
                </div>

                {/* Small attribution */}
                <p className="welcome-step-5 mt-6 text-[11px] font-medium text-[#574E49]/75 dark:text-[#A8A29E]/75">
                    10 years of the Faculty of Business
                </p>
            </div>
        </div>
    );
};
