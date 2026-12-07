import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getIcon } from '../utils/iconMap';
import { formatDate, langOf } from '../utils/format';

/** Editorial list row for a news item (used on Home and /news). */
export const NewsRow = ({ item, compact = false }) => {
    const Icon = getIcon(item.icon);
    const date = item.dateLabel || formatDate(item.publishedDate || item.isoDate);
    return (
        <article className="group relative flex gap-5 border-b border-bfsu-line py-7 transition-colors first:pt-0 last:border-b-0 sm:gap-7">
            <span
                aria-hidden="true"
                className="mt-1 hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-bfsu-line bg-bfsu-primary text-bfsu-gold transition-colors duration-300 group-hover:border-bfsu-line-strong sm:flex"
            >
                <Icon size={22} />
            </span>
            <div className="min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-wider">
                    <span className="rounded-full border border-bfsu-line-strong px-3 py-0.5 text-bfsu-gold-text">{item.category}</span>
                    {date && <span className="text-bfsu-muted">{date}</span>}
                    {item.society && <span className="text-bfsu-muted">· {item.society}</span>}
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
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-bfsu-gold-text" aria-hidden="true">
                    Read full notice
                    <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                </span>
            </div>
        </article>
    );
};
