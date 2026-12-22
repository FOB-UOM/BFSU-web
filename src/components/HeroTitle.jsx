import { useEffect, useRef } from 'react';
import { siteConfig } from '../data/siteConfig';
import { useEffectsPaused } from '../utils/effects';

// Keep the two lines selectable and whole words shaped by the font. Freeze
// their advances in em units before changing either variable axis.
export function HeroTitle() {
    const ref = useRef(null);
    const paused = useEffectsPaused();
    useEffect(() => {
        const title = ref.current;
        const words = Array.from(title.querySelectorAll('.title-word'));
        const media = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
        if (paused || navigator.connection?.saveData) return;
        let frame, alive = true, ready = false;
        function reset() {
            cancelAnimationFrame(frame);
            for (const word of words) word.style.removeProperty('--near');
        }
        function measure() {
            if (!alive || !media.matches || ready) return;
            const widths = words.map(word => word.getBoundingClientRect().width / parseFloat(getComputedStyle(word).fontSize));
            words.forEach((word,i) => { word.style.width = widths[i] + 'em'; });
            ready = true;
        }
        document.fonts.load('400 52px "Bodoni Hero"').then(measure, () => {});
        function move(e) {
            if (!media.matches || e.pointerType !== 'mouse') return;
            if (!ready) {
                if (document.fonts.status !== 'loaded') return;
                measure();
            }
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const boxes = words.map(word => word.getBoundingClientRect());
                boxes.forEach((b,i) => {
                    const dx = Math.abs(e.clientX-b.x-b.width*.5)/(b.width*.55+48);
                    const dy = Math.abs(e.clientY-b.y-b.height*.5)/(b.height*1.15);
                    const influence = Math.max(0,1-dx*dx-dy*dy);
                    words[i].style.setProperty('--near', (Math.round(influence*16)/16).toString());
                });
            });
        }
        title.addEventListener('pointermove', move, { passive:true });
        title.addEventListener('pointerleave', reset);
        document.addEventListener('visibilitychange', reset);
        media.addEventListener('change', reset);
        return () => {
            alive = false;
            reset();
            for (const word of words) word.style.removeProperty('width');
            title.removeEventListener('pointermove', move);
            title.removeEventListener('pointerleave', reset);
            document.removeEventListener('visibilitychange', reset);
            media.removeEventListener('change', reset);
        };
    }, [paused]);

    function line(text) {
        const [first, second] = text.split(' ');
        return <span className="title-line"><span className="title-word">{first}</span>{' '}<span className="title-word">{second}</span></span>;
    }
    return <h1 ref={ref}>{line(siteConfig.hero.titleLine1)}{' '}{line(siteConfig.hero.titleLine2.replace("'", '’'))}</h1>;
}
