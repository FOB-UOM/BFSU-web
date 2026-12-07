import React from 'react';

const VARIANTS = {
    h1: 'text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1]',
    h2: 'text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.15]',
    h3: 'text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight',
    h4: 'text-xl sm:text-2xl font-semibold leading-snug',
    h5: 'text-lg sm:text-xl font-medium',
    h6: 'text-base sm:text-lg font-medium',
    p: 'text-base md:text-lg leading-relaxed',
    lead: 'text-lg md:text-xl leading-relaxed font-light',
    small: 'text-sm leading-relaxed',
};

// Semantic text colours. Headings default to the page ink colour; body copy to the muted tone.
const TONES = {
    ink: 'text-bfsu-ink',
    muted: 'text-bfsu-muted',
    accent: 'text-bfsu-gold-text',
    inherit: '',
};

export const Typography = ({ variant = 'p', tone, className = '', children, ...props }) => {
    const isHeading = /^h[1-6]$/.test(variant);
    const Component = isHeading ? variant : 'p';
    const resolvedTone = tone ?? (isHeading ? 'ink' : 'muted');
    return (
        <Component className={`font-sans ${VARIANTS[variant] || VARIANTS.p} ${TONES[resolvedTone]} ${className}`} {...props}>
            {children}
        </Component>
    );
};

/** Small uppercase label that sits above a heading. */
export const Eyebrow = ({ children, className = '' }) => (
    <p className={`mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-bfsu-gold-text ${className}`}>{children}</p>
);
