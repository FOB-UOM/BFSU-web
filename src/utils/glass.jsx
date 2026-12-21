import { useEffect, useState } from 'react';

// A rounded meniscus bends the photo toward the centre. R and G encode
// displacement along each axis. The flat middle has zero displacement.
let map;
function lensMap() {
    if (map) return map;
    const canvas = document.createElement('canvas');
    const w = canvas.width = 224, h = canvas.height = 56;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    const field = ctx.createImageData(w, h);
    for (let y=0; y<h; y++) {
        for (let x=0; x<w; x++) {
            const dx = x - Math.max(10, Math.min(w-10, x));
            const dy = y - Math.max(10, Math.min(h-10, y));
            const length = Math.hypot(dx,dy);
            const d = Math.max(0, Math.min(1, (10-length)/9));
            const bend = 122 * Math.sin(Math.PI*Math.sqrt(d)) / Math.max(length,1);
            const i = (y*w+x)*4;
            field.data[i] = 128 - bend*dx;
            field.data[i+1] = 128 - bend*dy;
            field.data[i+3] = 255;
        }
    }
    ctx.putImageData(field,0,0);
    map = canvas.toDataURL();
    return map;
}

export function Lens() {
    const [url, setUrl] = useState(null);
    useEffect(() => {
        if (!CSS.supports('backdrop-filter', 'url(#rim)') || navigator.connection?.saveData) return;
        try { setUrl(lensMap()); } catch { /* Canvas export may be restricted. */ }
    }, []);
    return url && <svg width="0" height="0" aria-hidden="true" className="absolute">
        <defs>
            <filter id="rim" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
                <feImage href={url} preserveAspectRatio="none" width="100%" height="100%" result="bend" />
                <feDisplacementMap in="SourceGraphic" in2="bend" scale="32" xChannelSelector="R" yChannelSelector="G" />
            </filter>
        </defs>
    </svg>;
}

function reflect(event) {
    const el = event.currentTarget;
    if (el.closest('[data-effects="paused"]') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = el.getBoundingClientRect();
    const x = event.clientX-box.left, y = event.clientY-box.top;
    el.style.setProperty('--shine', x+'px '+y+'px');
    el.style.setProperty('--pull-x', (x/box.width-.5)*4+'px');
    el.style.setProperty('--pull-y', (y/box.height-.5)*3+'px');
    if (event.type === 'pointerdown') {
        el.style.setProperty('--origin', x+'px '+y+'px');
        el.animate?.([{'--wave':'0px', opacity:.8}, {'--wave':box.width+'px', opacity:0}],
            {pseudoElement:'::after', duration:570, easing:'ease-out'});
    }
}
function release({ currentTarget }) {
    for (const prop of ['--shine','--pull-x','--pull-y']) currentTarget.style.removeProperty(prop);
}
export const glassEvents = {
    onPointerMove:reflect, onPointerDown:reflect, onPointerLeave:release, onPointerCancel:release,
};
