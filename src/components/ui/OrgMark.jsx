import React from 'react';
import { acronym } from '../../utils/format';

/** Official logo when we have one, otherwise a neutral lettered mark (never a made-up logo). */
export const OrgMark = ({ name, short, logo, size = 'md', className = '' }) => {
    const wide = short === 'BPMSS' || short === 'FSS';
    const dim = wide
        ? (size === 'lg' ? 'h-20 w-56' : 'h-14 w-24 sm:w-32')
        : (size === 'lg' ? 'h-20 w-20 sm:h-24 sm:w-24' : 'h-14 w-14');
    if (logo) {
        return (
            <span className={`org-mark flex ${dim} shrink-0 items-center justify-center rounded-md border border-bfsu-line bg-white p-2 ${className}`}>
                <img src={logo} alt="" loading="lazy" decoding="async" className="max-h-full max-w-full object-contain" />
            </span>
        );
    }
    return (
        <span aria-hidden="true" className={`org-mark flex ${dim} shrink-0 items-center justify-center rounded-2xl border border-bfsu-line-strong bg-bfsu-primary text-sm font-semibold text-bfsu-gold ${className}`}>
            {short || acronym(name)}
        </span>
    );
};
