import { photos } from '../data/galleryData';

export const ArchiveImage = ({ src, alt, sizes = '100vw', className = 'h-auto w-full' }) => {
    const photo = photos[src];
    return (
        <img src={src} alt={alt ?? photo?.alt}
            srcSet={photo ? `${photo.thumb} 480w, ${src} ${photo.width}w` : undefined}
            sizes={photo ? sizes : undefined} width={photo?.width} height={photo?.height}
            loading="lazy" decoding="async" className={className} />
    );
};
