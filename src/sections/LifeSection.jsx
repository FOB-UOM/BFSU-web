import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { lifeFrames } from '../data/life';
import { PhotoViewer } from '../components/PhotoViewer';
import { getEventBySlug } from '../utils/content';
import { formatDate } from '../utils/format';
import './life.css';

const photos = lifeFrames.flatMap(frame => frame.photo ? [frame.photo] : []);
const number = i => String(i + 1).padStart(2, '0');

// Keep the network idle until a print approaches the screen horizontally AND vertically.
function Print({ photo, width }) {
    const holder = useRef(null);
    const [ready, setReady] = useState(false);
    useEffect(() => {
        if (!window.IntersectionObserver) return setReady(true);
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setReady(true);
                observer.disconnect();
            }
        }, { rootMargin: '400px', scrollMargin: '0px 320px' });
        observer.observe(holder.current);
        return () => observer.disconnect();
    }, []);
    const sizes = `(max-width: 899px) ${width * 1.8}vw, ${width}vw`;
    return <picture ref={holder} className={width >= 29 ? 'life-wide' : undefined}>
        {ready && <>
            {photo.avif && <source type="image/avif" srcSet={photo.avif} sizes={sizes} />}
            <img src={photo.src} srcSet={photo.webp} alt={photo.alt} sizes={sizes}
                decoding="async" style={{ objectPosition: photo.focal }}
                onLoad={e => e.currentTarget.classList.add('developed')} />
        </>}
    </picture>;
}

function details(photo) {
    const event = photo.event && getEventBySlug(photo.event);
    return <>
        {photo.date && <time className="block text-sm" dateTime={photo.date}>{formatDate(photo.date)}</time>}
        {event && <Link to={`/events/${event.slug}`}>{event.title} <ArrowRight size={16} /></Link>}
        {photo.href && <a href={photo.href}>More about this photograph</a>}
    </>;
}

// A keyboard user can tab directly to an offscreen print. Bring the page
// to its timeline position without intercepting wheel, arrow or touch events.
function focusPrint(e) {
    const button = e.currentTarget;
    const section = button.closest('.life');
    const viewport = section.querySelector('.life-window');
    if (!button.matches(':focus-visible') || getComputedStyle(viewport).overflowX !== 'clip') return;
    const track = button.closest('.life-track');
    const center = button.offsetLeft + button.offsetWidth / 2;
    const progress = Math.min(1, Math.max(0, (center - viewport.clientWidth / 2) / (track.offsetWidth - viewport.clientWidth)));
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + progress * (section.offsetHeight - innerHeight), behavior: 'instant' });
}

export function LifeSection() {
    return (
        <section className="life" aria-labelledby="life-title">
            <div className="life-stage">
                <div className="frame life-heading">
                    <h2 id="life-title"><em>Life</em> at BFSU</h2>
                    <Link to="/gallery" className="life-link">Full gallery <ArrowRight aria-hidden size={19} /></Link>
                </div>
                <PhotoViewer images={photos} title="Life at BFSU" details={details}>
                    {open => <div className="life-window" role="region" aria-label={photos.length ? 'Photographic collection' : 'Planned photographs'} tabIndex={0}>
                        <div className="life-track">
                            {lifeFrames.map(({ box: [x,y,w,h], label, photo, tone }, i) => {
                                const Tag = photo ? 'button' : 'div';
                                return <Tag className={`life-print ${tone}`} key={label}
                                    style={{ '--x': x, '--y': y, '--w': w, '--h': h, '--drift': w < 20 ? '5%' : '-3%' }}
                                    {...(photo ? { type: 'button', 'aria-haspopup': 'dialog', onFocus: focusPrint,
                                        onClick: () => open(photos.indexOf(photo)) } : {})}>
                                    <span className="life-paper">
                                        {photo ? <Print photo={photo} width={w} /> : <i aria-hidden>{number(i)}</i>}
                                    </span>
                                    <span className="life-caption">
                                        <span>{photo?.caption || label}</span>
                                        {photo?.date && <time dateTime={photo.date}>{formatDate(photo.date)}</time>}
                                    </span>
                                </Tag>;
                            })}
                        </div>
                    </div>}
                </PhotoViewer>
                <div className="frame life-index" aria-hidden="true">01<span />{number(lifeFrames.length - 1)}</div>
            </div>
        </section>
    );
}
