import { SocietyLink } from '../components/SocietyLink';
import React from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, MapPin } from 'lucide-react';
import { ArticleLayout } from '../components/ArticleLayout';
import { Recordings, recordingLinks } from '../components/Recordings';
import { NotFoundPage } from './NotFoundPage';
import { getEventBySlug } from '../utils/content';
import { formatDate, formatDateRange } from '../utils/format';
import { usePageMeta } from '../utils/usePageMeta';

export const SingleEventPage = () => {
    const { slug } = useParams();
    const event = getEventBySlug(slug);
    usePageMeta({ title: event?.title || 'Event not found', description: event?.summary });

    if (!event) return <NotFoundPage what="event" backTo="/events" backLabel="Return to Events" />;

    const date = event.dateLabel || formatDateRange(event.isoDate, event.isoEndDate);
    const published = event.publishedDate ? formatDate(event.publishedDate) : '';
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
            sources={event.sources?.filter(s => !recordingLinks(event).some(r => r.url === s.url))}
            coverCredit={event.coverCredit}
            published={published}
            meta={
                <>
                    <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            upcoming ? 'bg-bfsu-btn text-bfsu-btn-fg' : 'border border-bfsu-line-strong text-bfsu-gold-text'
                        }`}
                    >
                        {upcoming ? 'Upcoming' : event.status === 'archive' ? 'Archive' : 'Completed'}
                    </span>
                    {date && (
                        <span className="flex items-center gap-2 text-sm font-medium text-bfsu-muted">
                            <Calendar size={14} aria-hidden="true" className="text-bfsu-gold-text" />
                            <span className="sr-only">Event date: </span>{date}
                        </span>
                    )}
                    {event.society && <SocietyLink code={event.society} />}
                    {event.location && (
                        <span className="flex items-center gap-2 text-sm font-medium text-bfsu-muted">
                            <MapPin size={14} aria-hidden="true" className="text-bfsu-gold-text" />
                            {event.location}
                        </span>
                    )}
                </>
            }
        >
            <Recordings events={[event]} />
        </ArticleLayout>
    );
};
