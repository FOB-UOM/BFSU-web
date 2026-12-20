import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * On every route change: scroll to top (or to the #hash target) and move keyboard focus to
 * <main id="main"> so screen-reader / keyboard users land at the start of the new page.
 * Nothing happens on the very first load (the browser handles that).
 */
export const ScrollToTop = () => {
    const { pathname, hash } = useLocation();
    const first = useRef(true);

    useEffect(() => {
        const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const behavior = reduce ? 'auto' : 'smooth';

        if (hash) {
            // wait one frame so the target page has rendered
            const t = setTimeout(() => {
                document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior });
            }, 60);
            return () => clearTimeout(t);
        }

        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        if (first.current) {
            first.current = false;
            return undefined;
        }
        document.getElementById('main')?.focus({ preventScroll: true });
        return undefined;
    }, [pathname, hash]);

    return null;
};
