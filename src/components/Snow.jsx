import { useEffect, useRef } from 'react';
import { useSeason } from '../context/SeasonContext';
import { useEffectsPaused } from '../utils/effects';

// Keep module paths explicit so Vite can omit inactive effects.
const layers = {
    valentines: () => import('../utils/weather/petals').then(m => (c,p) => m.petals(c,p,true)),
    'new-year': () => import('../utils/weather/petals').then(m => (c,p) => m.petals(c,p,false)),
    halloween: () => import('../utils/weather/halloween').then(m => m.default),
    poson: () => import('../utils/weather/poson').then(m => m.default),
};

async function load(season) {
    if (season === 'christmas') return (await import('../utils/snow')).snowfall;
    const [{ startLayer }, render] = await Promise.all([import('../utils/weather/weatherEngine'), layers[season]()]);
    return node => startLayer(node, render);
}

export function Snow({ area = 'header' }) {
    const season = useSeason();
    const enabled = season === 'christmas' || (area === 'hero' && Boolean(layers[season]));
    const paused = useEffectsPaused();
    const canvas = useRef(null);
    useEffect(() => {
        if (!enabled || paused || navigator.connection?.saveData) return;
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
                    const create = await load(season);
                    if (id !== revision) return;
                    controller = create(node, area);
                }
                controller.start();
            } catch {
                if (id === revision && area === 'hero') window.dispatchEvent(new Event('seasonerror'));
            }
        }
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting && (area !== 'hero' || entry.intersectionRatio > .24);
            update();
        }, { threshold: [0,.24] });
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
    return enabled && !paused
        ? <canvas key={season} ref={canvas} className={'snow snow-' + area} aria-hidden="true" /> : null;
}
