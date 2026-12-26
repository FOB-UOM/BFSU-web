import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { photos } from '../data/galleryData';

/** Native modal traps focus and restores it to the thumbnail on Escape. */
export function PhotoViewer({ images, title, children, details }) {
    const touch = useRef(null);
    const dialog = useRef(null);
    const [index, setIndex] = useState(null);
    const selected = index === null ? null : images[index];
    const src = selected?.src || selected;
    const current = selected?.src ? selected : photos[src];
    function move(delta) {
        setIndex(i => (i + delta + images.length) % images.length);
    }
    function open(i) {
        setIndex(i);
        dialog.current.showModal();
    }
    return (
        <>
            {children(open)}
            <dialog ref={dialog} aria-label="Image viewer" className="viewer scope-dark"
                onClose={() => setIndex(null)}
                onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}
                onKeyDown={e => {
                    if (e.key === 'ArrowRight') move(1);
                    if (e.key === 'ArrowLeft') move(-1);
                }}>
                <button type="button" aria-label="Close viewer" onClick={() => dialog.current.close()}><X /></button>
                {selected && <>
                    <img key={src} src={src} alt={current?.alt || title}
                        className={current?.portrait ? 'viewer-portrait' : undefined}
                        onTouchStart={e => { touch.current = e.touches.length === 1 ? e.touches[0] : null; }}
                        onTouchCancel={() => { touch.current = null; }}
                        onTouchEnd={e => {
                            const start = touch.current;
                            touch.current = null;
                            if (!start || images.length < 2) return;
                            const end = e.changedTouches[0];
                            const dx = end.clientX - start.clientX;
                            if (Math.abs(dx) > Math.max(48, Math.abs(end.clientY - start.clientY) * 1.5)) move(dx < 0 ? 1 : -1);
                        }} />
                    <div className="viewer-controls">
                        {images.length > 1 && <button type="button" aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft /></button>}
                        <p aria-live="polite">{index+1} / {images.length}, {current?.caption || current?.credit || title}</p>
                        {images.length > 1 && <button type="button" aria-label="Next image" onClick={() => move(1)}><ArrowRight /></button>}
                    </div>
                    {details?.(current)}
                    <a href={src} target="_blank" rel="noopener noreferrer">Open full image <ArrowUpRight size={16} /></a>
                </>}
            </dialog>
        </>
    );
}
