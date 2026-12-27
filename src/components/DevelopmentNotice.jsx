import { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Button } from './ui/Button';

const key = 'bfsu-notice-seen';

export function DevelopmentNotice() {
    const dialogRef = useRef(null);
    const closingRef = useRef(false);
    const [visible, setVisible] = useState(() => {
        try { return sessionStorage.getItem(key) !== '1'; } catch { return true; }
    });
    const [closing, setClosing] = useState(false);

    useEffect(() => {
        if (!visible) return undefined;
        const el = dialogRef.current;
        if (!el) return undefined;
        if (!el.open) {
            el.showModal();
        }
        document.documentElement.dataset.noticeOpen = '1';
        el.querySelector('.continue')?.focus({ preventScroll: true });
        try { sessionStorage.setItem(key, '1'); } catch { /* In-memory state still covers navigation. */ }
        return () => {
            delete document.documentElement.dataset.noticeOpen;
            if (el.open) el.close();
        };
    }, [visible]);

    const finalizeClose = useCallback(() => {
        delete document.documentElement.dataset.noticeOpen;
        const el = dialogRef.current;
        if (el?.open) el.close();
        document.getElementById('main')?.focus({ preventScroll: true });
        setVisible(false);
    }, []);

    const dismiss = useCallback(() => {
        if (closingRef.current) return;
        closingRef.current = true;
        delete document.documentElement.dataset.noticeOpen;
        const reduced = typeof window !== 'undefined' &&
            typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) {
            finalizeClose();
            return;
        }
        setClosing(true);
    }, [finalizeClose]);

    useEffect(() => {
        if (!closing) return undefined;
        const timer = setTimeout(finalizeClose, 220);
        return () => clearTimeout(timer);
    }, [closing, finalizeClose]);

    if (!visible) return null;

    return (
        <dialog
            className="development"
            ref={dialogRef}
            data-closing={closing ? 'true' : 'false'}
            aria-labelledby="development-title"
            aria-describedby="development-copy"
            onClick={(event) => {
                if (event.target === dialogRef.current) dismiss();
            }}
            onCancel={(event) => {
                event.preventDefault();
                dismiss();
            }}
        >
            <div className="development-shell">
                <button
                    type="button"
                    className="development-close"
                    aria-label="Close notice"
                    onClick={dismiss}
                >
                    <X size={18} aria-hidden="true" />
                </button>

                <div className="development-media">
                    <img
                        width="1254"
                        height="1254"
                        src="/images/contribute.webp"
                        srcSet="/images/contribute-small.webp 720w, /images/contribute.webp 1254w"
                        sizes="(max-width: 720px) min(82vw, 34dvh), min(42vw, 440px)"
                        alt="What should we add? Send us photos, ideas or corrections. bfsu-uom.lk"
                    />
                </div>

                <div className="development-copy">
                    <div className="development-body">
                        <h2 id="development-title">
                            Website under <em>development</em>
                        </h2>
                        <p id="development-copy">
                            We’re still working on the BFSU website! Share your photos, ideas, suggestions or corrections. We’re also collecting batch photos for our homepage gallery.
                        </p>
                    </div>

                    <div className="development-footer">
                        <Button href={siteConfig.contributionForm} arrow className="development-cta">
                            Contribute
                        </Button>
                        <button
                            type="button"
                            className="continue development-continue"
                            onClick={dismiss}
                        >
                            Continue to website
                        </button>
                    </div>
                </div>
            </div>
        </dialog>
    );
}
