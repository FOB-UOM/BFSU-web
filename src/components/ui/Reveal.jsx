import React, { useEffect, useRef, useState } from 'react';

/**
 * Scroll-reveal wrapper: fades + rises 14px once, the first time it enters the viewport.
 *   delay : ms, use 60–80 per sibling for a gentle stagger
 *   as    : element type (default div)
 * Honours prefers-reduced-motion (renders visible immediately) and falls back to
 * visible when IntersectionObserver is unavailable. Never re-hides after revealing.
 */
const prefersReduced = () =>
    typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const Reveal = ({ as: Tag = 'div', delay = 0, className = '', children, ...props }) => {
    const ref = useRef(null);
    const [visible, setVisible] = useState(() => prefersReduced() || typeof IntersectionObserver === 'undefined');

    useEffect(() => {
        if (visible) return undefined;
        const el = ref.current;
        if (!el) return undefined;
        const io = new IntersectionObserver(
            (entries) => {
                if (entries.some((e) => e.isIntersecting)) {
                    setVisible(true);
                    io.disconnect();
                }
            },
            { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
        );
        io.observe(el);
        return () => io.disconnect();
    }, [visible]);

    return (
        <Tag
            ref={ref}
            className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
            style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
            {...props}
        >
            {children}
        </Tag>
    );
};
