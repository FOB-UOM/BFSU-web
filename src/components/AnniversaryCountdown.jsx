import React, { useEffect, useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { getCountdownParts, pad2 } from '../utils/time';

/**
 * Shared live countdown hook synchronized across the homepage and /10-years page.
 * Drives off siteConfig.anniversary.celebrationDateIso (Asia/Colombo offset).
 */
export const useCelebrationCountdown = (targetIso = siteConfig.anniversary.celebrationDateIso) => {
    const [parts, setParts] = useState(() => getCountdownParts(targetIso));

    useEffect(() => {
        if (!targetIso) return undefined;
        setParts(getCountdownParts(targetIso));
        const id = setInterval(() => {
            setParts(getCountdownParts(targetIso));
        }, 1000);
        return () => clearInterval(id);
    }, [targetIso]);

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
    const { days, hours, minutes, seconds, isComplete } = useCelebrationCountdown(
        anniversary.celebrationDateIso
    );

    const units = [
        { label: 'Days', value: String(days) },
        { label: 'Hours', value: pad2(hours) },
        { label: 'Minutes', value: pad2(minutes) },
        { label: 'Seconds', value: pad2(seconds) },
    ];

    const isIntegrated = variant === 'integrated';

    return (
        <div className={className} aria-live="off">
            <div
                className={
                    isIntegrated
                        ? 'border-t border-bfsu-gold/25 pt-5'
                        : 'rounded-2xl border border-bfsu-line bg-bfsu-surface/90 p-5 shadow-soft backdrop-blur-sm sm:p-6'
                }
            >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span
                        className={`text-[10px] font-semibold uppercase tracking-[0.26em] ${
                            isIntegrated ? 'text-bfsu-gold/90' : 'text-bfsu-gold-text'
                        }`}
                    >
                        {isComplete ? 'Celebration Milestone Reached' : 'Countdown to Celebration'}
                    </span>
                    <span
                        className={`text-[11px] font-medium tracking-[0.06em] ${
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
                                className={`mt-2 text-[9px] font-semibold uppercase tracking-[0.24em] sm:text-[10px] ${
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
                        className={`mt-4 border-t pt-3 text-[11px] leading-relaxed ${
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
