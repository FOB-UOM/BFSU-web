import React, { useEffect, useRef } from 'react';

// Public site key (safe to expose). If it is not set, no widget is rendered and the form
// relies on the honeypot + timing + rate-limit checks only.
const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;
export const turnstileEnabled = Boolean(SITE_KEY);

let scriptPromise;
const loadScript = () => {
    if (window.turnstile) return Promise.resolve();
    if (!scriptPromise) {
        scriptPromise = new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
            s.async = true;
            s.defer = true;
            s.onload = resolve;
            s.onerror = () => {
                scriptPromise = undefined;
                reject(new Error('Turnstile failed to load'));
            };
            document.head.appendChild(s);
        });
    }
    return scriptPromise;
};

/** Cloudflare Turnstile widget. Calls onToken(token) when solved, onToken('') when expired/failed. */
export const Turnstile = ({ onToken, resetSignal = 0 }) => {
    const box = useRef(null);
    const widget = useRef(null);

    useEffect(() => {
        if (!SITE_KEY) return undefined;
        let cancelled = false;
        loadScript()
            .then(() => {
                if (cancelled || !box.current || !window.turnstile) return;
                widget.current = window.turnstile.render(box.current, {
                    sitekey: SITE_KEY,
                    theme: 'auto',
                    callback: (token) => onToken(token),
                    'expired-callback': () => onToken(''),
                    'error-callback': () => onToken(''),
                });
            })
            .catch(() => onToken(''));
        return () => {
            cancelled = true;
            if (widget.current != null && window.turnstile) window.turnstile.remove(widget.current);
            widget.current = null;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // After a successful/failed submit the token is spent: ask for a fresh one
    useEffect(() => {
        if (resetSignal && widget.current != null && window.turnstile) {
            onToken('');
            window.turnstile.reset(widget.current);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [resetSignal]);

    if (!SITE_KEY) return null;
    return <div ref={box} className="min-h-[65px]" />;
};
