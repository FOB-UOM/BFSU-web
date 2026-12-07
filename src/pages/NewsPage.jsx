import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/PageHeader';
import { Reveal } from '../components/ui/Reveal';
import { NewsRow } from '../components/NewsRow';
import { getNews } from '../utils/content';
import { formatDate, langOf } from '../utils/format';
import { usePageMeta } from '../utils/usePageMeta';

const Featured = ({ item }) => (
    <article className="group relative grid overflow-hidden rounded-2xl border border-bfsu-line bg-bfsu-surface shadow-soft transition-[border-color,box-shadow] duration-300 hover:border-bfsu-line-strong hover:shadow-lift md:grid-cols-2">
        <div className="overflow-hidden">
            <img
                src={item.cover}
                alt=""
                width="1024"
                height="1024"
                decoding="async"
                className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-10">
            <div className="mb-3 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider">
                <span className="rounded-full border border-bfsu-line-strong px-3 py-0.5 text-bfsu-gold-text">{item.category}</span>
                {(item.dateLabel || item.isoDate) && <span className="text-bfsu-muted">{item.dateLabel || formatDate(item.isoDate)}</span>}
            </div>
            <h2 lang={langOf(item.title)} className="text-2xl font-bold leading-tight text-bfsu-ink sm:text-3xl">
                <Link to={`/news/${item.slug}`} className="after:absolute after:inset-0 after:content-['']">{item.title}</Link>
            </h2>
            <p className="mt-4 text-bfsu-muted">{item.summary}</p>
            <span aria-hidden="true" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-bfsu-gold-text">
                Read full notice <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </span>
        </div>
    </article>
);

export const NewsPage = () => {
    usePageMeta({ title: 'News & Announcements', description: 'Official updates, general notices and important faculty announcements from the Business Faculty Students’ Union.' });
    const items = getNews();
    const [first, ...rest] = items;
    const feature = first && first.cover ? first : null;
    const list = feature ? rest : items;

    return (
        <>
            <PageHeader
                eyebrow="Latest"
                title={<>News & <span className="text-bfsu-gold-text">Announcements</span></>}
                lead="Official updates, general notices, and important faculty announcements."
            />
            <section className="pb-20 sm:pb-28">
                <Container>
                    {items.length === 0 && <p className="text-bfsu-muted">No announcements have been published yet.</p>}
                    {feature && <Reveal className="mb-10 sm:mb-14"><Featured item={feature} /></Reveal>}
                    <div className="max-w-4xl">
                        {list.map((item, i) => (
                            <Reveal key={item.slug} delay={Math.min(i, 4) * 60}>
                                <NewsRow item={item} />
                            </Reveal>
                        ))}
                    </div>
                </Container>
            </section>
        </>
    );
};
