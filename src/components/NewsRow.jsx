import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { formatDate, langOf } from '../utils/format';

/** Editorial list row for a news item (used on Home and /news). */
export const NewsRow = ({ item, compact = false }) => {
    const date = item.dateLabel || formatDate(item.publishedDate || item.isoDate);
    return (
        <article className={`story-row group relative ${compact ? 'compact' : ''}`}>
            <div className="min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold">
                    <span className=" text-bfsu-gold-text">{item.category}</span>
                    {date && <span className="text-bfsu-muted">{date}</span>}
                    {item.society && <span className="text-bfsu-muted">{item.society}</span>}
                </div>
                <h3 lang={langOf(item.title)} className={`font-semibold leading-snug text-bfsu-ink ${compact ? 'text-lg' : 'text-xl sm:text-2xl'}`}>
                    <Link
                        to={`/news/${item.slug}`}
                        className="after:absolute after:inset-0 after:content-[''] focus-visible:after:rounded-lg"
                    >
                        {item.title}
                    </Link>
                </h3>
                <p lang={langOf(item.summary)} className="mt-2 line-clamp-2 max-w-2xl text-sm leading-relaxed text-bfsu-muted sm:text-base">
                    {item.summary}
                </p>
            </div>
            <ArrowRight aria-hidden="true" className="story-arrow" strokeWidth={1.35} />
        </article>
    );
};
