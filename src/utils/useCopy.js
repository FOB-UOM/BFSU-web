import { useCallback, useEffect, useRef, useState } from 'react';

/** Copies text to the clipboard (with a fallback for older browsers / non-secure contexts). */
export const useCopy = (resetMs = 2200) => {
    const [state, setState] = useState('idle'); // idle | copied | failed
    const timer = useRef(null);
    useEffect(() => () => clearTimeout(timer.current), []);

    const copy = useCallback(async (text) => {
        let ok = false;
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(text);
                ok = true;
            }
        } catch { /* fall through to the legacy path */ }
        if (!ok) {
            try {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.setAttribute('readonly', '');
                ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
                document.body.appendChild(ta);
                ta.select();
                ok = document.execCommand('copy');
                document.body.removeChild(ta);
            } catch { ok = false; }
        }
        setState(ok ? 'copied' : 'failed');
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setState('idle'), resetMs);
        return ok;
    }, [resetMs]);

    return { state, copy };
};
