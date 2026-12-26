import React, { useEffect, useRef, useState } from 'react';
import { useEffectsPaused } from '../utils/effects';

const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Oversized interactive Liquid-Gold BFSU closing wordmark.
 * Defers both the <canvas> node and the WebGL2 molten-gold shader chunk until
 * the footer approaches the viewport (IntersectionObserver).
 * Renders the sculpted static metallic-gold Newsreader serif wordmark directly
 * (with zero WebGL context overhead) when reduced motion is preferred, Save-Data
 * is active, or WebGL2 is unavailable.
 */
export function LiquidGoldWordmark() {
    const hostRef = useRef(null);
    const canvasRef = useRef(null);
    const engineRef = useRef(null);
    const paused = useEffectsPaused();
    const [reduced, setReduced] = useState(prefersReducedMotion);
    const [near, setNear] = useState(false);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        if (typeof window === 'undefined' || !window.matchMedia) return undefined;
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const onChange = () => setReduced(mq.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    useEffect(() => {
        const host = hostRef.current;
        if (!host || near || reduced) return undefined;
        if (navigator.connection?.saveData) return undefined;
        if (typeof IntersectionObserver === 'undefined') {
            setNear(true);
            return undefined;
        }
        const observer = new IntersectionObserver(
            (entries) => {
                if (!entries.some((e) => e.isIntersecting)) return;
                observer.disconnect();
                setNear(true);
            },
            { rootMargin: '480px' }
        );
        observer.observe(host);
        return () => observer.disconnect();
    }, [near, reduced]);

    useEffect(() => {
        if (!near || reduced) return undefined;
        const host = hostRef.current;
        const canvas = canvasRef.current;
        if (!host || !canvas) return undefined;

        let cancelled = false;

        async function boot() {
            try {
                if (document.fonts?.ready) {
                    await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]);
                }
                const { createLiquidGoldWordmark } = await import('../utils/liquidGold');
                if (cancelled) return;
                const engine = createLiquidGoldWordmark(canvas, host, {
                    text: 'BFSU',
                    onReady: () => {
                        if (!cancelled) setReady(true);
                    },
                    onLoss: () => {
                        if (!cancelled) setReady(false);
                    },
                });
                if (!engine) return;
                engine.setPaused(paused);
                engineRef.current = engine;
            } catch {
                // Static metallic-gold fallback stays visible
            }
        }

        boot();

        return () => {
            cancelled = true;
            engineRef.current?.destroy();
            engineRef.current = null;
            setReady(false);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [near, reduced]);

    useEffect(() => {
        engineRef.current?.setPaused(paused);
    }, [paused]);

    const showCanvas = near && !reduced;

    return (
        <div
            ref={hostRef}
            className={`gold-wordmark-stage${ready && showCanvas ? ' is-ready' : ''}`}
            data-liquid-gold={ready && showCanvas ? (paused ? 'paused' : 'active') : 'fallback'}
            aria-hidden="true"
        >
            <div className="gold-wordmark-halo" />
            <span className="gold-wordmark-fallback">BFSU</span>
            {showCanvas && <canvas ref={canvasRef} className="gold-wordmark-canvas" />}
        </div>
    );
}
