import { ArrowUpRight, Play } from 'lucide-react';

export function recordingLinks(event) {
    const links = (event.youtubeIds || []).map(id => {
        const url = 'https://www.youtube.com/watch?v=' + id;
        const source = event.sources?.find(s => s.url === url);
        return { url, label: source?.label || event.title, platform: 'YouTube' };
    });
    if (event.aftermovie) links.unshift({ url: event.aftermovie, label: 'Watch aftermovie', platform: 'Google Drive' });
    return links;
}

export function Recordings({ events, showTitles = false }) {
    const groups = events.map(event => ({ event, links: recordingLinks(event) })).filter(group => group.links.length);
    if (!groups.length) return null;
    return <section className={showTitles ? 'recordings society-spread' : 'recordings mt-10'}>
        <h2 className={showTitles ? 'type-h2' : 'type-h3'}>Recordings</h2>
        <div>{groups.map(({ event, links }) => <div key={event.slug}>
            {showTitles && <h3 className="mb-3 text-2xl">{event.title}</h3>}
            {links.map(({ url, label, platform }) =>
                <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                    <Play size={15} aria-hidden fill="currentColor" />
                    <span>{label}</span><small>{platform}</small>
                    <ArrowUpRight size={16} aria-hidden />
                    <span className="sr-only"> (opens in a new tab)</span>
                </a>)}
        </div>)}</div>
    </section>;
}
