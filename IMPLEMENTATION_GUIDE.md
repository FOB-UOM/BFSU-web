# Implementation Guide: BFSU website upgrade

Drop-in update for https://github.com/FOB-UOM/BFSU-web. Stack unchanged: React 19, Vite, Tailwind 3, React Router, Vercel. No new runtime dependencies (the contact API uses `fetch` only).

## 1. Apply the code
1. Create a branch: `git checkout -b feat/theme-contact-anniversary`.
2. Copy everything in this bundle over the repo root (it replaces `index.html`, `vercel.json`, `tailwind.config.js`, `package.json`, `src/`, `public/`; adds `api/`, `scripts/`, `tests/`, `content/`).
3. Delete the old files this bundle makes obsolete: `src/data.js`, `src/assets/` (unused), and the old `public/images/*.jpg` replaced by `.webp` (hero, faculty, colours-2025-*, hanthana-trip). Keep `committee_post.jpg` for reference when verifying committee names.
4. `npm install` (lockfile already updated: `npm audit` reported 0 vulnerabilities; `lucide-react` moved to `dependencies`).
5. `npm run check` runs content validation, the contact unit tests and a production build.
6. `npm run dev` and click through `/`, `/about`, `/news`, `/events`, `/contact` in all three themes (see TESTING_CHECKLIST.md).

## 2. What changed (short)
- **Themes**: Light / Dark / System. Colours are CSS variables in `src/index.css`; `public/theme-init.js` sets the theme before first paint (no flash). Toggle: `src/components/ThemeToggle.jsx`. Choice is saved in `localStorage` (`bfsu-theme`). Dark mode keeps the original obsidian + gold look.
- **10th anniversary**: pill in the hero, a band on Home, a line in the footer. Text and on/off switch live in `src/data/siteConfig.js` → `anniversary`. **No date is shown** until you fill `date`.
- **Contact page** `/contact` + serverless endpoint `api/contact.js`.
- **Data files** in `src/data/` for all editable content (see CONTENT_UPDATE_GUIDE.md).
- **Fixes**: safe rendering of article content (no raw HTML injection), working links, skip link, focus management on route change, visible focus rings, `lang` attributes for Sinhala/Tamil, reduced-motion support, 404 page, optimised WebP images, self-hosted font, security headers, mobile navigation.

## 3. Contact form: required external setup
Nothing below is stored in the repo. The form shows a friendly "temporarily unavailable" message until the first two variables exist.

**Recommended: Resend (email) + Cloudflare Turnstile (spam check).** Both have free tiers. Resend's free plan allows 100 emails/day and 3,000/month, far above what a union inbox needs. Verify current limits at resend.com/pricing.

1. **Resend**: create an account, add domain `bfsu-uom.lk`, add the DNS records it shows (SPF/DKIM) at your DNS provider, wait for "Verified", then create an API key limited to *Sending access*.
   - Without a verified domain Resend only delivers to the account owner's own address, so the domain step is required for real use.
2. **Turnstile**: Cloudflare dashboard → Turnstile → add site `bfsu-uom.lk` (Managed mode). You get a *site key* (public) and a *secret key* (private).
3. **Vercel** → Project → Settings → Environment Variables (Production **and** Preview):

| Name | Value | Secret? |
|---|---|---|
| `RESEND_API_KEY` | key from step 1 | yes |
| `CONTACT_TO_EMAIL` | `bfsu.uom@gmail.com` | no (kept out of the repo so scrapers do not harvest it) |
| `CONTACT_FROM_EMAIL` | `BFSU Website <contact@bfsu-uom.lk>` | no |
| `TURNSTILE_SECRET_KEY` | from step 2 | yes |
| `VITE_TURNSTILE_SITE_KEY` | from step 2 (public by design) | no |
| `CONTACT_ALLOWED_ORIGINS` | optional extra hostnames (e.g. a preview domain) | no |

4. Redeploy (env changes apply to new deployments). Send a test message and confirm it reaches the inbox; replies go to the sender because `Reply-To` is set to their address.

Local testing without sending: put `CONTACT_DRY_RUN=1` in `.env.local` and run with `vercel dev` (the API route needs Vercel's runtime; plain `npm run dev` serves only the front end). Dry run is ignored in production.

**Protections built in**: same-origin check, JSON-only, body-size cap, honeypot field, minimum-fill-time trap, per-IP rate limit (best-effort per serverless instance), server-side validation of every field, header-injection stripping, plain-text email only, Turnstile verification, generic error messages, no secrets in client code. For a hard global rate limit add Vercel Firewall rules or Upstash Redis later; not required to launch.

## 4. Known limits and decisions to confirm
- **Committee names**: the old About page showed the committee as a poster image. They were transcribed into `committeeData.js` from that poster. **Have a committee member confirm every name and role before deploying.**
- **Sinhala/Tamil fonts**: they use the visitor's system fonts (no extra download). Content text is unchanged from the original.
- **Facebook/LinkedIn** cannot be read automatically (both block bots). See CONTENT_UPDATE_GUIDE.md for the paste-based workflow.
- Light mode over the dark hero photo uses a light navbar pill and a fade into the page; check it on a real phone in sunlight.
- Tests cover validation logic only; the email send path needs the real keys, so test once on a Vercel preview.
