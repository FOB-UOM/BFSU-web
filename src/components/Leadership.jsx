import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { PhotoViewer } from './PhotoViewer';
import './leadership.css';

function Term({ record, eager = false }) {
    const { members, note, posters = [], source, sourceLabel } = record;
    const portraits = members.filter(person => person.portrait).map(person => ({
        portrait: true, src: person.portrait, alt: person.name, caption: person.name + ', ' + person.role + ' · ' + record.label,
    }));
    const images = [...portraits, ...posters];
    return (
        <PhotoViewer images={images} title={record.label}>
            {open => <>
                {note && <p className="mt-4 max-w-xl text-bfsu-muted">{note}</p>}
                <ul className={portraits.length ? 'office-list directory' : 'office-list register'}
                    style={{ '--columns': Math.max(4, Math.min(7, Math.ceil(members.length / 2))) }} aria-label={record.label}>
                    {members.map(member => {
                        const { name, role, portrait, focal, lang } = member;
                        const content = <>
                            {portrait && <span className="office-photo"><img src={portrait} alt=""
                                loading={eager ? 'eager' : 'lazy'} decoding="async" width="116" height="128"
                                style={{ objectPosition: focal || '50% 20%' }} /></span>}
                            <span><strong lang={lang}>{name}</strong><small>{role}</small></span>
                        </>;
                        return <li key={name}>
                            {portrait ? <button type="button" aria-haspopup="dialog"
                                onClick={() => open(portraits.findIndex(p => p.src === portrait))}>{content}</button> : content}
                        </li>;
                    })}
                </ul>
                <div className="flex flex-wrap items-center gap-6 text-sm text-bfsu-gold-text">
                    {posters.map((poster, i) => <button key={poster.src} type="button" aria-haspopup="dialog"
                        className="flex items-center gap-3" onClick={() => open(portraits.length + i)}>
                        <img loading="lazy" width="48" height="56" alt="" src={poster.thumb || poster.src} />
                        {poster.caption} <Maximize2 size={15} aria-hidden />
                    </button>)}
                    {source && <a className="link-underline" href={source} target="_blank" rel="noopener noreferrer">
                        {sourceLabel} <ArrowUpRight size={15} className="inline" aria-hidden />
                        <span className="sr-only"> (opens in a new tab)</span>
                    </a>}
                </div>
            </>}
        </PhotoViewer>
    );
}

export function Leadership({ records, review, switcher }) {
    const [latest, ...archive] = records;
    return (
        <section aria-label="Student leadership" id="leadership" className="leaders">
            <div className="term-heading">
                <h2 className="type-h2">Student <em>leadership</em></h2>
                <p className="text-bfsu-gold-text">{latest.label}</p>
                {switcher}
            </div>
            <div>
                <Term record={latest} eager />
                {review && <p className="mt-4 text-xs text-bfsu-muted">Private preview · Committee posters pending publication approval</p>}
                {archive.map(record => <details key={record.label} className="mt-9 border-t border-bfsu-line">
                    <summary className="cursor-pointer py-5 text-lg">{record.label}</summary>
                    <Term record={record} />
                </details>)}
            </div>
        </section>
    );
}
