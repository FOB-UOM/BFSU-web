// Shared by the browser form (instant feedback) AND the serverless endpoint (the real check).
// Pure functions, no dependencies. Never trust the browser: api/contact.js always re-validates.
import { siteConfig } from '../data/siteConfig.js';

const { subjects, limits } = siteConfig.contact;
export const SUBJECT_LABELS = Object.fromEntries(subjects.map((s) => [s.value, s.label]));

// ── sanitising ────────────────────────────────────────────────────────────────
// Control characters, line/paragraph separators and bidi overrides (built from code points
// so no invisible characters live in this source file).
const BAD_RANGES = [[0, 8], [11, 12], [14, 31], [127, 127], [0x2028, 0x2029], [0x202a, 0x202e], [0x2066, 0x2069]];
const hex = (n) => String.fromCharCode(92) + 'u' + n.toString(16).padStart(4, '0');
const CONTROL = new RegExp('[' + BAD_RANGES.map(([a, b]) => (a === b ? hex(a) : hex(a) + '-' + hex(b))).join('') + ']', 'g');

/** Single-line text: no line breaks, no control or bidi-override characters. */
export const cleanLine = (v) => (typeof v === 'string' ? v.replace(/[\r\n\t]+/g, ' ').replace(CONTROL, '').replace(/\s{2,}/g, ' ').trim() : '');

/** Multi-line text: keep line breaks, drop control / bidi characters, cap blank lines. */
export const cleanText = (v) =>
    typeof v === 'string' ? v.replace(/\r\n?/g, '\n').replace(CONTROL, '').replace(/\n{4,}/g, '\n\n\n').trim() : '';

const EMAIL_RE = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

/** Returns { ok, data, errors }. `errors` is { field: message } — safe to show to visitors. */
export const validate = (body) => {
    const b = body && typeof body === 'object' ? body : {};
    const data = {
        name: cleanLine(b.name),
        email: cleanLine(b.email).toLowerCase(),
        subject: cleanLine(b.subject),
        message: cleanText(b.message),
    };
    const errors = {};

    if (data.name.length < 2) errors.name = 'Please enter your name.';
    else if (data.name.length > limits.nameMax) errors.name = `Name must be ${limits.nameMax} characters or fewer.`;

    if (!data.email) errors.email = 'Please enter your email address.';
    else if (data.email.length > limits.emailMax || !EMAIL_RE.test(data.email)) errors.email = 'Please enter a valid email address.';

    if (!SUBJECT_LABELS[data.subject]) errors.subject = 'Please choose a subject.';

    if (data.message.length < limits.messageMin) errors.message = `Please write at least ${limits.messageMin} characters.`;
    else if (data.message.length > limits.messageMax) errors.message = `Message must be ${limits.messageMax} characters or fewer.`;

    return { ok: Object.keys(errors).length === 0, data, errors };
};

