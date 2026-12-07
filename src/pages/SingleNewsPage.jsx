import React from 'react';
import { useParams } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { ArticleLayout } from '../components/ArticleLayout';
import { NotFoundPage } from './NotFoundPage';
import { getNewsBySlug } from '../utils/content';
import { formatDate } from '../utils/format';
import { usePageMeta } from '../utils/usePageMeta';

export const SingleNewsPage = () => {
    const { slug } = useParams();
    const item = getNewsBySlug(slug);
    usePageMeta({ title: item?.title || 'News not found', description: item?.summary });

    if (!item) return <NotFoundPage what="news article" backTo="/news" backLabel="Return to News" />;

    const date = item.dateLabel || formatDate(item.isoDate);
    return (
        <ArticleLayout
            backTo="/news"
            backLabel="Back to News"
            title={item.title}
            cover={item.cover}
            gallery={item.gallery}
            blocks={item.blocks}
            source={item.source}
            meta={
                <>
                    <span className="rounded-full border border-bfsu-line-strong px-3 py-1 text-xs font-semibold uppercase tracking-wider text-bfsu-gold-text">
                        {item.category}
                    </span>
                    {date && (
                        <span className="flex items-center gap-2 text-sm font-medium text-bfsu-muted">
                            <Calendar size={14} aria-hidden="true" className="text-bfsu-gold-text" />
                            {date}
                        </span>
                    )}
                </>
            }
        />
    );
};
