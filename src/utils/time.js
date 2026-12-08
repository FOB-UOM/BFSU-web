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

/** Zero-pad a non-negative integer to at least two digits. */
export const pad2 = (n) => String(Math.max(0, Math.floor(n))).padStart(2, '0');

/**
 * Compute remaining days, hours, minutes, and seconds from `now` until `targetIso`
 * (an ISO-8601 timestamp with explicit offset, e.g. "2027-04-10T10:00:00+05:30").
 * Clamps cleanly at zero once the target instant has passed.
 */
export const getCountdownParts = (targetIso, now = new Date()) => {
    const targetMs = Date.parse(targetIso);
    const nowMs = now instanceof Date ? now.getTime() : Number(now);
    if (Number.isNaN(targetMs) || Number.isNaN(nowMs)) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, totalMs: 0, isComplete: true };
    }
    const diff = Math.max(0, targetMs - nowMs);
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return { days, hours, minutes, seconds, totalMs: diff, isComplete: diff === 0 };
};
