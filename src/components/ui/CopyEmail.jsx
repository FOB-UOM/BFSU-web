import React from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { useCopy } from '../../utils/useCopy';

/** mailto link + one-tap copy button, with an announced "Copied" state. */
export const CopyEmail = ({ email, size = 'lg' }) => {
    const { state, copy } = useCopy();
    return (
        <div className="flex flex-wrap items-center gap-3">
            <a
                href={`mailto:${email}`}
                className={`link-underline inline-flex items-center gap-3 font-semibold text-bfsu-ink hover:text-bfsu-gold-text ${size === 'lg' ? 'text-xl sm:text-3xl' : 'text-base'}`}
            >
                <Mail aria-hidden="true" size={size === 'lg' ? 26 : 18} className="shrink-0 text-bfsu-gold-text" />
                <span className="break-all">{email}</span>
            </a>
            <button
                type="button"
                onClick={() => copy(email)}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-bfsu-line-strong px-4 text-xs font-semibold uppercase tracking-wider text-bfsu-ink transition-colors hover:bg-bfsu-btn hover:text-bfsu-btn-fg"
            >
                {state === 'copied' ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                {state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed' : 'Copy email'}
            </button>
            <span role="status" aria-live="polite" className="sr-only">
                {state === 'copied' ? `${email} copied to clipboard` : state === 'failed' ? 'Could not copy. Please select the address and copy it manually.' : ''}
            </span>
        </div>
    );
};
