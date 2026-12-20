import { newsData } from '../data/newsData.js';
import { eventsData } from '../data/eventsData.js';

// Only entries a human editor has marked `reviewed: true` are ever published.
// This is the gate for the AI-assisted workflow in CONTENT_UPDATE_GUIDE.md.

export const visibleInEdition = (item, mode) =>
    item.reviewed === true || (mode === 'review' && item.preview === true);
const visible = (item) => visibleInEdition(item, import.meta.env?.MODE);

const byDateDesc = (a, b) => {
    const da = a.isoDate || a.publishedDate || '';
    const db = b.isoDate || b.publishedDate || '';
    if (da && db) return da < db ? 1 : da > db ? -1 : 0;
    if (da) return -1; // dated before undated
    if (db) return 1;
    return 0; // keep file order for undated items
};

export const newsDate = (n) => n.publishedDate || n.isoDate || null;

/** Year used by the Year filter: event date, else explicit `year`, else the published year. */
export const yearOf = (item) => {
    const d = item.isoDate || item.publishedDate;
    return item.year ? String(item.year) : d ? d.slice(0, 4) : null;
};

export const getNews = () =>
    newsData
        .filter(visible)
        .map((n, i) => ({ n, i }))
        .sort((a, b) => {
            const da = newsDate(a.n) || '';
            const db = newsDate(b.n) || '';
            if (da !== db) return da < db ? 1 : -1; // newest first; undated items keep file order after dated ones
            return a.i - b.i;
        })
        .map(({ n }) => n);

export const getEvents = () => {
    const published = eventsData.filter(visible);
    const upcoming = published
        .filter((e) => e.status === 'upcoming')
        .sort((a, b) => ((a.isoDate || '9999') < (b.isoDate || '9999') ? -1 : 1));
    const completed = published.filter((e) => e.status !== 'upcoming').sort(byDateDesc);
    return [...upcoming, ...completed];
};

export const getNewsBySlug = (slug) => getNews().find((n) => n.slug === slug);
export const getEventBySlug = (slug) => getEvents().find((e) => e.slug === slug);

/** Distinct, sorted option lists for the filter bars (built from what is actually published). */
export const optionsFor = (items, field) => [...new Set(items.map((i) => i[field]).filter(Boolean))].sort();
export const yearOptions = (items) => [...new Set(items.map(yearOf).filter(Boolean))].sort().reverse();

export const DEPARTMENTS = [
    { id: 'Faculty-wide', label: 'Faculty-wide' },
    { id: 'DS', label: 'Decision Sciences' },
    { id: 'IM', label: 'Industrial Management' },
    { id: 'MOT', label: 'Management of Technology' },
];
