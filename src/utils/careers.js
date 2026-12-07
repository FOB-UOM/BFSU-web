import { daysBetween, sriLankaToday } from './time.js';

// Career listings are hidden automatically; nothing here needs a redeploy to expire a vacancy.
//   expired : closingDate is before today (Sri Lanka). Hidden.
//   stale   : no closing date AND verifiedDate is older than STALE_AFTER_DAYS. Hidden until re-verified.
//   soon    : closes within SOON_DAYS (inclusive of today). Shown with an urgency badge.
//   open    : everything else that is shown.
export const SOON_DAYS = 5;
export const STALE_AFTER_DAYS = 14;

export const listingStatus = (item, now = new Date()) => {
    const today = sriLankaToday(now);
    if (item.closingDate) {
        const left = daysBetween(today, item.closingDate);
        if (left < 0) return { state: 'expired', daysLeft: left };
        return { state: left <= SOON_DAYS ? 'soon' : 'open', daysLeft: left };
    }
    const age = item.verifiedDate ? daysBetween(item.verifiedDate, today) : Infinity;
    return { state: age > STALE_AFTER_DAYS ? 'stale' : 'open', daysLeft: null, rolling: true, verifiedAgeDays: age };
};

export const isVisible = (item, now) => {
    const { state } = listingStatus(item, now);
    return state === 'open' || state === 'soon';
};

/** Visible listings first by closing date (rolling last), plus how many were hidden. */
export const splitListings = (items, now = new Date()) => {
    const decorated = items.map((it) => ({ ...it, status: listingStatus(it, now) }));
    const visible = decorated.filter((it) => it.status.state === 'open' || it.status.state === 'soon');
    visible.sort((a, b) => {
        if (a.closingDate && b.closingDate) return a.closingDate < b.closingDate ? -1 : a.closingDate > b.closingDate ? 1 : 0;
        if (a.closingDate) return -1;
        if (b.closingDate) return 1;
        return 0;
    });
    return { visible, hiddenCount: decorated.length - visible.length };
};

/** Distinct, sorted primary city/region names for the location filter. */
export const locationOptions = (items) =>
    [...new Set(items.map((v) => v.location?.split(/[,/]/)[0]?.trim()).filter(Boolean))].sort();

export const matchesFilters = (item, { track = 'all', type = 'all', location = 'all' }) =>
    (track === 'all' || (item.tracks || []).includes(track)) &&
    (type === 'all' || item.type === type) &&
    (location === 'all' || (item.location || '').toLowerCase().includes(location.toLowerCase()));

export const urgencyLabel = (status) => {
    if (status.rolling) return 'Rolling · check the employer site';
    if (status.daysLeft === 0) return 'Closes today';
    if (status.daysLeft === 1) return 'Closes tomorrow';
    if (status.state === 'soon') return `Closes in ${status.daysLeft} days`;
    return `${status.daysLeft} days left`;
};
