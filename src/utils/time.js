// Sri Lanka time helpers. All dates in the data files are plain "YYYY-MM-DD" calendar days
// in Asia/Colombo (UTC+05:30, no daylight saving). A deadline of 2026-12-10 means the
// listing is open until 23:59:59 on 10 December in Sri Lanka, wherever the visitor is.

const TZ = 'Asia/Colombo';

/** Today's calendar date in Sri Lanka as "YYYY-MM-DD". `now` is injectable for tests. */
export const sriLankaToday = (now = new Date()) => {
    const parts = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
    const get = (t) => parts.find((p) => p.type === t).value;
    return `${get('year')}-${get('month')}-${get('day')}`;
};

const toDay = (iso) => {
    const [y, m, d] = iso.split('-').map(Number);
    return Date.UTC(y, m - 1, d) / 86400000;
};

/** Whole calendar days from a to b (b - a). Both "YYYY-MM-DD". */
export const daysBetween = (a, b) => Math.round(toDay(b) - toDay(a));
