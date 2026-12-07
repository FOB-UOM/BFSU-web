# Implementation Guide: BFSU Portal Upgrade V2

For Antigravity (or any developer). This ZIP is the **complete repository snapshot**, not a patch. Nothing has been deployed.

## 1. Integrate (about 10 minutes)
1. On a new branch of `FOB-UOM/BFSU-web`, replace the repo contents with this ZIP (keep `.git`). Delete files that no longer exist here; the intended deletions are listed in section 4.
2. `npm ci`
3. `npm run check` (content validation + 11 unit tests + production build). Expect warnings (see `MISSING_CONTENT_AND_PERMISSIONS.md`); expect **no errors**.
4. `npm run dev`, click through the routes in `TESTING_CHECKLIST.md`.
5. Push the branch and let Vercel create a **preview** deployment. Review it, then merge when the owner approves. Do not promote to production before the "Before launch" list below is done.

**No environment variables, secrets, API keys or third-party accounts are needed.** Vercel settings are unchanged: framework Vite, build `npm run build`, output `dist`. Delete any old `RESEND_API_KEY`, `CONTACT_*`, `TURNSTILE_*`, `VITE_TURNSTILE_SITE_KEY` variables from the Vercel project (they are now unused).

## 2. Routes
| Route | Page | Data |
|---|---|---|
| `/` | Home: hero, 10-year band + countdown, departments, events, news, careers teaser, societies, faculty, quick links | many |
| `/academics`, `/academics/ds`, `/academics/im`, `/academics/mot` | Programme overview, comparison table, three department pages | `facultyData`, `departmentsData` |
| `/societies` (`#bfsu #soba #fss #bpmss #bru`) | Society directory + partner clubs | `societiesData` |
| `/news`, `/news/:slug` | Filters: department, society, category, year (URL-persisted) | `newsData` |
| `/events`, `/events/:slug` | Same filters + Upcoming/Completed; galleries; YouTube click-to-load | `eventsData` |
| `/careers` | Career Hub with automatic expiry | `careerOpportunities.json` |
| `/resources` | Filter by department, intake, type; counsellor and UGS contacts | `resourcesData` |
| `/10-years` | Verified timeline, Deans, countdown to 8 Feb 2027 | `facultyData`, `siteConfig` |
| `/about` | Union text + committee poster | `committeeData` |
| `/contact` | Email + copy button, official channels, faculty and society contacts | `siteConfig`, `societiesData` |

All existing URLs (`/`, `/about`, `/news`, `/events`, `/contact`, every old `/news/:slug` and `/events/:slug`) still work. `vercel.json` rewrites everything to `index.html`.

## 3. How the key pieces work
- **Career auto-expiry** (`src/utils/careers.js`, `time.js`): runs in the browser using **Asia/Colombo** calendar days. A listing stays visible until **23:59:59 Sri Lanka time on its `closingDate`**, regardless of the visitor's own time zone. It re-checks every 5 minutes and whenever the tab becomes visible. Listings with no closing date are treated as *rolling*: shown only while `verifiedDate` is within 14 days, then hidden until re-verified. "Closes in N days" badge appears for 5 days or fewer. Unit-tested at the exact 18:29:59Z / 18:30:00Z boundary.
- **Filters** (`useFilters`) keep state in the URL query (`/events?dept=DS&year=2026`), so a filtered view is shareable and survives reload.
- **YouTube** (`YouTubeEmbed`): nothing loads from YouTube until the visitor presses play, then only `youtube-nocookie.com`. CSP allows exactly that origin plus `i.ytimg.com` thumbnails.
- **Anniversary**: the day count uses the verified statutory date `2027-02-08` (`siteConfig.anniversary.statutoryDate`). The celebration date stays "coming soon" until `celebrationDate` is filled.
- **Contact**: `mailto:` + Copy button (Clipboard API with a legacy fallback and a screen-reader announcement). No form, no backend.
- **Themes**: Light / Dark / System unchanged (`ThemeContext`, `public/theme-init.js`, CSS variables).
- **Design**: editorial ledgers (ruled rows, large numerals, tables) instead of repeated card grids; gold used sparingly; motion limited to scroll reveals and arrow shifts, all disabled under `prefers-reduced-motion`.

## 4. Files removed / changed (contact backend removal)
Deleted: `api/contact.js`, `api/_lib/contact-core.js`, `src/components/Turnstile.jsx`, `src/utils/contactValidation.js`, `tests/contact.test.mjs`, `.env.example`, `src/components/ui/Monogram.jsx`, `public/images/faculty.webp` (AI-generated), `public/images/committee_post.jpg` (moved to `public/images/committee/poster.jpg`).
CSP in `vercel.json` no longer allows Cloudflare; `form-action` is `'none'`. `package.json` dependencies are unchanged (no backend packages existed).

## 5. Before launch (owner decisions)
1. Confirm `bfsu.uom@gmail.com` is the address to publish (`siteConfig.contact.email`).
2. Replace the committee poster (`committeeData.js`; see CONTENT_UPDATE_GUIDE section 6). The 2026 poster is shown with a "new poster coming" note because the owner says it is outdated.
3. Photo permissions: request written clearance for the images marked **pending** (register in `MISSING_CONTENT_AND_PERMISSIONS.md`). Until then the credit line is shown on each image; remove an image by setting `cover: null` (or changing the component paths for campus photos).
4. Lock down `https://bfsu-web-git-dev-bfsu.vercel.app/` (public staging site with internal notes): Vercel -> Settings -> Deployment Protection, or add `X-Robots-Tag: noindex`.
5. Re-verify career listings (see CONTENT_UPDATE_GUIDE section 4). The shipped data was verified 7 Dec 2026; 15 fixed listings close 10-31 Dec 2026 and will disappear on their own.

## 6. Known limitations
- Sinhala/Tamil text uses system fonts (no extra font download).
- Expiry is evaluated in the visitor's browser; a visitor with a wrong device clock sees wrong expiry. A rebuild is not required to expire listings, but remove old ones from the JSON occasionally.
- The Faculty/department logos and `uom.lk` photos are shown for identification with credit; they are University property (see register).
- Pre-rendering/SEO: this stays a client-rendered SPA (unchanged). Per-page `<title>`/description are set at runtime.
