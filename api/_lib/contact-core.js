// Server-side helpers for the contact endpoint. Files prefixed with "_" inside /api are NOT deployed
// as routes by Vercel — this module is only imported by api/contact.js (and the unit test).
import { SUBJECT_LABELS, validate, cleanLine, cleanText } from '../../src/utils/contactValidation.js';
import { siteConfig } from '../../src/data/siteConfig.js';

export { SUBJECT_LABELS, validate, cleanLine, cleanText };

export const MAX_BODY_BYTES = 16 * 1024;
export const MIN_FILL_MS = 2500; // a human cannot read + fill the form faster than this
export const RATE = { windowMs: 15 * 60 * 1000, max: 4 };

/** Plain-text email only (never HTML), so visitor input can never inject markup. */
export const buildEmail = ({ name, email, subject, message }, { sentAt = new Date() } = {}) => ({
    subject: `[BFSU Website] ${SUBJECT_LABELS[subject]} — ${name}`.slice(0, 200),
    text: [
        'New message from the BFSU website contact form',
        '',
        `Name:    ${name}`,
        `Email:   ${email}`,
        `Subject: ${SUBJECT_LABELS[subject]}`,
        `Sent:    ${sentAt.toISOString()}`,
        '',
        'Message:',
        '────────────────────────────────',
        message,
        '────────────────────────────────',
        '',
        'Reply to this email to answer the sender directly.',
    ].join('\n'),
});

// ── origin allow-list ────────────────────────────────────────────────────────
export const allowedHosts = (env = process.env) => {
    const hosts = new Set();
    try {
        const h = new URL(siteConfig.url).hostname;
        hosts.add(h);
        hosts.add(h.startsWith('www.') ? h.slice(4) : `www.${h}`);
    } catch { /* ignore */ }
    ['VERCEL_URL', 'VERCEL_BRANCH_URL', 'VERCEL_PROJECT_PRODUCTION_URL'].forEach((k) => env[k] && hosts.add(env[k].replace(/^https?:\/\//, '')));
    (env.CONTACT_ALLOWED_ORIGINS || '')
        .split(',')
        .map((s) => s.trim().replace(/^https?:\/\//, ''))
        .filter(Boolean)
        .forEach((h) => hosts.add(h));
    return hosts;
};

/** Browsers always send Origin on cross-site/same-site POSTs. Reject anything not from our own site. */
export const originAllowed = (headers, env = process.env) => {
    const raw = headers.origin || headers.referer;
    if (!raw) return false;
    let host;
    try { host = new URL(raw).hostname; } catch { return false; }
    const hosts = allowedHosts(env);
    if ([...hosts].some((h) => h.split(':')[0] === host)) return true;
    // local development only (never in a Vercel production deployment)
    return env.VERCEL_ENV !== 'production' && (host === 'localhost' || host === '127.0.0.1');
};

// ── best-effort rate limit (per serverless instance) ─────────────────────────
// Serverless instances do not share memory, so this stops casual repeat-submits, not a
// distributed attack. Add a Vercel Firewall rate-limit rule for /api/contact for a hard limit
// (see IMPLEMENTATION_GUIDE.md §Contact).
const hits = new Map();
export const rateLimited = (key, now = Date.now()) => {
    const recent = (hits.get(key) || []).filter((t) => now - t < RATE.windowMs);
    if (recent.length >= RATE.max) {
        hits.set(key, recent);
        return true;
    }
    recent.push(now);
    hits.set(key, recent);
    if (hits.size > 500) for (const [k, v] of hits) if (!v.some((t) => now - t < RATE.windowMs)) hits.delete(k);
    return false;
};
export const clientIp = (headers) =>
    (headers['x-vercel-forwarded-for'] || headers['x-real-ip'] || (headers['x-forwarded-for'] || '').split(',')[0] || 'unknown').toString().trim();

// ── Cloudflare Turnstile ─────────────────────────────────────────────────────
export const verifyTurnstile = async (token, ip, secret, fetchImpl = fetch) => {
    if (!token || typeof token !== 'string' || token.length > 2048) return false;
    try {
        const res = await fetchImpl('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ secret, response: token, remoteip: ip }),
            signal: AbortSignal.timeout(6000),
        });
        const json = await res.json();
        return json.success === true;
    } catch {
        return false; // fail closed
    }
};

// ── Resend (REST API, no SDK dependency) ─────────────────────────────────────
export const sendViaResend = async ({ apiKey, from, to, replyTo, subject, text }, fetchImpl = fetch) => {
    try {
        const res = await fetchImpl('https://api.resend.com/emails', {
            method: 'POST',
            headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ from, to: [to], reply_to: replyTo, subject, text }),
            signal: AbortSignal.timeout(8000),
        });
        if (!res.ok) {
            // Log provider detail server-side only; never return it to the browser.
            const detail = await res.text().catch(() => '');
            console.error('[contact] Resend error', res.status, detail.slice(0, 300));
            return false;
        }
        return true;
    } catch (err) {
        console.error('[contact] Resend network/timeout error:', err?.name || 'Error');
        return false;
    }
};
