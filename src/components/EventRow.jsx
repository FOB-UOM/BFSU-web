import React from 'react';
import { ArchiveImage } from './ArchiveImage';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { getIcon } from '../utils/iconMap';
import { dateParts, formatDateRange, langOf } from '../utils/format';

/** Date-led list row for an event (used on Home and /events). Undated events fall back to an icon tile. */
export const EventRow = ({ event, deferCover = false }) => {
    const Icon = getIcon(event.icon);
    const parts = dateParts(event.isoDate);
    const dateText = event.dateLabel || formatDateRange(event.isoDate, event.isoEndDate);
    const upcoming = event.status === 'upcoming';

    return (
        <article className="event-row group relative grid grid-cols-[4.5rem_1fr] gap-x-5 border-b border-bfsu-line py-7 first:pt-0 last:border-b-0 sm:grid-cols-[6rem_1fr] sm:gap-x-8 md:grid-cols-[6rem_1fr_11rem]">
            {/* date block */}
            <div className="event-date">
                {parts ? (
                    <>
                        <span className="text-2xl font-bold leading-none text-bfsu-ink sm:text-3xl">{parts.day}</span>
                        <span className="mt-1 text-xs font-semibold text-bfsu-gold-text">{parts.month}</span>
                        <span className="text-xs text-bfsu-muted">{parts.year}</span>
                    </>
                ) : (
                    <Icon size={26} aria-hidden="true" className="my-3 text-bfsu-gold-text" />
                )}
            </div>

            <div className="min-w-0">
                <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold">
                    <span
                        className={`event-status ${
                            upcoming ? 'bg-bfsu-btn text-bfsu-btn-fg' : 'border border-bfsu-line-strong text-bfsu-gold-text'
                        }`}
                    >
                        {upcoming ? 'Upcoming' : event.status === 'archive' ? 'Archive' : 'Completed'}
                    </span>
                    {dateText && <span className="text-bfsu-muted">{dateText}</span>}
                    {event.society && <span className="text-bfsu-muted">{event.society}</span>}
                </div>
                <h3 lang={langOf(event.title)} className="text-xl font-semibold leading-snug text-bfsu-ink sm:text-2xl">
                    <Link to={`/events/${event.slug}`} className="after:absolute after:inset-0 after:content-['']">
                        {event.title}
                    </Link>
                </h3>
                {event.location && (
                    <p className="mt-2 flex items-center gap-2 text-sm text-bfsu-muted">
                        <MapPin size={15} aria-hidden="true" className="shrink-0 text-bfsu-gold-text" />
                        {event.location}
                    </p>
                )}
                <p lang={langOf(event.summary)} className="mt-3 line-clamp-2 max-w-2xl text-sm leading-relaxed text-bfsu-muted sm:text-base">
                    {event.summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-bfsu-gold-text" aria-hidden="true">
                    View event
                    <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                </span>
            </div>

            {event.cover && (
                <div className="col-span-2 mt-5 overflow-hidden md:col-span-1 md:mt-0 md:self-start">
                    <ArchiveImage src={event.cover} defer={deferCover} alt="" sizes="(min-width: 768px) 176px, 100vw" />
                </div>
            )}
        </article>
    );
};
