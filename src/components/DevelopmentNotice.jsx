import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Button } from './ui/Button';

const key = 'bfsu-notice-seen';
export function DevelopmentNotice() {
    const dialog = useRef(null);
    const [visible, setVisible] = useState(() => {
        try { return sessionStorage.getItem(key) !== '1'; } catch { return true; }
    });
    const [closing, setClosing] = useState(false);

    useEffect(() => {
        if (!visible) return;
        const el = dialog.current;
        el.showModal();
        el.querySelector('.continue').focus({ preventScroll: true });
        try { sessionStorage.setItem(key, '1'); } catch { /* In-memory state still covers navigation. */ }
        return () => el.close();
    }, [visible]);

    useEffect(() => {
        if (!closing) return;
        const timer = setTimeout(() => {
            dialog.current.close();
            document.getElementById('main')?.focus({ preventScroll: true });
            setVisible(false);
        }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 200);
        return () => clearTimeout(timer);
    }, [closing]);

    const dismiss = () => setClosing(true);
    if (!visible) return null;
    return <dialog className="development" ref={dialog} data-closing={closing}
        aria-labelledby="development-title" aria-describedby="development-copy"
        onCancel={event => { event.preventDefault(); dismiss(); }}>
        <button type="button" className="development-close" aria-label="Close notice" onClick={dismiss}><X size={20} /></button>
        <img width="1254" height="1254" src="/images/contribute.webp"
            srcSet="/images/contribute-small.webp 720w, /images/contribute.webp 1254w"
            sizes="(max-width: 720px) min(80vw, 38dvh), min(46vw, 480px)"
            alt="What should we add? Send us photos, ideas or corrections. bfsu-uom.lk" />
        <div className="development-copy">
            <h2 id="development-title">Website under <em>development</em></h2>
            <p id="development-copy">We're still working on the BFSU website! Share your photos, ideas, suggestions or corrections. We're also collecting batch photos for our homepage gallery.</p>
            <Button href={siteConfig.contributionForm} arrow>Contribute</Button>
            <Button variant="ghost" className="continue" onClick={dismiss}>Continue to website</Button>
        </div>
    </dialog>;
}
