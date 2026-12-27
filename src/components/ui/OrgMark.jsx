import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { acronym } from '../../utils/format';

const SOCIETY_MARKS = {
    SOBA: { dark: '/images/logos/soba-float-dark.webp', light: '/images/logos/soba.webp', framedLight: true },
    FSS: { dark: '/images/logos/fss-float-dark.webp', light: '/images/logos/fss-float-light.webp' },
    BPMSS: { dark: '/images/logos/bpmss-float-dark.webp', light: '/images/logos/bpmss.webp' },
};

/** Official logo when we have one, otherwise a neutral lettered mark (never a made-up logo). */
export const OrgMark = ({ name, short, logo, size = 'md', className = '' }) => {
    const { theme } = useTheme();
    const isLight = theme === 'light';
    const societyMark = short ? SOCIETY_MARKS[short] : null;
    if (logo && societyMark) {
        const src = isLight ? societyMark.light : societyMark.dark;
        const sobaLight = isLight && societyMark.framedLight;
        const dim = sobaLight
            ? (size === 'lg' ? 'h-16 w-16 sm:h-20 sm:w-20 rounded-lg overflow-hidden bg-[#060834]' : 'h-12 w-12 rounded-md overflow-hidden bg-[#060834]')
            : (size === 'lg' ? 'h-12 sm:h-14 w-auto max-w-[13rem]' : 'h-9 sm:h-10 w-auto max-w-[10.5rem]');
        return (
            <span className={`org-mark org-mark--bare inline-flex ${dim} shrink-0 items-center justify-start ${className}`}>
                <img src={src} alt="" loading="eager" decoding="async" className={sobaLight ? 'h-full w-full object-cover' : 'max-h-full w-auto max-w-full object-contain'} />
            </span>
        );
    }
    const wide = short === 'BPMSS' || short === 'FSS';
    const transparentCrest = logo === '/images/logo.png';
    const dim = wide
        ? (size === 'lg' ? 'h-20 w-56' : 'h-14 w-24 sm:w-32')
        : (size === 'lg' ? 'h-20 w-20 sm:h-24 sm:w-24' : 'h-14 w-14');
    if (logo) {
        const plate = transparentCrest
            ? 'org-mark--crest border border-bfsu-line bg-bfsu-subtle/70'
            : 'org-mark--plate border border-bfsu-line bg-[#f7f4ec]';
        return (
            <span className={`org-mark flex ${dim} shrink-0 items-center justify-center rounded-md p-2 ${plate} ${className}`}>
                <img src={logo} alt="" loading="eager" decoding="async" className="max-h-full max-w-full object-contain" />
            </span>
        );
    }
    return (
        <span aria-hidden="true" className={`org-mark flex ${dim} shrink-0 items-center justify-center rounded-2xl border border-bfsu-line-strong bg-bfsu-primary text-sm font-semibold text-bfsu-gold ${className}`}>
            {short || acronym(name)}
        </span>
    );
};
