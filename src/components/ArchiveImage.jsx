import { useEffect, useRef, useState } from 'react';
import { photos } from '../data/galleryData';

export const ArchiveImage = ({ src, alt, sizes = '100vw', className = 'h-auto w-full', defer = false }) => {
    const photo = photos[src];
    const slot = useRef(null);
    const [near, setNear] = useState(false);
    // Native lazy loading can start several screens early on slower connections.
    // Keep the exact image footprint while the hero is still in view.
    useEffect(() => {
        if (!slot.current) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                observer.disconnect();
                setNear(true);
            }
        }, { rootMargin: '1100px 0px' });
        observer.observe(slot.current);
        return () => observer.disconnect();
    }, [defer, near, photo]);
    if (defer && photo && !near && typeof IntersectionObserver !== 'undefined') {
        return <span ref={slot} aria-hidden="true" className="block" style={{ aspectRatio: photo.width / photo.height }} />;
    }
    return (
        <img src={src} alt={alt ?? photo?.alt}
            srcSet={photo ? `${photo.thumb} 480w, ${src} ${photo.width}w` : undefined}
            sizes={photo ? sizes : undefined} width={photo?.width} height={photo?.height}
            loading="lazy" decoding="async" className={className} />
    );
};
