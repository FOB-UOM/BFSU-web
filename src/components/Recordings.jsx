import React, { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';

// Verified local 16:9 WebP thumbnails (zero third-party requests on load).
const LOCAL_MEDIA_THUMBS = new Set([
    'NnEjv0584XM',
    'xS_JkaRCdCg',
    '48QsKd2YLO4',
    'briwYirriLw',
    'kIlDO1MMKLw',
    '584omklpK1I',
    'TW1G_JI1FM0',
    'wqNpQmkn-oA',
    'eh83xhsaPrA',
    'aP6dIs57UE0',
]);

function thumbFor(event, youtubeId) {
    if (youtubeId && LOCAL_MEDIA_THUMBS.has(youtubeId)) return `/images/media/${youtubeId}.webp`;
    if (event.cover) return event.cover;
    const firstYt = (event.youtubeIds || []).find(id => LOCAL_MEDIA_THUMBS.has(id));
    return firstYt ? `/images/media/${firstYt}.webp` : null;
}

export function recordingLinks(event) {
    const links = (event.youtubeIds || []).map(id => {
        const url = 'https://www.youtube.com/watch?v=' + id;
        const source = event.sources?.find(s => s.url === url);
        return {
            url,
            label: source?.label || event.title,
            platform: 'YouTube',
            thumb: thumbFor(event, id),
            kind: 'recording',
        };
    });
    if (event.aftermovie) {
        links.unshift({
            url: event.aftermovie,
            label: 'Watch aftermovie',
            platform: 'Google Drive',
            thumb: thumbFor(event, null),
            kind: 'aftermovie',
        });
    }
    return links;
}

function MediaCard({ item, eventTitle }) {
    const [failed, setFailed] = useState(false);
    const showThumb = Boolean(item.thumb) && !failed;
    return (
        <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="media-card group"
        >
            <span className="media-frame">
                {showThumb ? (
                    <img
                        src={item.thumb}
                        alt=""
                        width="640"
                        height="360"
                        loading="lazy"
                        decoding="async"
                        onError={() => setFailed(true)}
                    />
                ) : (
                    <span className="media-fallback" aria-hidden="true">
                        <span>{eventTitle}</span>
                    </span>
                )}
                <span className="media-play" aria-hidden="true">
                    <Play size={18} fill="currentColor" strokeWidth={1.6} />
                </span>
            </span>
            <span className="media-meta">
                <span className="media-title">{item.label}</span>
                <span className="media-platform">
                    {item.platform}
                    <ArrowUpRight size={14} aria-hidden="true" />
                </span>
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
        </a>
    );
}

export function Recordings({ events, showTitles = false }) {
    const groups = events.map(event => ({ event, links: recordingLinks(event) })).filter(group => group.links.length);
    if (!groups.length) return null;
    return (
        <section className={showTitles ? 'recordings media-showcase society-spread' : 'recordings media-showcase mt-14'}>
            <h2 className={showTitles ? 'type-h2' : 'type-h3'}>Recordings</h2>
            <div className="media-groups">
                {groups.map(({ event, links }) => (
                    <div key={event.slug} className="media-group">
                        {showTitles && <h3 className="media-group-title">{event.title}</h3>}
                        <div className={`media-grid${links.length === 1 ? ' media-grid--single' : ''}`}>
                            {links.map(item => (
                                <MediaCard key={item.url} item={item} eventTitle={event.title} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
