import React, { useEffect, useRef, useState } from 'react';
import { AnniversaryCountdown } from './AnniversaryCountdown';

/**
 * Bespoke 10th Anniversary architectural emblem and integrated horology composition.
 * Features custom SVG path-drawing meridian rings, ten engraved decade ticks (2017–2027),
 * subtle dual-axis orbital motion, a sculpted metallic-gold serif "10" monogram,
 * and the integrated live countdown bar.
 */
export const AnniversaryArtwork = () => {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return undefined;
        if (typeof IntersectionObserver === 'undefined') {
            setInView(true);
            return undefined;
        }
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    io.disconnect();
                }
            },
            { threshold: 0.2 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    // 10 radial decade ticks evenly spaced around the 360° meridian ring (2017 -> 2027)
    const decadeTicks = Array.from({ length: 10 }, (_, i) => {
        const angle = (i * 36 - 90) * (Math.PI / 180);
        const rInner = 164;
        const rOuter = i === 0 || i === 5 ? 178 : 173;
        return {
            key: i,
            x1: 210 + rInner * Math.cos(angle),
            y1: 210 + rInner * Math.sin(angle),
            x2: 210 + rOuter * Math.cos(angle),
            y2: 210 + rOuter * Math.sin(angle),
            major: i === 0 || i === 5,
        };
    });

    return (
        <div
            ref={ref}
            className={`anniversary-stage relative overflow-hidden rounded-3xl border border-bfsu-gold/25 bg-[#1E110A]/70 px-5 pb-6 pt-6 shadow-lift backdrop-blur-sm sm:px-7 sm:pb-7 sm:pt-7 ${
                inView ? 'is-active' : ''
            }`}
        >
            {/* Subtle corner architectural hairlines */}
            <span aria-hidden="true" className="pointer-events-none absolute left-4 top-4 h-3 w-3 border-l border-t border-bfsu-gold/45" />
            <span aria-hidden="true" className="pointer-events-none absolute right-4 top-4 h-3 w-3 border-r border-t border-bfsu-gold/45" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b border-l border-bfsu-gold/45" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b border-r border-bfsu-gold/45" />

            {/* Soft warm radial aura behind the emblem */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_55%_at_50%_38%,rgba(212,175,55,0.14),transparent_72%)]"
            />

            {/* Top architectural caption */}
            <div className="relative flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.28em] text-bfsu-gold/75">
                <span>Est. 2017</span>
                <span>University of Moratuwa</span>
            </div>

            {/* Central SVG Horological / Academic Crest */}
            <div className="relative mx-auto my-2 aspect-square w-full max-w-[300px] sm:max-w-[330px]">
                <svg
                    viewBox="0 0 420 420"
                    className="h-full w-full overflow-visible"
                    role="img"
                    aria-label="10th Anniversary golden geometric crest celebrating 2017 to 2027"
                >
                    <defs>
                        <linearGradient id="bfsu-gold-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#9A6F14" stopOpacity="0.45" />
                            <stop offset="48%" stopColor="#F5DE93" stopOpacity="0.95" />
                            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.55" />
                        </linearGradient>
                        <linearGradient id="bfsu-gold-numeral" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#FFF0BC" />
                            <stop offset="45%" stopColor="#DFBA4B" />
                            <stop offset="100%" stopColor="#9E7216" />
                        </linearGradient>
                        <radialGradient id="bfsu-core-glow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.16" />
                            <stop offset="70%" stopColor="#D4AF37" stopOpacity="0.03" />
                            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                        </radialGradient>
                    </defs>

                    {/* Soft ambient inner core */}
                    <circle cx="210" cy="210" r="148" fill="url(#bfsu-core-glow)" />

                    {/* Outer path-drawn meridian ring */}
                    <circle
                        cx="210"
                        cy="210"
                        r="182"
                        fill="none"
                        stroke="url(#bfsu-gold-stroke)"
                        strokeWidth="1.1"
                        className="anniversary-ring-outer"
                    />

                    {/* Inner fine dashed dial */}
                    <circle
                        cx="210"
                        cy="210"
                        r="156"
                        fill="none"
                        stroke="rgba(212,175,55,0.28)"
                        strokeWidth="0.9"
                        strokeDasharray="2 7"
                        className="anniversary-ring-inner"
                    />

                    {/* Subtle architectural crosshair axes */}
                    <line x1="210" y1="16" x2="210" y2="38" stroke="rgba(212,175,55,0.55)" strokeWidth="1" />
                    <line x1="210" y1="382" x2="210" y2="404" stroke="rgba(212,175,55,0.55)" strokeWidth="1" />
                    <line x1="16" y1="210" x2="38" y2="210" stroke="rgba(212,175,55,0.35)" strokeWidth="1" />
                    <line x1="382" y1="210" x2="404" y2="210" stroke="rgba(212,175,55,0.35)" strokeWidth="1" />

                    {/* Ten engraved decade ticks */}
                    {decadeTicks.map((t) => (
                        <line
                            key={t.key}
                            x1={t.x1}
                            y1={t.y1}
                            x2={t.x2}
                            y2={t.y2}
                            stroke={t.major ? '#F5DE93' : 'rgba(212,175,55,0.6)'}
                            strokeWidth={t.major ? '1.5' : '1'}
                            strokeLinecap="round"
                        />
                    ))}

                    {/* Slow primary orbital ring with luminous node */}
                    <g className="anniversary-orbit-a" style={{ transformOrigin: '210px 210px' }}>
                        <ellipse
                            cx="210"
                            cy="210"
                            rx="168"
                            ry="112"
                            transform="rotate(-24 210 210)"
                            fill="none"
                            stroke="rgba(212,175,55,0.3)"
                            strokeWidth="0.9"
                        />
                        <circle cx="364" cy="142" r="3.2" fill="#F7E39F" />
                        <circle cx="364" cy="142" r="7" fill="rgba(247,227,159,0.22)" />
                    </g>

                    {/* Counter-rotating secondary orbital ring */}
                    <g className="anniversary-orbit-b" style={{ transformOrigin: '210px 210px' }}>
                        <ellipse
                            cx="210"
                            cy="210"
                            rx="148"
                            ry="96"
                            transform="rotate(32 210 210)"
                            fill="none"
                            stroke="rgba(212,175,55,0.2)"
                            strokeWidth="0.8"
                        />
                        <circle cx="85" cy="132" r="2.4" fill="#D4AF37" />
                    </g>

                    {/* Inner sculpted medallion ring */}
                    <circle
                        cx="210"
                        cy="210"
                        r="118"
                        fill="none"
                        stroke="rgba(212,175,55,0.32)"
                        strokeWidth="1"
                        className="anniversary-ring-medallion"
                    />
                </svg>

                {/* Sculpted kinetic numeral & academic micro-typography overlay */}
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="anniversary-kinetic-top text-[10px] font-semibold uppercase tracking-[0.34em] text-[#E6C768]/85">
                        Decade of Excellence
                    </span>
                    <span
                        className="anniversary-numeral mt-0.5 font-serif text-[clamp(4.6rem,11vw,6.25rem)] font-normal leading-[0.88] tracking-[-0.04em] bg-gradient-to-b from-[#FFF1C1] via-[#DFBA4B] to-[#9E7216] bg-clip-text text-transparent"
                    >
                        10
                    </span>
                    <span
                        aria-hidden="true"
                        className="mt-2 h-px w-12 bg-gradient-to-r from-transparent via-[#E6C768]/80 to-transparent"
                    />
                    <span className="anniversary-kinetic-bottom mt-2 text-[11px] font-medium tracking-[0.36em] text-[#F5E2A6]/90">
                        2017 · 2027
                    </span>
                </div>
            </div>

            {/* Integrated Live Countdown Horology Strip */}
            <AnniversaryCountdown variant="integrated" className="relative mt-2" />
        </div>
    );
};
