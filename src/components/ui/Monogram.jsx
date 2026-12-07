import React from 'react';
import { initials } from '../../utils/format';

/** Member portrait, or a refined initials monogram until a photo is supplied. */
export const Monogram = ({ name, photo, size = 'lg', className = '' }) => {
    const dim = size === 'lg' ? 'h-20 w-20 text-2xl' : 'h-12 w-12 text-base';
    if (photo) {
        return (
            <img
                src={photo}
                alt={name}
                width="160"
                height="160"
                loading="lazy"
                decoding="async"
                className={`${dim} shrink-0 rounded-full border border-bfsu-line object-cover ${className}`}
            />
        );
    }
    return (
        <span
            aria-hidden="true"
            className={`${dim} flex shrink-0 items-center justify-center rounded-full border border-bfsu-line-strong bg-bfsu-primary font-semibold tracking-wide text-bfsu-gold ${className}`}
        >
            {initials(name)}
        </span>
    );
};
