import { useEffect, useRef } from 'react';
import { useSeason } from '../context/SeasonContext';
import { useEffectsPaused } from '../utils/effects';

export function Snow({ area = 'header' }) {
    const season = useSeason();
    const paused = useEffectsPaused();
    const canvas = useRef(null);
    useEffect(() => {
        if (season !== 'christmas' || paused || navigator.connection?.saveData) return;
        const node = canvas.current;
        const reduced = matchMedia('(prefers-reduced-motion: reduce)');
        let visible = false, controller, revision = 0;
        async function update() {
            const id = ++revision;
            if (!visible || reduced.matches || document.hidden) {
                controller?.stop();
                if (reduced.matches) {
                    controller?.destroy();
                    controller = null;
                }
                return;
            }
            try {
                if (!controller) {
                    const { snowfall } = await import('../utils/snow');
                    if (id !== revision) return;
                    controller = snowfall(node, area);
                }
                controller.start();
            } catch {
                if (id === revision && area === 'hero') window.dispatchEvent(new Event('seasonerror'));
            }
        }
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            update();
        });
        observer.observe(node);
        reduced.addEventListener('change', update);
        document.addEventListener('visibilitychange', update);
        return () => {
            revision++;
            observer.disconnect();
            reduced.removeEventListener('change', update);
            document.removeEventListener('visibilitychange', update);
            controller?.destroy();
        };
    }, [season, area, paused]);
    return season === 'christmas' && !paused
        ? <canvas ref={canvas} className={'snow snow-' + area} aria-hidden="true" /> : null;
}
