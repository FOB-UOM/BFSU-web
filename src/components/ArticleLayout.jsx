import { Snow } from './Snow';
import { PhotoViewer } from './PhotoViewer';
import React from 'react';
import { ArchiveImage } from './ArchiveImage';
import { photos } from '../data/galleryData';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Container } from './ui/Container';
import { Typography } from './ui/Typography';
import { RichContent } from './ui/RichContent';
import { langOf } from '../utils/format';
import { YouTubeEmbed } from './ui/YouTubeEmbed';

/** Shared layout for a single news article or event page. */
export const ArticleLayout = ({ backTo, backLabel, meta, title, cover, coverCredit, gallery = [], blocks, source, sources = [], youtubeIds = [], published, children }) => {
    const images = gallery.length > 0 ? gallery : cover ? [cover] : [];
    // Don't repeat the source link if the body already links to it
    const sourceInBody = source && blocks.some((b) => b.type === 'link' && b.url === source.url);

    return (
        <article className="story">
            <Snow />
            <Container className="article-body">
                <Link
                    to={backTo}
                    className="group mb-8 inline-flex items-center gap-2 text-sm font-semibold text-bfsu-muted transition-colors hover:text-bfsu-gold-text"
                >
                    <ArrowLeft size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1" />
                    {backLabel}
                </Link>

                <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">{meta}</div>

                <Typography variant="h1" lang={langOf(title)} className="mb-10">
                    {title}
                </Typography>

                {images.length > 0 && (
                    <PhotoViewer images={images} title={title}>
                        {open => <div className={images.length > 1 ? 'mb-10 grid gap-5 sm:grid-cols-3' : 'mb-10'}>
                            {images.map((src,i) => (
                                <button type="button" className="zoom" key={src} onClick={() => open(i)}>
                                    <ArchiveImage src={src} alt={photos[src]?.alt || title}
                                        sizes={images.length > 1 ? '(min-width: 640px) 310px, 100vw' : '(min-width: 900px) 900px, 100vw'} />
                                </button>
                            ))}
                        </div>}
                    </PhotoViewer>
                )}

                <RichContent className="prose" blocks={blocks} />
                {children}

                {coverCredit && images.length > 0 && (
                    <p className="mt-4 text-xs text-bfsu-muted">Image: {coverCredit}</p>
                )}

                {youtubeIds.length > 0 && (
                    <section aria-label="Videos" className="mt-12 grid gap-6">
                        {youtubeIds.map((id, i) => (
                            <YouTubeEmbed key={id} id={id} title={`${title}${youtubeIds.length > 1 ? `, video ${i + 1}` : ''}`} poster={i === 0 && cover && cover.endsWith('.jpg') && cover.includes('thumb') ? cover : undefined} />
                        ))}
                    </section>
                )}

                {sources.length > 0 && (
                    <div className="mt-10 border-t border-bfsu-line pt-6 text-sm text-bfsu-muted">
                        <p className="mb-3 text-xs font-semibold text-bfsu-gold-text">Sources</p>
                        <ul className="space-y-2">
                            {sources.map((src) => (
                                <li key={src.url}>
                                    <a href={src.url} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1.5 font-semibold text-bfsu-ink hover:text-bfsu-gold-text">
                                        {src.label.replaceAll(' · ', ', ')}
                                        <ExternalLink size={14} aria-hidden="true" />
                                        <span className="sr-only"> (opens in a new tab)</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {published && <p className="mt-6 text-xs text-bfsu-muted">Published {published}</p>}

                {source && !sourceInBody && (
                    <p className="mt-10 border-t border-bfsu-line pt-6 text-sm text-bfsu-muted">
                        Originally published on{' '}
                        <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-underline inline-flex items-center gap-1.5 font-semibold capitalize text-bfsu-gold-text hover:text-bfsu-ink"
                        >
                            {source.platform}
                            <ExternalLink size={14} aria-hidden="true" />
                            <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                        .
                    </p>
                )}
            </Container>
        </article>
    );
};
