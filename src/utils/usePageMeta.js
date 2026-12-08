import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

const setMeta = (selector, attr, value) => {
    const el = document.head.querySelector(selector);
    if (el && value) el.setAttribute(attr, value);
};

/** Sets <title>, description, canonical, and OG/Twitter tags for the current page (SPA-friendly). */
export const usePageMeta = ({ title, description } = {}) => {
    useEffect(() => {
        const defaultTitle = siteConfig.share?.title || siteConfig.name;
        const defaultDesc = siteConfig.share?.description || siteConfig.description;
        const fullTitle = title ? `${title} · ${siteConfig.shortName}` : defaultTitle;
        const desc = description || defaultDesc;
        const pathname = window.location.pathname || '/';
        const canonicalUrl = pathname === '/' ? `${siteConfig.url}/` : `${siteConfig.url}${pathname}`;

        document.title = fullTitle;
        setMeta('meta[name="description"]', 'content', desc);
        setMeta('link[rel="canonical"]', 'href', canonicalUrl);
        setMeta('meta[property="og:title"]', 'content', fullTitle);
        setMeta('meta[property="og:description"]', 'content', desc);
        setMeta('meta[property="og:url"]', 'content', canonicalUrl);
        setMeta('meta[name="twitter:title"]', 'content', fullTitle);
        setMeta('meta[name="twitter:description"]', 'content', desc);
    }, [title, description]);
};
