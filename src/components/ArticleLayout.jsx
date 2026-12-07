import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Container } from './ui/Container';
import { Typography } from './ui/Typography';
import { RichContent } from './ui/RichContent';
import { langOf } from '../utils/format';

/** Shared layout for a single news article or event page. */
export const ArticleLayout = ({ backTo, backLabel, meta, title, cover, gallery = [], blocks, source }) => {
    const images = gallery.length > 0 ? gallery : cover ? [cover] : [];
    // Don't repeat the source link if the body already links to it
    const sourceInBody = source && blocks.some((b) => b.type === 'link' && b.url === source.url);

    return (
        <article className="pb-20 pt-32 sm:pb-28 sm:pt-40">
            <Container className="max-w-4xl">
                <Link
                    to={backTo}
                    className="group mb-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-bfsu-muted transition-colors hover:text-bfsu-gold-text"
                >
                    <ArrowLeft size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1" />
                    {backLabel}
                </Link>

                <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">{meta}</div>

                <Typography variant="h1" lang={langOf(title)} className="mb-10 !text-3xl sm:!text-4xl md:!text-5xl">
                    {title}
                </Typography>

                {images.length > 1 ? (
                    <div className="mb-12 grid gap-4 sm:grid-cols-3 sm:gap-5">
                        {images.map((src, i) => (
                            <div key={src} className="overflow-hidden rounded-2xl border border-bfsu-line bg-bfsu-subtle shadow-soft">
                                <img
                                    src={src}
                                    alt={`${title} — photo ${i + 1} of ${images.length}`}
                                    width="900"
                                    height="1024"
                                    loading={i === 0 ? 'eager' : 'lazy'}
                                    decoding="async"
                                    className="aspect-[4/5] w-full object-cover"
                                />
                            </div>
                        ))}
                    </div>
                ) : (
                    images.length === 1 && (
                        <div className="mb-12 overflow-hidden rounded-2xl border border-bfsu-line shadow-lift">
                            <img
                                src={images[0]}
                                alt={title}
                                width="1024"
                                height="683"
                                decoding="async"
                                className="aspect-[3/2] max-h-[600px] w-full object-cover"
                            />
                        </div>
                    )
                )}

                <RichContent blocks={blocks} />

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
