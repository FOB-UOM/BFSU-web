import { newsData } from '../data/newsData';
import { eventsData } from '../data/eventsData';

// Only entries a human editor has marked `reviewed: true` are ever published.
// This is the gate for the AI-assisted workflow in CONTENT_UPDATE_GUIDE.md.

const byDateDesc = (a, b) => {
    if (a.isoDate && b.isoDate) return a.isoDate < b.isoDate ? 1 : a.isoDate > b.isoDate ? -1 : 0;
    if (a.isoDate) return -1; // dated before undated
    if (b.isoDate) return 1;
    return 0; // keep file order for undated items
};

// News keeps the order of the file (newest first, written by the editor).
export const getNews = () => newsData.filter((n) => n.reviewed === true);

export const getEvents = () => {
    const published = eventsData.filter((e) => e.reviewed === true);
    const upcoming = published
        .filter((e) => e.status === 'upcoming')
        .sort((a, b) => (a.isoDate || '9999') < (b.isoDate || '9999') ? -1 : 1);
    const completed = published.filter((e) => e.status !== 'upcoming').sort(byDateDesc);
    return [...upcoming, ...completed];
};

export const getNewsBySlug = (slug) => getNews().find((n) => n.slug === slug);
export const getEventBySlug = (slug) => getEvents().find((e) => e.slug === slug);
