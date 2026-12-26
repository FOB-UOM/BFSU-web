import { useEffect, useRef } from 'react';
import { useEffectsPaused } from '../utils/effects';

export function Atmosphere() {
    const layer = useRef(null);
    const secondary = useRef(null);
    const paused = useEffectsPaused();

    useEffect(() => {
        const pointer = matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)');
        if (paused) return undefined;
        const el = layer.current;
        const sec = secondary.current;
        if (!el) return undefined;

        let frame = 0;
        let tx = 18;
        let ty = -16;
        let cx = 18;
        let cy = -16;

        function tick() {
            frame = 0;
            if (!pointer.matches) return;
            cx += (tx - cx) * 0.14;
            cy += (ty - cy) * 0.14;
            el.style.transform = `translate3d(${cx.toFixed(2)}%, ${cy.toFixed(2)}%, 0)`;
            if (sec) {
                sec.style.transform = `translate3d(${(-cx * 0.35).toFixed(2)}%, ${(-cy * 0.28).toFixed(2)}%, 0)`;
            }
            if (Math.abs(tx - cx) > 0.08 || Math.abs(ty - cy) > 0.08) {
                frame = requestAnimationFrame(tick);
            }
        }

        function onMediaChange() {
            if (!pointer.matches && frame) {
                cancelAnimationFrame(frame);
                frame = 0;
            }
        }

        function move({ clientX, clientY, pointerType, target }) {
            if (!pointer.matches || pointerType === 'touch' || target.closest?.('.window, .colophon, dialog')) return;
            tx = (clientX / innerWidth - 0.5) * 76;
            ty = (clientY / innerHeight - 0.5) * 60;
            if (!frame) frame = requestAnimationFrame(tick);
        }

        pointer.addEventListener('change', onMediaChange);
        window.addEventListener('pointermove', move, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            pointer.removeEventListener('change', onMediaChange);
            window.removeEventListener('pointermove', move);
            el.style.transform = '';
            if (sec) sec.style.transform = '';
        };
    }, [paused]);

    return (
        <div className="atmosphere" aria-hidden="true" data-static={paused}>
            <div ref={layer} />
            <span className="atmosphere-counter" ref={secondary} />
        </div>
    );
}
