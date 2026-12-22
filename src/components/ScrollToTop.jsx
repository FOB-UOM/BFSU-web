import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

export const ScrollToTop = () => {
    const { pathname, hash, key } = useLocation();
    const action = useNavigationType();
    const positions = useRef(new Map());
    const previous = useRef(null);

    useLayoutEffect(() => {
        const original = history.scrollRestoration;
        history.scrollRestoration = 'manual';
        return () => { history.scrollRestoration = original; };
    }, []);

    useLayoutEffect(() => {
        const saved = positions.current;
        const changed = previous.current !== pathname;
        previous.current = pathname;
        if (action === 'POP' && saved.has(key)) {
            window.scrollTo({ top:saved.get(key), behavior:'instant' });
        } else if (hash) {
            let id = hash.slice(1);
            try { id = decodeURIComponent(id); } catch { /* Literal fragment */ }
            document.getElementById(id)?.scrollIntoView();
        } else if (changed && action !== 'POP') {
            window.scrollTo({ top:0, behavior:'instant' });
        }
        // A lazy route may finish after the visitor has opened a new menu.
        // Moving focus out of that disclosure would dismiss it mid-selection.
        if (changed && action !== 'POP' && !document.querySelector('.masthead [aria-expanded="true"]')) {
            document.getElementById('main')?.focus({ preventScroll:true });
        }
        const remember = () => saved.set(key, window.scrollY);
        if (saved.size > 100) saved.delete(saved.keys().next().value);
        remember();
        window.addEventListener('scroll', remember, { passive:true });
        return () => window.removeEventListener('scroll', remember);
    }, [pathname, hash, key, action]);

    return null;
};
