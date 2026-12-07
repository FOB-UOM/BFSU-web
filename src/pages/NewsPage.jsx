import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/PageHeader';
import { Reveal } from '../components/ui/Reveal';
import { FilterBar } from '../components/ui/FilterBar';
import { NewsRow } from '../components/NewsRow';
import { getNews, DEPARTMENTS, optionsFor, yearOf, yearOptions, newsDate } from '../utils/content';
import { formatDate, langOf } from '../utils/format';
import { useFilters } from '../utils/useFilters';
import { usePageMeta } from '../utils/usePageMeta';

const KEYS = ['dept', 'society', 'category', 'year'];

const Featured = ({ item }) => (
    <article className="group relative grid overflow-hidden rounded-2xl border border-bfsu-line bg-bfsu-surface shadow-soft transition-[border-color,box-shadow] duration-300 hover:border-bfsu-line-strong hover:shadow-lift md:grid-cols-2">
        <div className="overflow-hidden">
            <img src={item.cover} alt="" width="1024" height="1024" decoding="async" className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]" />
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-10">
            <div className="mb-3 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider">
                <span className="rounded-full border border-bfsu-line-strong px-3 py-0.5 text-bfsu-gold-text">{item.category}</span>
                {(item.dateLabel || newsDate(item)) && <span className="text-bfsu-muted">{item.dateLabel || formatDate(newsDate(item))}</span>}
            </div>
            <h2 lang={langOf(item.title)} className="text-2xl font-bold leading-tight text-bfsu-ink sm:text-3xl">
                <Link to={`/news/${item.slug}`} className="after:absolute after:inset-0 after:content-['']">{item.title}</Link>
            </h2>
            <p className="mt-4 text-bfsu-muted">{item.summary}</p>
            <span aria-hidden="true" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-bfsu-gold-text">Read full notice <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1.5" /></span>
        </div>
    </article>
);

export const NewsPage = () => {
    usePageMeta({ title: 'News & Announcements', description: 'Official updates, general notices and faculty announcements, filterable by department, society, category and year.' });
    const all = useMemo(() => getNews(), []);
    const { values, set, reset, active } = useFilters(KEYS);

    const fields = [
        { key: 'dept', label: 'Department', allLabel: 'All departments', options: DEPARTMENTS.filter((d) => all.some((i) => i.department === d.id)) },
        { key: 'society', label: 'Society', allLabel: 'All societies', options: optionsFor(all, 'society').map((s) => ({ id: s, label: s })) },
        { key: 'category', label: 'Category', allLabel: 'All categories', options: optionsFor(all, 'category').map((s) => ({ id: s, label: s })) },
        { key: 'year', label: 'Year', allLabel: 'All years', options: yearOptions(all).map((y) => ({ id: y, label: y })) },
    ];
    const items = all.filter((i) => (values.dept === 'all' || i.department === values.dept) && (values.society === 'all' || i.society === values.society) && (values.category === 'all' || i.category === values.category) && (values.year === 'all' || yearOf(i) === values.year));
    const feature = !active && items[0]?.cover ? items[0] : null;
    const list = feature ? items.slice(1) : items;

    return (
        <>
            <PageHeader eyebrow="Latest" title={<>News & <span className="text-bfsu-gold-text">Announcements</span></>} lead="Official updates, general notices, and important faculty announcements." />
            <section className="pb-20 sm:pb-28">
                <Container>
                    <FilterBar fields={fields} values={values} onChange={set} onReset={reset} active={active} resultText={`${items.length} item${items.length === 1 ? '' : 's'} shown.`} />
                    {items.length === 0 && <p className="rounded-2xl border border-dashed border-bfsu-line-strong px-6 py-10 text-center text-bfsu-muted">Nothing matches these filters. Clear a filter to see more.</p>}
                    {feature && <Reveal className="mb-10 sm:mb-14"><Featured item={feature} /></Reveal>}
                    <div className="max-w-4xl">
                        {list.map((item, i) => <Reveal key={item.slug} delay={Math.min(i, 4) * 60}><NewsRow item={item} /></Reveal>)}
                    </div>
                </Container>
            </section>
        </>
    );
};
