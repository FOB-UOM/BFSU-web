# Changelog

## Unreleased: theme, anniversary and contact upgrade

### Added
- Light, Dark and System themes with no flash on load; three-way toggle in the navbar and mobile menu.
- "10th Anniversary · Coming soon" pill, Home band and footer line, with no invented date; controlled from `siteConfig.anniversary`.
- `/contact` page and `/api/contact` serverless endpoint (Resend email, Cloudflare Turnstile, honeypot, time trap, rate limit, validation).
- Centralised data files: `siteConfig`, `linksData`, `committeeData` (with handover steps), structured `newsData` and `eventsData`.
- `npm run validate`, `npm test`, `npm run check`.
- 404 page, skip-to-content link, route-change focus handling, per-page titles.
- Scroll reveal, button arrow shift, card lift and link underline micro-interactions, all disabled under `prefers-reduced-motion`.
- Security headers and CSP in `vercel.json`; SPA rewrite that no longer swallows `/api`.
- Social preview image and meta tags.

### Changed
- Content moved from HTML strings to structured blocks rendered safely (no `dangerouslySetInnerHTML`). Existing English, Sinhala and Tamil text preserved character for character.
- Images converted to WebP (about 2.6 MB of page JPEGs reduced to roughly 0.6 MB); logo optimised.
- Inner pages no longer use a fixed 1.25 MB background photo.
- Responsive navigation, spacing and typography; self-hosted Outfit font.
- Committee shown as structured data instead of a poster image.

### Fixed
- Dependency vulnerabilities (`npm audit` now 0).
- `lucide-react` listed as a dev dependency but used at runtime.
- Broken or non-HTTPS external links, missing `lang` attributes, low-contrast text, missing focus styles, unreliable Tailwind classes built from template strings.
