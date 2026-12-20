# Content Update Guide

All content is plain files in `src/data/`. After any edit run **`npm run validate`** (it explains problems in plain language), then `npm run dev`.

| To change | Edit |
|---|---|
| Email, social links, anniversary text/date, disclaimer | `siteConfig.js` |
| News / events | `newsData.js`, `eventsData.js` |
| Dean, timeline, degree facts | `facultyData.js` |
| Department details (heads, minors, PG programmes, links) | `departmentsData.js` |
| Societies, logos, social links, partner clubs | `societiesData.js` |
| Handbooks, curricula, tools, counsellors | `resourcesData.js` |
| Jobs, internships, scholarships, employer portals | `careerOpportunities.json` |
| Committee poster | `committeeData.js` |
| Nav / footer / quick links | `linksData.js` |

## 1. News and events
Copy an existing entry to the top, give it a unique lowercase `slug` (never change a slug later: it is the URL), fill the fields, set `reviewed: false` until an editor checks it, then `true`. Only `reviewed: true` items appear.
- `isoDate` = the **event** date (events) or the display date (news). `publishedDate` = when it was announced. Keep them separate; use `null` when unknown, **never guess**. If only the season is known, use `dateLabel: "Late 2026 · exact date to be confirmed"` and `year: 2026`.
- Filters are automatic: `department` ("Faculty-wide", "DS", "IM", "MOT"), `society`, `category`, and the year. Reuse existing category words so the filter stays short.
- Photos: save as WebP (about 1200 px wide, under 150 KB) in `public/images/events/`. Set `cover`, `coverCredit` and `coverStatus` ("owned" or "pending"). Several photos: list them in `gallery`.
- Videos: `youtubeIds: ["abc123XYZ_0"]` (the 11 characters after `v=`). Only public videos of the union, faculty or societies.
- Always add `sources: [{ label, url }]` for anything taken from a post or article.
- Sinhala/Tamil/English can be mixed freely in `blocks`; fonts adapt automatically.

## 2. Using Facebook / LinkedIn posts
Each batch should nominate a contributor and a second reader. Once a week, check the official BFSU, Faculty and society feeds. Record the original public post URL, publisher, publication date, event date, exact Sinhala or Tamil title and any credit terms in the private handover register. Search the existing archive for the same event before drafting.

Use `content/ai-draft-prompt.md` only with public material. Keep names, results, image rights and dates backed by original evidence. Store drafts, screenshots and pending media outside Git. The public build can include imported data even when a record is hidden in the UI. Never put confidential material in a content module.

Have the second reader check the wording, source, consent and image licence. Mark the verified entry reviewed, run `npm run check`, and inspect `npm run preview` locally on phone and desktop. A maintainer approves changes to main, which triggers Cloudflare Workers. For handover, transfer the open items and evidence register through a Union-controlled folder. Never share browser sessions or credentials.

## 3. Anniversary
`siteConfig.anniversary`. The verified date (8 Feb 2027) already drives the countdown. When the celebration date is official, set `celebrationDate: "14 March 2027"` (free text). `enabled: false` hides the band, pill and footer chip.

## 4. Career Hub (weekly, 10 minutes)
Each listing has a `closingDate` (`YYYY-MM-DD`, Sri Lanka calendar day) and `verifiedDate`. **You do not need to remove expired jobs**: they hide themselves the day after closing. To add one, copy a listing in `fixedDeadlineOpportunities`:
```json
{ "id": "company-role-2026-12", "title": "Intern – Data Analytics", "employer": "Company PLC",
  "type": "Internship", "tracks": ["BA"], "location": "Colombo", "workMode": "On-site",
  "eligibility": "One line copied from the advert", "closingDate": "2026-12-30",
  "applicationUrl": "https://…", "sourcePortal": "Company careers", "verifiedDate": "2026-12-10" }
```
- `type` must be `Internship`, `Management Trainee` or `Graduate / Entry-Level`; `tracks` any of `BA`, `BPM`, `FSM`.
- Open the advert, check it is live and the closing date, **then** write `verifiedDate`. Never list an advert you could not open.
- No fixed deadline? Put it in `rollingOpportunities` with `closingDate: null`. It hides itself 14 days after `verifiedDate`, so re-check weekly and update the date.
- Scholarships go in `scholarshipsAndFellowships`; permanent employer portals in `permanentCareerResources` (always visible).
- Remove very old entries every month to keep the file tidy.

## 5. Resources
Add an entry to `resources` with `group`, `departments` (`["all"]` or `["ds"]`…) and `intakes` (`["all"]`, `["2025+"]`…). When the faculty publishes a new curriculum or handbook, **add** a new entry and keep the old one for older intakes.

## 6. Committee and portraits
1. Compare each entry in `committeeData.js` with the original announcement, in reading order. Preserve names and roles, archive the previous announcement and keep stable portrait identifiers. An announcement date does not establish the term dates.
2. Request a dated Faculty or Union appointment record for the Senior Treasurer and any advisor. The student Junior Treasurer holds a different role.
3. BFSU authorized website publication of its 6 October 2026 poster and all 11 portrait crops with the members’ consent. The published originals are in `public/committee/`. Keep the source links in the roster. For future appointments, verify publication rights, credits and member consent before moving new files into `public/`. Preserve the archive.

## 7. Societies and logos
Drop an official logo into `public/images/logos/` (WebP, about 480 px wide) and set `logo` in `societiesData.js`; until then a lettered mark is shown. Add a social URL only after opening it yourself; `null` hides it. Items with `needsConfirmation: true` are hidden.

## 8. Facts that need an official source
Dean, Heads, dates and degree figures come from uom.lk (list in `research/` of the handoff bundle). If two university pages disagree (e.g. Director of Undergraduate Studies), leave the name out until the UGS Office confirms.
