import React from 'react';
import { ExternalLink } from 'lucide-react';
import { langOf, safeUrl, isExternal } from '../../utils/format';

/**
 * Renders structured content blocks. No raw HTML is ever injected (no dangerouslySetInnerHTML),
 * so content can never execute script. Supported blocks:
 *   { type: 'paragraph', text, bold?, italic? }   — "\n" becomes a line break (poems, sign-offs)
 *   { type: 'heading',   text }
 *   { type: 'list',      items: ['…', '…'] }
 *   { type: 'link',      label, url }              — https:, mailto: or /internal-path only
 *   { type: 'divider' }
 * The language (Sinhala / Tamil / English) of each block is detected so the right font and
 * line-height are used.
 */
export const RichContent = ({ blocks = [], className = '' }) => (
    <div className={`space-y-5 text-base leading-relaxed text-bfsu-muted sm:text-lg ${className}`}>
        {blocks.map((block, i) => {
            switch (block.type) {
                case 'heading':
                    return (
                        <h2 key={i} lang={langOf(block.text)} className="pt-2 text-xl font-semibold text-bfsu-ink sm:text-2xl">
                            {block.text}
                        </h2>
                    );
                case 'divider':
                    return <hr key={i} className="my-10 border-bfsu-line" />;
                case 'list':
                    return (
                        <ul key={i} className="list-disc space-y-2 pl-6 marker:text-bfsu-gold-text">
                            {(block.items || []).map((item, j) => (
                                <li key={j} lang={langOf(item)}>{item}</li>
                            ))}
                        </ul>
                    );
                case 'link': {
                    const url = safeUrl(block.url);
                    if (!url) return null;
                    const external = isExternal(url);
                    return (
                        <p key={i}>
                            <a
                                href={url}
                                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                className="link-underline inline-flex items-center gap-2 break-all font-semibold text-bfsu-gold-text hover:text-bfsu-ink"
                            >
                                <ExternalLink size={16} aria-hidden="true" className="shrink-0" />
                                {block.label || block.url}
                                {external && <span className="sr-only"> (opens in a new tab)</span>}
                            </a>
                        </p>
                    );
                }
                case 'paragraph':
                default:
                    return (
                        <p
                            key={i}
                            lang={langOf(block.text)}
                            className={`whitespace-pre-line ${block.bold ? 'font-semibold text-bfsu-ink' : ''} ${block.italic ? 'italic' : ''}`}
                        >
                            {block.text}
                        </p>
                    );
            }
        })}
    </div>
);
