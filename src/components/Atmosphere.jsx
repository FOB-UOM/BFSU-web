import { useEffect, useRef } from 'react';
import { useEffectsPaused } from '../utils/effects';

export function Atmosphere() {
    const layer = useRef(null);
    const paused = useEffectsPaused();
    useEffect(() => {
        const pointer = matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)');
        if (paused) return;
        const el = layer.current;
        let frame = 0;
        let x, y;
        function move({ clientX, clientY, pointerType, target }) {
            if (!pointer.matches || pointerType === 'touch' || target.closest?.('.window, .colophon, dialog')) return;
            x = clientX;
            y = clientY;
            if (frame) return;
            frame = requestAnimationFrame(() => {
                frame = 0;
                el.style.transform = `translate3d(${(x / innerWidth - .5) * 80}%, ${(y / innerHeight - .5) * 64}%, 0)`;
            });
        }
        window.addEventListener('pointermove', move, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', move);
            el.style.transform = '';
        };
    }, [paused]);
    return <div className="atmosphere" aria-hidden="true" data-static={paused}><div ref={layer} /></div>;
}
