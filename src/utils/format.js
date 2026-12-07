// Small, dependency-free helpers shared by pages and components.

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const parseISO = (iso) => {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
    const [y, m, d] = iso.split('-').map(Number);
    return { y, m, d };
};

/** "2026-01-24" -> "24 January 2026". Returns '' for null/invalid input (never guesses). */
export const formatDate = (iso) => {
    const p = parseISO(iso);
    return p ? `${p.d} ${MONTHS[p.m - 1]} ${p.y}` : '';
};

/** Range helper: 8–11 April 2025 / 30 April – 2 May 2025 / full dates across years. */
export const formatDateRange = (startISO, endISO) => {
    const a = parseISO(startISO);
    const b = parseISO(endISO);
    if (!a) return '';
    if (!b || (a.y === b.y && a.m === b.m && a.d === b.d)) return formatDate(startISO);
    if (a.y === b.y && a.m === b.m) return `${a.d}–${b.d} ${MONTHS[a.m - 1]} ${a.y}`;
    if (a.y === b.y) return `${a.d} ${MONTHS[a.m - 1]} – ${b.d} ${MONTHS[b.m - 1]} ${a.y}`;
    return `${formatDate(startISO)} – ${formatDate(endISO)}`;
};

/** Parts for the typographic date block: { day, month, year } or null. */
export const dateParts = (iso) => {
    const p = parseISO(iso);
    return p ? { day: String(p.d), month: MONTHS[p.m - 1].slice(0, 3).toUpperCase(), year: String(p.y) } : null;
};

/** Detects the script of a string so Sinhala/Tamil text gets the right font + line-height. */
export const langOf = (text = '') => {
    if (/[඀-෿]/.test(text)) return 'si';
    if (/[஀-௿]/.test(text)) return 'ta';
    return undefined;
};

/** Only https:, mailto: and same-site paths are ever rendered as links. */
export const safeUrl = (url = '') => {
    if (/^https:\/\//i.test(url) || /^mailto:/i.test(url)) return url;
    if (url.startsWith('/') && !url.startsWith('//')) return url;
    return null;
};

export const isExternal = (url = '') => /^https?:\/\//i.test(url);

export const initials = (name = '') => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '·';
    return ((parts[0][0] || '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
};

/** "ABC Corp" -> "AC": used for lettered monograms. */
export const acronym = (text = '') => text.replace(/[^A-Za-z0-9 ]/g, ' ').trim().split(/\s+/).map((w) => w[0]).join('').slice(0, 3).toUpperCase();
