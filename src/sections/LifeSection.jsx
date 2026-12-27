import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { lifeFrames } from '../data/life';
import { PhotoViewer } from '../components/PhotoViewer';
import { getEventBySlug } from '../utils/content';
import { formatDate } from '../utils/format';
import './life.css';

const photos = lifeFrames.flatMap(frame => frame.photo ? [frame.photo] : []);
const number = i => String(i + 1).padStart(2, '0');

// Keep the network idle until a print approaches the screen horizontally AND vertically.
const loadPrint = new WeakMap();
let nearGallery;
function Print({ photo, width }) {
    const holder = useRef(null);
    const [ready, setReady] = useState(false);
    useEffect(() => {
        if (!window.IntersectionObserver) {
            setReady(true);
            return;
        }
        const node = holder.current;
        nearGallery ??= new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                loadPrint.get(entry.target)?.(true);
                nearGallery.unobserve(entry.target);
            }
        }, { rootMargin: '400px', scrollMargin: '0px 320px' });
        loadPrint.set(node, setReady);
        nearGallery.observe(node);
        return () => {
            nearGallery.unobserve(node);
            loadPrint.delete(node);
        };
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
        {event && <Link to={`/events/${event.slug}`}>{event.title}</Link>}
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
    const railRef = useRef(null);

    // Optional mouse drag-to-pan only when native horizontal scroll mode is active
    // (short desktop windows or browsers without CSS view timelines). Never intercepts wheel or touch.
    useEffect(() => {
        const rail = railRef.current;
        if (!rail) return undefined;
        let dragging = false;
        let startX = 0;
        let startScroll = 0;

        const onDown = (e) => {
            if (e.pointerType !== 'mouse' || e.button !== 0) return;
            if (getComputedStyle(rail).overflowX === 'clip') return;
            if (e.target.closest('button, a')) return;
            dragging = true;
            startX = e.clientX;
            startScroll = rail.scrollLeft;
            rail.classList.add('is-dragging');
            rail.setPointerCapture?.(e.pointerId);
        };
        const onMove = (e) => {
            if (!dragging) return;
            rail.scrollLeft = startScroll - (e.clientX - startX);
        };
        const onUp = (e) => {
            if (!dragging) return;
            dragging = false;
            rail.classList.remove('is-dragging');
            rail.releasePointerCapture?.(e.pointerId);
        };

        rail.addEventListener('pointerdown', onDown);
        rail.addEventListener('pointermove', onMove);
        rail.addEventListener('pointerup', onUp);
        rail.addEventListener('pointercancel', onUp);
        return () => {
            rail.removeEventListener('pointerdown', onDown);
            rail.removeEventListener('pointermove', onMove);
            rail.removeEventListener('pointerup', onUp);
            rail.removeEventListener('pointercancel', onUp);
        };
    }, []);

    return (
        <section id="life" className="life" aria-labelledby="life-title">
            <div className="life-stage">
                <div className="frame life-heading">
                    <h2 id="life-title">
                        <span className="life-title-top"><em>Life</em> at the</span>
                        <span className="life-title-bottom">Faculty of Business</span>
                    </h2>
                    <Link to="/gallery" className="life-link">Full gallery</Link>
                </div>
                <PhotoViewer images={photos} title="Life at the Faculty of Business" details={details}>
                    {open => <div ref={railRef} className="life-window" role="region" aria-label={photos.length ? 'Photographic collection' : 'Planned photographs'} tabIndex={0}>
                        <div className="life-track">
                            {lifeFrames.map(({ box: [x, y, w, h], label, photo, tone }, i) => {
                                const Tag = photo ? 'button' : 'div';
                                const depthClass = i % 3 === 1 ? ' life-depth-a' : i % 3 === 2 ? ' life-depth-b' : ' life-depth-c';
                                const drift = w < 20 ? '4.4%' : i % 3 === 2 ? '-3.4%' : '2.1%';
                                return <Tag className={`life-print ${tone}${depthClass}`} key={label}
                                    style={{ '--x': x, '--y': y, '--w': w, '--h': h, '--drift': drift }}
                                    {...(photo ? { type: 'button', 'aria-haspopup': 'dialog', onFocus: focusPrint,
                                        onClick: () => open(photos.indexOf(photo)) } : {})}>
                                    <span className="life-paper">
                                        {photo ? <Print photo={photo} width={w} /> : <i aria-hidden="true">{number(i)}</i>}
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
            </div>
        </section>
    );
}
