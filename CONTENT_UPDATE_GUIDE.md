# Content Update Guide

All editable content lives in `src/data/`. Everything is plain JavaScript data; no component edits needed.

| What | File |
|---|---|
| Union name, hero text, anniversary banner, social links, contact subjects | `src/data/siteConfig.js` |
| News & announcements | `src/data/newsData.js` |
| Events | `src/data/eventsData.js` |
| Committee (current + past batches) | `src/data/committeeData.js` |
| Student-portal tiles, nav and footer links | `src/data/linksData.js` |
| Allowed icon names | `src/utils/iconKeys.js` |

Rules written at the top of each file are enforced by `npm run validate`. Run it before every commit.

## Add a news item or event
1. Copy an existing item, paste it at the **top** of the list (newest first).
2. Set a unique lowercase `slug` (it becomes the URL; never change it later).
3. `isoDate: "YYYY-MM-DD"` or `null`. **Never guess a date.**
4. Put images in `public/images/news/` (or `events/`) as WebP, about 1200 px wide or less, then reference them as `/images/news/name.webp`.
5. `source: { platform: "facebook", url: "https://…" }` is mandatory for anything taken from social media.
6. Keep `reviewed: false` until an editor has checked it. **Only `reviewed: true` items appear on the site.**
7. `npm run validate`, then `npm run dev` to preview.

Languages: keep English, Sinhala and Tamil exactly as supplied; set `lang` on blocks that are not English so fonts and line-height apply.

## Anniversary banner
`siteConfig.anniversary`. Fill `date` only after the union officially confirms it; set `enabled: false` to remove the banner everywhere.

## Committee handover
Follow the numbered steps at the top of `committeeData.js` (copy `current` into `past`, then replace `current`). Only add names, roles and photos the union has confirmed.

## Using Facebook and LinkedIn as sources
Official pages: Facebook `https://www.facebook.com/BfacMora`, LinkedIn `…/company/business-faculty-students-union-university-of-moratuwa/`. Both block automated reading (robots rules / login walls), and scraping would breach their terms. So the workflow is human-in-the-loop:

1. **Collect**: an admin opens the official post and copies the post text, the post URL and the date shown on it. Download the images they are allowed to reuse.
2. **Draft with AI**: open a Claude chat, attach `content/ai-draft-prompt.md` and paste the post text + URL. Ask for one `newsData`/`eventsData` entry.
3. **Check**: the AI must not add facts that are not in the pasted text; use `null` for unknown dates; keep the source link; `reviewed: false`.
4. **Approve**: an editor compares the draft with the original post, fixes wording, checks names and dates, then sets `reviewed: true`.
5. **Publish**: commit on a branch, open a pull request, let Vercel's preview deploy be checked, merge.

Never invent committee information, announcements or achievements. If a detail is missing, leave it out.
