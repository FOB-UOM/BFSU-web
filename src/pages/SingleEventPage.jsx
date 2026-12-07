import React from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, MapPin } from 'lucide-react';
import { ArticleLayout } from '../components/ArticleLayout';
import { NotFoundPage } from './NotFoundPage';
import { getEventBySlug } from '../utils/content';
import { formatDateRange } from '../utils/format';
import { usePageMeta } from '../utils/usePageMeta';

export const SingleEventPage = () => {
    const { slug } = useParams();
    const event = getEventBySlug(slug);
    usePageMeta({ title: event?.title || 'Event not found', description: event?.summary });

    if (!event) return <NotFoundPage what="event" backTo="/events" backLabel="Return to Events" />;

    const date = formatDateRange(event.isoDate, event.isoEndDate);
    const upcoming = event.status === 'upcoming';
    return (
        <ArticleLayout
            backTo="/events"
            backLabel="Back to Events"
            title={event.title}
            cover={event.cover}
            gallery={event.gallery}
            blocks={event.blocks}
            source={event.source}
            meta={
                <>
                    <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                            upcoming ? 'bg-bfsu-btn text-bfsu-btn-fg' : 'border border-bfsu-line-strong text-bfsu-gold-text'
                        }`}
                    >
                        {upcoming ? 'Upcoming' : 'Completed'}
                    </span>
                    {date && (
                        <span className="flex items-center gap-2 text-sm font-medium text-bfsu-muted">
                            <Calendar size={14} aria-hidden="true" className="text-bfsu-gold-text" />
                            {date}
                        </span>
                    )}
                    {event.location && (
                        <span className="flex items-center gap-2 text-sm font-medium text-bfsu-muted">
                            <MapPin size={14} aria-hidden="true" className="text-bfsu-gold-text" />
                            {event.location}
                        </span>
                    )}
                </>
            }
        />
    );
};
