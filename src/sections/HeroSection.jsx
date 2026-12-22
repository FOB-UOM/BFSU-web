import { trackEntrance } from '../utils/trackEntrance';
import { FacebookIcon, LinkedInIcon } from '../components/ui/SocialIcons';
import { HeroTitle } from '../components/HeroTitle';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { labels } from '../data/seasons';
import { useSeason } from '../context/SeasonContext';
import { Snow } from '../components/Snow';
import { Lens, glassEvents } from '../utils/glass';
import { useTheme } from '../context/ThemeContext';
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';

import { useEffectsPaused } from '../utils/effects';

const Lanterns = lazy(() => import('../components/Lanterns').catch(() => {
    window.dispatchEvent(new Event('seasonerror'));
    return { default: () => null };
}));

const localTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Colombo', hour: '2-digit', minute: '2-digit',
});

const portrait = '(orientation: portrait) and (max-width: 759px), (orientation: portrait) and (hover: none), (orientation: portrait) and (prefers-reduced-motion: reduce)';
const staticPane = '(prefers-reduced-motion: reduce), (hover: none), (max-width: 759px)';

// Offset within the link, so the target and focus outline never move.
function attract(event) {
    if (event.pointerType !== 'mouse') return;
    const link = event.currentTarget;
    link.style.setProperty('--x', (event.nativeEvent.offsetX - 23) * .15 + 'px');
    link.style.setProperty('--y', (event.nativeEvent.offsetY - 23) * .15 + 'px');
}

function UnionProfiles() {
    const { facebook, linkedin } = siteConfig.social;
    return (
        <div className="hero-socials">
            {[[facebook, FacebookIcon], [linkedin, LinkedInIcon]].map(([account, Icon]) => (
                <a key={account.url} href={account.url} target="_blank" rel="noopener noreferrer"
                    aria-label={`BFSU on ${account.label} (opens in a new tab)`} onPointerMove={attract}>
                    <Icon size={29} />
                </a>
            ))}
        </div>
    );
}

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
    const season = useSeason();
    const seasonal = season !== 'rain';
    const scene = (season === 'rain' ? '/images/campus/faculty-' : season === 'christmas'
        ? '/images/campus/christmas-' : '/images/seasons/' + season + '-') + theme;
    const still = seasonal ? scene : scene + '-rain';
    const image = useRef(null);
    const surface = useRef(null);
    const paused = useEffectsPaused();
    const [ready, setReady] = useState(false);
    const control = useRef(null);
    useEffect(() => {
        if (seasonal) return;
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
    }, [day, seasonal]);
    useEffect(() => { control.current?.pause(paused); }, [paused, ready, day]);

    useEffect(() => {
        if (paused || (!seasonal && ready)) return;
        return trackEntrance(image.current);
    }, [scene, paused, seasonal, ready]);

    // Touch and narrow screens keep the static pane. Reveal a patch of the
    // matching photograph on contact without cancelling native pan or zoom.
    const clear = useRef(null);
    useEffect(() => {
        const pane = clear.current;
        if (seasonal || paused || ready || navigator.connection?.saveData) return;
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
                <source media={seasonal ? "(orientation: portrait)" : portrait} type="image/avif" srcSet={still + '-portrait.avif'} />
                <source media={seasonal ? "(orientation: portrait)" : portrait} srcSet={still + '-portrait.webp'} />
                <source media={staticPane} type="image/avif" srcSet={still + '.avif'} />
                <source media={staticPane} srcSet={still + '.webp'} />
                <source type="image/avif" srcSet={scene + '.avif'} />
                <img className="campus" ref={image} src={scene + '.webp'} width="1480" height="833"
                    onError={seasonal ? () => window.dispatchEvent(new Event("seasonerror")) : undefined}
                    alt={seasonal ? "AI-adapted " + labels[season] + " scene at the Faculty of Business entrance." : "AI-adapted view along the rain-wet walkway to the Faculty of Business entrance."} fetchPriority="high" />
            </picture>
            <Snow area="hero" />
            {season === 'vesak' && <Suspense fallback={null}><Lanterns /></Suspense>}
            {!seasonal && <canvas aria-hidden="true" ref={surface} className={ready ? 'glass active' : 'glass'} />}
            <div ref={clear} aria-hidden="true" className="touch-glass" />
            <Lens />
            <div className="window-copy">
                <p>{siteConfig.university}</p>
                <HeroTitle />
                <Link className="discover liquid" {...glassEvents} to="/about">Explore our union <ArrowRight size={19} aria-hidden="true" /></Link>
                <UnionProfiles />
            </div>
            <div className="window-foot">
                <CampusTime />
                <a href="#about" className="scroll-cue"><ArrowDown size={17} aria-hidden="true" /> Scroll to explore</a>
            </div>
        </section>
    );
};
