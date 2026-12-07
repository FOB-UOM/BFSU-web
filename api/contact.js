// POST /api/contact — receives the Contact Us form and emails it to the union inbox.
//
// Environment variables (set in Vercel → Project → Settings → Environment Variables; see .env.example):
//   RESEND_API_KEY         required  — Resend API key (secret, server-only)
//   CONTACT_TO_EMAIL       required  — destination inbox (kept out of the public repo)
//   CONTACT_FROM_EMAIL     required* — verified sender, e.g.  BFSU Website <contact@bfsu-uom.lk>
//                                      (*falls back to Resend's test sender, which only delivers to the Resend account owner)
//   TURNSTILE_SECRET_KEY   optional  — enables Cloudflare Turnstile verification (strongly recommended)
//   CONTACT_ALLOWED_ORIGINS optional — extra allowed hostnames, comma separated
//   CONTACT_DRY_RUN=1      optional  — non-production only: validate + log, do not send
import {
    MAX_BODY_BYTES, MIN_FILL_MS, validate, buildEmail, originAllowed, rateLimited, clientIp,
    verifyTurnstile, sendViaResend,
} from './_lib/contact-core.js';

const json = (res, status, body) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.status(status).json(body);
};

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return json(res, 405, { ok: false, message: 'Method not allowed.' });
    }

    // 1. Same-site requests only
    if (!originAllowed(req.headers)) return json(res, 403, { ok: false, message: 'Request not allowed.' });

    // 2. Content type + size
    if (!String(req.headers['content-type'] || '').toLowerCase().includes('application/json')) {
        return json(res, 415, { ok: false, message: 'Unsupported request.' });
    }
    if (Number(req.headers['content-length'] || 0) > MAX_BODY_BYTES) return json(res, 413, { ok: false, message: 'Message too large.' });

    let body = req.body;
    if (typeof body === 'string') {
        try { body = JSON.parse(body); } catch { body = null; }
    }
    if (!body || typeof body !== 'object') return json(res, 400, { ok: false, message: 'Invalid request.' });

    // 3. Honeypot — real visitors never see or fill this field. Pretend success so bots learn nothing.
    if (typeof body.company_website === 'string' && body.company_website.trim() !== '') return json(res, 200, { ok: true });

    // 4. Time trap — submitted faster than a human could type
    const elapsed = Number(body.elapsedMs);
    if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) return json(res, 200, { ok: true });

    // 5. Rate limit
    const ip = clientIp(req.headers);
    if (rateLimited(ip)) {
        res.setHeader('Retry-After', '900');
        return json(res, 429, { ok: false, message: 'Too many messages. Please try again in a few minutes.' });
    }

    // 6. Field validation
    const { ok, data, errors } = validate(body);
    if (!ok) return json(res, 400, { ok: false, errors });

    // 7. Availability check (skip when running local dry-run)
    const isDryRun = process.env.CONTACT_DRY_RUN === '1' && process.env.VERCEL_ENV !== 'production';
    const to = process.env.CONTACT_TO_EMAIL;
    const apiKey = process.env.RESEND_API_KEY;

    if (!isDryRun && (!apiKey || !to)) {
        console.error('[contact] RESEND_API_KEY and/or CONTACT_TO_EMAIL are not configured.');
        return json(res, 503, { ok: false, message: 'The contact form is temporarily unavailable. Please contact us through our Facebook or LinkedIn page.' });
    }

    // 8. Turnstile (if configured; warn in production if unset)
    if (process.env.TURNSTILE_SECRET_KEY) {
        const human = await verifyTurnstile(body.turnstileToken, ip, process.env.TURNSTILE_SECRET_KEY);
        if (!human) return json(res, 400, { ok: false, message: 'Security check failed. Please refresh the page and try again.' });
    } else if (process.env.VERCEL_ENV === 'production') {
        console.warn('[contact] TURNSTILE_SECRET_KEY is not set in production; relying on honeypot, timing, and rate limit.');
    }

    // 9. Send
    const mail = buildEmail(data);

    if (isDryRun) {
        console.log('[contact:dry-run]\nTo:', to || '(CONTACT_TO_EMAIL not set)', '\nSubject:', mail.subject, '\n' + mail.text);
        return json(res, 200, { ok: true, dryRun: true });
    }

    const sent = await sendViaResend({
        apiKey,
        to,
        from: process.env.CONTACT_FROM_EMAIL || 'BFSU Website <onboarding@resend.dev>',
        replyTo: data.email,
        subject: mail.subject,
        text: mail.text,
    });

    if (!sent) return json(res, 502, { ok: false, message: 'We could not send your message right now. Please try again later.' });
    return json(res, 200, { ok: true });
}
