import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

const setMeta = (selector, attr, value) => {
    const el = document.head.querySelector(selector);
    if (el && value) el.setAttribute(attr, value);
};

/** Sets <title>, description and og: tags for the current page (SPA-friendly). */
export const usePageMeta = ({ title, description } = {}) => {
    useEffect(() => {
        const fullTitle = title ? `${title} · ${siteConfig.shortName}` : siteConfig.name;
        document.title = fullTitle;
        const desc = description || siteConfig.description;
        setMeta('meta[name="description"]', 'content', desc);
        setMeta('meta[property="og:title"]', 'content', fullTitle);
        setMeta('meta[property="og:description"]', 'content', desc);
        setMeta('meta[property="og:url"]', 'content', siteConfig.url + window.location.pathname);
    }, [title, description]);
};
