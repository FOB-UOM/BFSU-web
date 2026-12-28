import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import { glassEvents } from '../utils/glass';
import { isExternal, langOf } from '../utils/format';
import { footerQuickLinks } from '../data/linksData';

const shortcuts = footerQuickLinks
    .filter(link => ['/events', '/support', '/societies', '/resources', '/contact'].includes(link.to))
    .map(link => ({ title: link.name, url: link.to }));

export function SiteSearch({ onOpen }) {
    const [open, setOpen] = useState(false);
    const trigger = useRef(null);

    useEffect(() => {
        function shortcut(event) {
            if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k' || event.altKey || event.shiftKey) return;
            if (document.querySelector('dialog[open], .welcome-overlay, [role="listbox"]')) return;
            event.preventDefault();
            trigger.current.click();
        }
        document.addEventListener('keydown', shortcut);
        return () => document.removeEventListener('keydown', shortcut);
    }, []);

    return <>
        <button ref={trigger} className="utility liquid" {...glassEvents} type="button"
            aria-label="Search site" title="Search site (Ctrl or ⌘ + K)" aria-haspopup="dialog"
            aria-keyshortcuts="Control+k Meta+k" onClick={() => { onOpen(); setOpen(true); }}>
            <Search size={20} aria-hidden="true" />
        </button>
        {open && createPortal(<SearchDialog dismiss={() => setOpen(false)} />, document.body)}
    </>;
}

function SearchDialog({ dismiss }) {
    const dialog = useRef(null);
    const input = useRef(null);
    const list = useRef(null);
    const [query, setQuery] = useState('');
    const [index, setIndex] = useState(null);
    const [failed, setFailed] = useState(false);

    useLayoutEffect(() => {
        const el = dialog.current;
        el.showModal();
        return () => el.close();
    }, []);

    useEffect(() => {
        import('../utils/siteSearch.js').then(setIndex).catch(() => setFailed(true));
    }, []);

    const searching = Boolean(query.trim());
    const results = searching ? index?.searchSite(query) ?? [] : shortcuts;
    const status = !searching ? 'Quick links' : failed ? 'Search could not load. Please refresh the page.'
        : !index ? 'Searching…' : !results.length ? 'No results. Try another name or keyword.'
        : results.length + (results.length === 1 ? ' result' : ' results');

    function navigate(event) {
        if (event.nativeEvent.isComposing) return;
        if (event.key === 'Enter' && event.target === input.current && searching) {
            event.preventDefault();
            list.current.querySelector('a')?.click();
        }
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
        const links = [input.current, ...list.current.querySelectorAll('a')];
        const current = links.indexOf(event.target);
        if (current < 0) return;
        event.preventDefault();
        const next = current + (event.key === 'ArrowDown' ? 1 : -1);
        links[(next + links.length) % links.length].focus();
    }

    return <dialog ref={dialog} aria-label="Search site" onKeyDown={navigate}
        onCancel={dismiss} onClick={e => { if (e.target === dialog.current) dismiss(); }}
        className="mx-auto mt-[8dvh] w-[calc(100%-1.5rem)] max-w-xl overflow-hidden rounded-2xl border border-bfsu-line bg-bfsu-solid p-0 text-bfsu-ink shadow-lift backdrop:bg-black/50">
        <div className="flex max-h-[80dvh] flex-col">
            <div className="flex shrink-0 items-center gap-3 border-b border-bfsu-line py-2 pl-5 pr-2 focus-within:border-bfsu-gold-text">
                <Search size={20} className="shrink-0 text-bfsu-gold-text" aria-hidden="true" />
                <input ref={input} role="searchbox" enterKeyHint="search" aria-label="Search BFSU" placeholder="Search BFSU" autoComplete="off"
                    className="h-11 min-w-0 flex-1 bg-transparent text-lg placeholder:text-bfsu-muted focus:outline-none"
                    value={query} onChange={e => { setQuery(e.target.value); list.current.scrollTop = 0; }} />
                {query && <button type="button" className="h-11 text-sm font-semibold text-bfsu-gold-text hover:underline"
                    onClick={() => { setQuery(''); input.current.focus(); }}>Clear</button>}
                <button type="button" aria-label="Close search" onClick={dismiss}
                    className="grid h-11 w-11 place-items-center rounded-full hover:bg-bfsu-subtle">
                    <X size={20} aria-hidden="true" />
                </button>
            </div>
            <p role="status" className="px-5 py-3 text-sm text-bfsu-muted">{status}</p>
            <ul ref={list} className="overflow-y-auto overscroll-contain px-3 pb-3">
                {results.map(({ title, url, type }) => {
                    const external = isExternal(url);
                    const Arrow = external ? ArrowUpRight : ArrowRight;
                    const Destination = external ? 'a' : Link;
                    const props = external ? { href: url, target: '_blank', rel: 'noopener noreferrer' } : { to: url };
                    return <li key={url} className="border-t border-bfsu-line">
                        <Destination {...props} onClick={dismiss}
                            className="flex items-center justify-between gap-4 rounded-lg px-2 py-3 outline-offset-[-2px] hover:bg-bfsu-subtle focus-visible:bg-bfsu-subtle">
                            <span>
                                {type && <span className="block text-xs text-bfsu-gold-text">{type}</span>}
                                <span lang={langOf(title)} className="font-semibold">{title}</span>
                                {external && <span className="sr-only"> (opens in a new tab)</span>}
                            </span>
                            <Arrow size={18} className="shrink-0 text-bfsu-gold-text" aria-hidden="true" />
                        </Destination>
                    </li>;
                })}
            </ul>
        </div>
    </dialog>;
}
