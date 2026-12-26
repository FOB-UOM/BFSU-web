import React, { useEffect, useRef, useState } from 'react';
import { AnniversaryCountdown } from './AnniversaryCountdown';
import { computeParallaxFrame, lerp, normalizePointer } from '../utils/parallax';

const REST_STATE = { nx: 0, ny: 0, px: 50, py: 38, glow: 0 };
const LERP_ACTIVE = 0.11;
const LERP_RETURN = 0.085;
const EPSILON = 0.0008;

const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Bespoke 10th Anniversary architectural emblem and integrated horology composition.
 * Features custom SVG path-drawing meridian rings, ten engraved decade ticks (2017–2027),
 * subtle dual-axis orbital motion, a sculpted metallic-gold serif "10" monogram,
 * smooth requestAnimationFrame 3D parallax across independent depth layers,
 * cursor-following metallic illumination, and the integrated live countdown bar.
 */
export const AnniversaryArtwork = () => {
    const stageRef = useRef(null);
    const [inView, setInView] = useState(false);

    // Imperative animation state kept outside React to avoid per-frame re-renders
    const motionRef = useRef({
        current: { ...REST_STATE },
        target: { ...REST_STATE },
        active: false,
        rafId: 0,
    });

    useEffect(() => {
        const el = stageRef.current;
        if (!el) return undefined;
        if (typeof IntersectionObserver === 'undefined') {
            el.dataset.playing = 'true';
            setInView(true);
            return undefined;
        }
        let visible = false;
        const sync = () => { el.dataset.playing = String(visible && !document.hidden); };
        const io = new IntersectionObserver(
            ([entry]) => {
                // Stop the orbits when only the edge remains above the touch gallery.
                visible = entry.isIntersecting && entry.intersectionRatio >= .2;
                sync();
                // Draw the crest once. Only pause the continuous orbits on exit.
                if (entry.intersectionRatio >= .2) setInView(true);
            },
            { threshold: [0, .2] }
        );
        io.observe(el);
        document.addEventListener('visibilitychange', sync);
        return () => {
            io.disconnect();
            document.removeEventListener('visibilitychange', sync);
        };
    }, []);

    // Clean up any pending animation frame on unmount
    useEffect(() => {
        const motion = motionRef.current;
        return () => {
            if (motion.rafId) cancelAnimationFrame(motion.rafId);
        };
    }, []);

    const applyFrameToDom = (state) => {
        const el = stageRef.current;
        if (!el) return;
        const frame = computeParallaxFrame(state.nx, state.ny);
        el.style.setProperty('--tilt-x', `${frame.tiltX}deg`);
        el.style.setProperty('--tilt-y', `${frame.tiltY}deg`);
        el.style.setProperty('--bg-x', `${frame.bgX}px`);
        el.style.setProperty('--bg-y', `${frame.bgY}px`);
        el.style.setProperty('--orbit-x', `${frame.orbitX}px`);
        el.style.setProperty('--orbit-y', `${frame.orbitY}px`);
        el.style.setProperty('--fg-x', `${frame.fgX}px`);
        el.style.setProperty('--fg-y', `${frame.fgY}px`);
        el.style.setProperty('--cd-x', `${frame.countdownX}px`);
        el.style.setProperty('--cd-y', `${frame.countdownY}px`);
        el.style.setProperty('--mx', `${state.px.toFixed(2)}%`);
        el.style.setProperty('--my', `${state.py.toFixed(2)}%`);
        el.style.setProperty('--glow-o', state.glow.toFixed(3));
        el.style.setProperty('--sheen-angle', `${frame.sheenAngle}deg`);
    };

    const scheduleTick = () => {
        const motion = motionRef.current;
        if (motion.rafId) return;

        const step = () => {
            const { current, target, active } = motion;
            const ease = active ? LERP_ACTIVE : LERP_RETURN;

            current.nx = lerp(current.nx, target.nx, ease);
            current.ny = lerp(current.ny, target.ny, ease);
            current.px = lerp(current.px, target.px, ease);
            current.py = lerp(current.py, target.py, ease);
            current.glow = lerp(current.glow, target.glow, ease);

            applyFrameToDom(current);

            const settled =
                Math.abs(current.nx - target.nx) < EPSILON &&
                Math.abs(current.ny - target.ny) < EPSILON &&
                Math.abs(current.px - target.px) < 0.05 &&
                Math.abs(current.py - target.py) < 0.05 &&
                Math.abs(current.glow - target.glow) < EPSILON;

            if (settled) {
                Object.assign(current, target);
                applyFrameToDom(current);
                motion.rafId = 0;
                return;
            }
            motion.rafId = requestAnimationFrame(step);
        };

        motion.rafId = requestAnimationFrame(step);
    };

    const updateTargetFromPoint = (clientX, clientY, scale = 1) => {
        if (prefersReducedMotion()) return;
        const el = stageRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const { nx, ny, px, py } = normalizePointer(clientX, clientY, rect);
        const motion = motionRef.current;
        motion.active = true;
        motion.target = {
            nx: nx * scale,
            ny: ny * scale,
            px,
            py,
            glow: scale < 1 ? 0.78 : 1,
        };
        scheduleTick();
    };

    const resetToRest = () => {
        const motion = motionRef.current;
        motion.active = false;
        motion.target = { ...REST_STATE };
        if (!prefersReducedMotion()) scheduleTick();
    };

    const onPointerMove = (e) => {
        if (e.pointerType === 'touch') return;
        updateTargetFromPoint(e.clientX, e.clientY, 1);
    };

    const onPointerDown = (e) => {
        if (e.pointerType === 'touch') {
            updateTargetFromPoint(e.clientX, e.clientY, 0.65);
        }
    };

    const onTouchMove = (e) => {
        const touch = e.touches?.[0];
        if (touch) updateTargetFromPoint(touch.clientX, touch.clientY, 0.65);
    };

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
            ref={stageRef}
            onPointerMove={onPointerMove}
            onPointerLeave={resetToRest}
            onPointerDown={onPointerDown}
            onPointerUp={resetToRest}
            onPointerCancel={resetToRest}
            onTouchMove={onTouchMove}
            onTouchEnd={resetToRest}
            onTouchCancel={resetToRest}
            className={`anniversary-stage relative overflow-hidden px-3 pb-6 pt-6 sm:px-7 sm:pb-7 sm:pt-7 ${
                inView ? 'is-active' : ''
            }`}
        >
            {/* Cursor-following metallic illumination layer */}
            <div aria-hidden="true" className="anniversary-illumination pointer-events-none absolute inset-0" />

            {/* Central SVG Horological / Academic Crest with independent parallax layers */}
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
                        <radialGradient id="bfsu-core-glow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.18" />
                            <stop offset="70%" stopColor="#D4AF37" stopOpacity="0.04" />
                            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                        </radialGradient>
                    </defs>

                    {/* Background depth layer: ambient core, meridian ring, crosshairs, decade ticks */}
                    <g className="anniversary-layer-bg">
                        <circle cx="210" cy="210" r="148" fill="url(#bfsu-core-glow)" />

                        <circle
                            cx="210"
                            cy="210"
                            r="182"
                            fill="none"
                            stroke="url(#bfsu-gold-stroke)"
                            strokeWidth="1.1"
                            className="anniversary-ring-outer"
                        />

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

                        <line x1="210" y1="16" x2="210" y2="38" stroke="rgba(212,175,55,0.55)" strokeWidth="1" />
                        <line x1="210" y1="382" x2="210" y2="404" stroke="rgba(212,175,55,0.55)" strokeWidth="1" />
                        <line x1="16" y1="210" x2="38" y2="210" stroke="rgba(212,175,55,0.35)" strokeWidth="1" />
                        <line x1="382" y1="210" x2="404" y2="210" stroke="rgba(212,175,55,0.35)" strokeWidth="1" />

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
                    </g>

                    {/* Mid depth layer: dual counter-rotating orbital rings & medallion frame */}
                    <g className="anniversary-layer-orbit">
                        <g className="anniversary-orbit-a" style={{ transformOrigin: '210px 210px' }}>
                            <ellipse
                                cx="210"
                                cy="210"
                                rx="168"
                                ry="112"
                                transform="rotate(-24 210 210)"
                                fill="none"
                                stroke="rgba(212,175,55,0.32)"
                                strokeWidth="0.95"
                            />
                            <circle cx="364" cy="142" r="3.2" fill="#F7E39F" />
                            <circle cx="364" cy="142" r="7.5" fill="rgba(247,227,159,0.24)" />
                        </g>

                        <g className="anniversary-orbit-b" style={{ transformOrigin: '210px 210px' }}>
                            <ellipse
                                cx="210"
                                cy="210"
                                rx="148"
                                ry="96"
                                transform="rotate(32 210 210)"
                                fill="none"
                                stroke="rgba(212,175,55,0.22)"
                                strokeWidth="0.85"
                            />
                            <circle cx="85" cy="132" r="2.5" fill="#D4AF37" />
                        </g>

                        <circle
                            cx="210"
                            cy="210"
                            r="118"
                            fill="none"
                            stroke="rgba(212,175,55,0.34)"
                            strokeWidth="1"
                            className="anniversary-ring-medallion"
                        />
                    </g>
                </svg>

                {/* Foreground depth layer: sculpted metallic-gold "10" numeral & kinetic typography */}
                <div className="anniversary-layer-fg pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="anniversary-kinetic-top text-sm font-medium text-[#E6C768]/85">
                        Faculty of Business
                    </span>
                    <span className="anniversary-numeral mt-4 font-serif text-[clamp(4.6rem,11vw,6.25rem)] font-normal leading-[0.88] tracking-[-0.04em] bg-gradient-to-b from-[#FFF1C1] via-[#DFBA4B] to-[#9E7216] bg-clip-text text-transparent drop-shadow-[0_6px_18px_rgba(212,175,55,0.18)]">
                        10
                    </span>

                    <span className="anniversary-kinetic-bottom mt-2 text-[11px] font-medium text-[#F5E2A6]/90">
                        2017–2027
                    </span>
                </div>
            </div>

            {/* Integrated Live Countdown Horology Strip (subtle grounded depth) */}
            <div className="anniversary-layer-countdown relative mt-2">
                <AnniversaryCountdown variant="integrated" />
            </div>
        </div>
    );
};
