import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { departmentalSocieties } from '../data/societiesData';
import { useTheme } from '../context/ThemeContext';
import { useEffectsPaused } from '../utils/effects';

// Depth plane weights and magnetic strength per society for organic spatial balance.
const PHYSICS = [
    { depth: 0.78, magnet: 11, tilt: 1.4 }, // SOBA
    { depth: 1.0,  magnet: 13, tilt: 1.2 }, // FSS (center anchor)
    { depth: 0.84, magnet: 11, tilt: 1.4 }, // BPMSS
];

const FLOAT_LOGOS = {
    soba: { dark: '/images/logos/soba-float-dark.webp', light: '/images/logos/soba.webp' },
    fss: { dark: '/images/logos/fss-float-dark.webp', light: '/images/logos/fss-float-light.webp' },
    bpmss: { dark: '/images/logos/bpmss-float-dark.webp', light: '/images/logos/bpmss.webp' },
};

/**
 * Interactive floating composition showcasing the three authentic departmental
 * society logos (SOBA, FSS, BPMSS) within the opening viewport of /societies.
 * Combines subtle asynchronous float, cursor-responsive depth, gentle magnetic
 * attraction, atmospheric golden backlight, and direct keyboard/click navigation.
 */
export function FloatingSocietyLogos() {
    const stageRef = useRef(null);
    const itemRefs = useRef([]);
    const { theme } = useTheme();
    const paused = useEffectsPaused();

    useEffect(() => {
        const stage = stageRef.current;
        if (!stage || paused) return undefined;
        const motion = matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
        if (!motion.matches) return undefined;

        const state = departmentalSocieties.map(() => ({
            tx: 0, ty: 0, cx: 0, cy: 0, tr: 0, cr: 0,
        }));
        let raf = 0;

        const tick = () => {
            raf = 0;
            let moving = false;
            for (let i = 0; i < state.length; i++) {
                const s = state[i];
                const el = itemRefs.current[i];
                if (!el) continue;
                s.cx += (s.tx - s.cx) * 0.11;
                s.cy += (s.ty - s.cy) * 0.11;
                s.cr += (s.tr - s.cr) * 0.1;
                el.style.setProperty('--mx', `${s.cx.toFixed(2)}px`);
                el.style.setProperty('--my', `${s.cy.toFixed(2)}px`);
                el.style.setProperty('--mr', `${s.cr.toFixed(2)}deg`);
                if (
                    Math.abs(s.tx - s.cx) > 0.08 ||
                    Math.abs(s.ty - s.cy) > 0.08 ||
                    Math.abs(s.tr - s.cr) > 0.03
                ) {
                    moving = true;
                }
            }
            if (moving) raf = requestAnimationFrame(tick);
        };

        const schedule = () => {
            if (!raf && motion.matches) raf = requestAnimationFrame(tick);
        };

        const onMove = (event) => {
            if (event.pointerType === 'touch' || !motion.matches) return;
            const rect = stage.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
            const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
            stage.style.setProperty('--gx', `${(((event.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
            stage.style.setProperty('--gy', `${(((event.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);

            for (let i = 0; i < state.length; i++) {
                const el = itemRefs.current[i];
                if (!el) continue;
                const { depth, magnet, tilt } = PHYSICS[i] || PHYSICS[0];
                const r = el.getBoundingClientRect();
                const cx = r.left + r.width / 2;
                const cy = r.top + r.height / 2;
                const dx = event.clientX - cx;
                const dy = event.clientY - cy;
                const dist = Math.hypot(dx, dy);
                const radius = Math.max(r.width * 0.95, 220);
                const pull = dist < radius ? (1 - dist / radius) * (1 - dist / radius) : 0;

                // Stage parallax + gentle magnetic pull toward pointer
                state[i].tx = nx * 9 * depth + (dx / Math.max(radius, 1)) * magnet * pull * 2.2;
                state[i].ty = ny * 7 * depth + (dy / Math.max(radius, 1)) * magnet * pull * 2.2;
                state[i].tr = (nx * 0.9 + (dx / Math.max(radius, 1)) * tilt * pull);
            }
            schedule();
        };

        const onLeave = () => {
            for (const s of state) {
                s.tx = 0;
                s.ty = 0;
                s.tr = 0;
            }
            schedule();
        };

        const onMediaChange = () => {
            if (!motion.matches) {
                cancelAnimationFrame(raf);
                raf = 0;
                for (let i = 0; i < itemRefs.current.length; i++) {
                    const el = itemRefs.current[i];
                    if (el) {
                        el.style.removeProperty('--mx');
                        el.style.removeProperty('--my');
                        el.style.removeProperty('--mr');
                    }
                }
            }
        };

        stage.addEventListener('pointermove', onMove, { passive: true });
        stage.addEventListener('pointerleave', onLeave, { passive: true });
        motion.addEventListener('change', onMediaChange);
        return () => {
            cancelAnimationFrame(raf);
            stage.removeEventListener('pointermove', onMove);
            stage.removeEventListener('pointerleave', onLeave);
            motion.removeEventListener('change', onMediaChange);
        };
    }, [paused]);

    return (
        <div
            ref={stageRef}
            className="society-orbit-stage"
            data-paused={paused ? 'true' : 'false'}
            aria-label="Departmental societies"
        >
            <div className="society-orbit-glow" aria-hidden="true" />
            <div className="society-orbit-grid">
                {departmentalSocieties.map((org, idx) => (
                    <div
                        key={org.id}
                        ref={(node) => { itemRefs.current[idx] = node; }}
                        className={`society-orbit-item society-orbit-item--${org.id}`}
                    >
                        <Link
                            to={`/societies/${org.id}`}
                            className={`society-orbit-link society-orbit-link--${org.id}`}
                        >
                            <span className="society-orbit-float">
                                <span className="society-orbit-aura" aria-hidden="true" />
                                <span className={`society-orbit-emblem society-orbit-emblem--${org.id}`}>
                                    <img
                                        src={FLOAT_LOGOS[org.id]?.[theme === 'light' ? 'light' : 'dark'] || org.logo}
                                        alt=""
                                        loading="eager"
                                        decoding="async"
                                    />
                                </span>
                            </span>
                            <span className="society-orbit-meta">
                                <span className="society-orbit-code">
                                    {org.shortName}
                                    <ArrowUpRight size={14} aria-hidden="true" />
                                </span>
                                <span className="society-orbit-name">{org.name}</span>
                                <span className="society-orbit-dept">{org.department}</span>
                            </span>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
