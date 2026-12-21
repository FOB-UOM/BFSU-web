import { useSeason } from '../context/SeasonContext';
import { Snow } from '../components/Snow';
import { Lens, glassEvents } from '../utils/glass';
import { useTheme } from '../context/ThemeContext';
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';

import { useEffectsPaused } from '../utils/effects';

const localTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Colombo', hour: '2-digit', minute: '2-digit',
});

const portrait = '(orientation: portrait) and (max-width: 759px), (orientation: portrait) and (hover: none), (orientation: portrait) and (prefers-reduced-motion: reduce)';
const staticPane = '(prefers-reduced-motion: reduce), (hover: none), (max-width: 759px)';

function CampusTime() {
    const [time, setTime] = useState(() => localTime.format(Date.now()));
    useEffect(() => {
        const id = setInterval(() => setTime(localTime.format(Date.now())), 10000);
        return () => clearInterval(id);
    }, []);
    return <span className="campus-time"><MapPin size={15} aria-hidden="true" />
        Moratuwa, Sri Lanka <span>{time}</span>
    </span>;
}

export const HeroSection = () => {
    const { theme } = useTheme();
    const day = theme === 'light';
    const winter = useSeason() === 'christmas';
    const scene = '/images/campus/' + (winter ? 'christmas-' : 'faculty-') + theme;
    const still = winter ? scene : scene + '-rain';
    const image = useRef(null);
    const surface = useRef(null);
    const paused = useEffectsPaused();
    const [ready, setReady] = useState(false);
    const control = useRef(null);
    useEffect(() => {
        if (winter) return;
        const media = matchMedia('(min-width: 760px) and (hover: hover) and (prefers-reduced-motion: no-preference)');
        let generation = 0;
        function reset() {
            generation++;
            control.current?.destroy();
            control.current = null;
            setReady(false);
        }
        async function connect() {
            reset();
            if (!media.matches || navigator.connection?.saveData) return;
            const ticket = generation;
            try {
                const [{ createWindow }] = await Promise.all([import('../utils/rain'), image.current.decode()]);
                if (ticket !== generation) return;
                control.current = createWindow(surface.current, image.current, reset, day);
                setReady(Boolean(control.current));
            } catch {
                if (ticket === generation) reset();
            }
        }
        connect();
        media.addEventListener('change', connect);
        return () => { media.removeEventListener('change', connect); reset(); };
    }, [day, winter]);
    useEffect(() => { control.current?.pause(paused); }, [paused, ready, day]);

    // Touch and narrow screens keep the static pane. Reveal a patch of the
    // matching photograph on contact without cancelling native pan or zoom.
    const clear = useRef(null);
    useEffect(() => {
        const pane = clear.current;
        if (winter || paused || ready || navigator.connection?.saveData) return;
        const parent = pane.parentElement;
        let timer;
        function touch(e) {
            if (e.pointerType !== 'touch' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            const rect = pane.getBoundingClientRect();
            pane.style.backgroundImage = 'url(' + scene + (matchMedia('(orientation: portrait)').matches ? '-portrait' : '') + '.webp)';
            pane.style.setProperty('--touch', (e.clientX-rect.left)+'px '+(e.clientY-rect.top)+'px');
            pane.classList.add('clear');
            clearTimeout(timer);
            timer = setTimeout(() => pane.classList.remove('clear'), 550);
        }
        parent.addEventListener('pointerdown', touch, { passive:true });
        parent.addEventListener('pointermove', touch, { passive:true });
        return () => {
            clearTimeout(timer);
            pane.classList.remove('clear');
            pane.style.backgroundImage = '';
            parent.removeEventListener('pointerdown', touch);
            parent.removeEventListener('pointermove', touch);
        };
    }, [scene, paused, ready]);

    return (
        <section className={day ? 'window morning' : 'window evening'} id="home">
            <picture key={scene}>
                <source media={winter ? "(orientation: portrait)" : portrait} type="image/avif" srcSet={still + '-portrait.avif'} />
                <source media={winter ? "(orientation: portrait)" : portrait} srcSet={still + '-portrait.webp'} />
                <source media={staticPane} type="image/avif" srcSet={still + '.avif'} />
                <source media={staticPane} srcSet={still + '.webp'} />
                <source type="image/avif" srcSet={scene + '.avif'} />
                <img className="campus" ref={image} src={scene + '.webp'} width="1480" height="833"
                    onError={winter ? () => window.dispatchEvent(new Event("seasonerror")) : undefined}
                    alt={winter ? "AI-adapted Christmas scene at the Faculty of Business with snow and warm lights." : "AI-adapted view along the rain-wet walkway to the Faculty of Business entrance."} fetchPriority="high" />
            </picture>
            <Snow area="hero" />
            {!winter && <canvas aria-hidden="true" ref={surface} className={ready ? 'glass active' : 'glass'} />}
            <div ref={clear} aria-hidden="true" className="touch-glass" />
            <Lens />
            <div className="window-copy">
                <p>{siteConfig.university}</p>
                <h1>{siteConfig.hero.titleLine1} <em>{siteConfig.hero.titleLine2.replace("'", '’')}</em></h1>
                <Link className="discover liquid" {...glassEvents} to="/about">Explore our union <ArrowRight size={19} aria-hidden="true" /></Link>
            </div>
            <div className="window-foot">
                <CampusTime />
                <a href="#about" className="scroll-cue"><ArrowDown size={17} aria-hidden="true" /> Scroll to explore</a>
            </div>
        </section>
    );
};
