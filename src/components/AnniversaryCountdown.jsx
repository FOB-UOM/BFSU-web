import React, { useEffect, useRef, useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { getCountdownParts, pad2 } from '../utils/time';

/**
 * Shared live countdown hook synchronized across the homepage and /10-years page.
 * Drives off siteConfig.anniversary.celebrationDateIso (Asia/Colombo offset).
 */
export const useCelebrationCountdown = (targetIso = siteConfig.anniversary.celebrationDateIso, container) => {
    const [parts, setParts] = useState(() => getCountdownParts(targetIso));

    useEffect(() => {
        if (!targetIso) return undefined;
        let timer;
        let near = !container?.current || typeof IntersectionObserver === 'undefined';
        const update = () => {
            clearTimeout(timer);
            if (!near || document.hidden) return;
            const next = getCountdownParts(targetIso);
            setParts(next);
            if (!next.isComplete) timer = setTimeout(update, 1000 - Date.now() % 1000);
        };
        const observer = near ? null : new IntersectionObserver(([entry]) => {
            near = entry.isIntersecting;
            update();
        }, { rootMargin: '240px' });
        observer?.observe(container.current);
        document.addEventListener('visibilitychange', update);
        update();
        return () => {
            clearTimeout(timer);
            observer?.disconnect();
            document.removeEventListener('visibilitychange', update);
        };
    }, [targetIso, container]);

    return parts;
};

/**
 * Renders a numeric string with stable tabular width where only the
 * individual changing digit animates smoothly with refined 3D horology motion.
 */
const AnimatedDigits = ({ value, className = '' }) => (
    <span className={`inline-flex tabular-nums [perspective:260px] ${className}`} aria-hidden="true">
        {value.split('').map((char, idx) => (
            <span
                key={`${idx}`}
                className="relative inline-block w-[0.66em] overflow-hidden text-center align-top"
            >
                <span key={char} className="countdown-digit inline-block will-change-transform">
                    {char}
                </span>
            </span>
        ))}
    </span>
);

/**
 * Integrated architectural countdown horology strip.
 * - `variant="integrated"`: tailored for the deep-maroon anniversary artwork composition.
 * - `variant="surface"`: theme-adaptive (Light & Dark) for the dedicated /10-years page.
 */
export const AnniversaryCountdown = ({ variant = 'integrated', className = '' }) => {
    const { anniversary } = siteConfig;
    const container = useRef(null);
    const confirmedIso = !anniversary.celebrationIsHypothetical ? anniversary.celebrationDateIso : null;
    const { days, hours, minutes, seconds, isComplete } = useCelebrationCountdown(
        confirmedIso, container
    );

    // Never render a public countdown until an official celebration date is confirmed.
    if (!confirmedIso || !anniversary.celebrationDate) return null;

    const units = [
        { label: 'Days', value: String(days) },
        { label: 'Hours', value: pad2(hours) },
        { label: 'Minutes', value: pad2(minutes) },
        { label: 'Seconds', value: pad2(seconds) },
    ];

    const isIntegrated = variant === 'integrated';

    return (
        <div ref={container} className={className} aria-live="off">
            <div
                className={
                    isIntegrated
                        ? 'border-t border-bfsu-gold/25 pt-5'
                        : 'border-y border-bfsu-line py-6'
                }
            >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span
                        className={`text-sm font-semibold ${
                            isIntegrated ? 'text-bfsu-gold/90' : 'text-bfsu-gold-text'
                        }`}
                    >
                        {isComplete ? 'Celebration date reached' : 'Celebration countdown'}
                    </span>
                    <span
                        className={`text-sm font-medium tracking-[0.06em] ${
                            isIntegrated ? 'text-bfsu-ink/70' : 'text-bfsu-muted'
                        }`}
                    >
                        {anniversary.celebrationDate}
                    </span>
                </div>

                {/* Monolithic horology grid with hairline vertical dividers */}
                <div
                    role="timer"
                    aria-label={`${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds until ${anniversary.celebrationDate}`}
                    className={`grid grid-cols-4 divide-x ${
                        isIntegrated ? 'divide-bfsu-gold/20' : 'divide-bfsu-line'
                    }`}
                >
                    {units.map(({ label, value }) => (
                        <div key={label} className="flex flex-col items-center px-1.5 py-1 sm:px-3">
                            <AnimatedDigits
                                value={value}
                                className={`font-serif text-[clamp(1.65rem,3.2vw,2.35rem)] font-medium leading-none tracking-tight ${
                                    isIntegrated ? 'text-[#F5E2A6]' : 'text-bfsu-ink'
                                }`}
                            />
                            <span
                                className={`mt-2 text-xs font-semibold sm:text-sm ${
                                    isIntegrated ? 'text-bfsu-ink/60' : 'text-bfsu-muted'
                                }`}
                            >
                                {label}
                            </span>
                        </div>
                    ))}
                </div>

                {anniversary.celebrationIsHypothetical && anniversary.celebrationNotice && (
                    <p
                        className={`mt-4 border-t pt-3 text-sm leading-relaxed ${
                            isIntegrated
                                ? 'border-bfsu-gold/15 text-center text-bfsu-ink/65'
                                : 'border-bfsu-line text-bfsu-muted'
                        }`}
                    >
                        {anniversary.celebrationNotice}
                    </p>
                )}
            </div>
        </div>
    );
};
