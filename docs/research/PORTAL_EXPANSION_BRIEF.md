# BFSU Portal Expansion Brief (Claude Implementation Handoff)

**Date:** December 7, 2026  
**Target Site:** `https://bfsu-uom.lk/` — Business Faculty Students' Union (BFSU), Faculty of Business, University of Moratuwa, Sri Lanka  
**Baseline Branch:** `feat/theme-contact-anniversary` (included in `website-source/`)  
**Architecture Constraint:** Keep existing **React 19 + Vite 8 + Tailwind CSS 3 + React Router 7 + Vercel** static/SPA stack. **No WordPress, no new hosting, no paid services, no databases.**

---

## 1. Executive Summary & Mission

Expand the existing BFSU website (currently 5 pages: `/`, `/about`, `/news`, `/events`, `/contact`) into a comprehensive, student-managed **Faculty of Business Portal** ahead of the faculty's statutory **10th Anniversary (February 8, 2027 — 10 years since Gazette Extraordinary No. 2005/12)**.

All content must remain **100% static/file-driven** inside `src/data/` (plain JS/JSON data modules validated by `npm run validate`), preserving the existing Light / Dark / System theme engine, multilingual Sinhala/Tamil/English safe rendering (`RichContent`), accessibility standards, and zero-vulnerability dependency posture.

---

## 2. Architecture & Technical Requirements

### Preserve from Baseline (`feat/theme-contact-anniversary`)
- **Theme System:** Preserve Light, Dark, and System themes (`src/context/ThemeContext.jsx`, `public/theme-init.js`, CSS variables in `src/index.css`, `ThemeToggle.jsx`). Dark mode retains the obsidian + gold identity.
- **Content Layer & Validation:** Keep plain-data modules in `src/data/` with `reviewed: true` gating and `scripts/validate-content.mjs` (`npm run validate`, `npm test`, `npm run check`). Extend validation scripts to validate new data files (departments, societies, career opportunities).
- **Safe Rendering & i18n:** No `dangerouslySetInnerHTML`. Preserve all existing Sinhala, Tamil, and English text in `eventsData.js` and `newsData.js` character-for-character.
- **Performance & Security:** Self-hosted Outfit font, WebP imagery, security headers in `vercel.json`, `prefers-reduced-motion` support, skip-to-content link, route-change focus handling.

### Required Functional Expansions

#### A. Replace Contact Form with Direct Contact Experience (`/contact`)
- **Remove** the Resend/Turnstile serverless contact form (`api/contact.js`, `api/_lib/contact-core.js`, `src/components/Turnstile.jsx`, `src/utils/contactValidation.js`) so the site requires **zero backend env vars, zero third-party email APIs, and zero CAPTCHA keys**.
- **Replace** with:
  1. **Direct Email Card** with `mailto:` link + **one-click Copy Email button** (with accessible "Copied!" toast/state). Default union email from baseline `IMPLEMENTATION_GUIDE.md` is `bfsu.uom@gmail.com` — store in `siteConfig.contact.email` so editors can confirm/update in one place.
  2. **Official Social Channels** (BFSU Facebook `https://www.facebook.com/BfacMora`, BFSU LinkedIn `https://www.linkedin.com/company/business-faculty-students-union-university-of-moratuwa/`, Faculty Facebook `https://www.facebook.com/business.mrt`).
  3. **Direct Society & Faculty Contacts** (SOBA/CBAF `info@cbaforum.lk`, FSS/Finnovate `info@finnovatesummit.lk`, Dean's Office `dean-fob@uom.lk` / `+94 11 2640260`, UGS Division).
  4. **Existing Student Feedback Form CTA** (`https://forms.gle/uPNxwgi6P3wp8HAA8`).

#### B. Department-Specific Pages (`/academics` + `/academics/ds`, `/academics/im`, `/academics/mot`)
Build an Academics overview and dedicated pages for all three departments using `content-ready/departments.json` and `content-ready/academic_resources.json`:
1. **Department of Decision Sciences (DS)** — BBSc (Hons) in **Business Analytics (BA)**; Minors: *Quantitative Finance (QF)* & *Enterprise Systems (ES)*; Postgraduate: *Master of Business Analytics (MBAn)*, MPhil/PhD; Head: Dr. (Ms.) S.D. Perera.
2. **Department of Industrial Management (IM)** — BBSc (Hons) in **Financial Services Management (FSM)**; *CFA Institute University Affiliation Program*; Entrepreneurship Clinic; MPhil/PhD; Head: Prof. G.D. Samarasinghe.
3. **Department of Management of Technology (MOT)** — BBSc (Hons) in **Business Process Management (BPM)**; Minor: *Enterprise Resource Planning (ERP)*; Postgraduate: *MBA in Management of Technology*, *MBA in Entrepreneurship*, MPhil/PhD; Head: Dr. K.M.S. Senevirathne.
- Include **Intake-labelled Curriculum & Handbook downloads** (Intakes 2018–2020, Intake 2021–2024, Intake 2025 Onwards), **Semester 3 Stream Comparison** (BA vs. BPM vs. FSM), and official UoM links.

#### C. Society Directory (`/societies`)
Build a structured directory from `content-ready/societies.json`:
- **Core Four Organizations:**
  1. **Business Faculty Students' Union (BFSU)** — Statutory union (By-Law No. 21).
  2. **Society of Business Analytics (SOBA)** — Dept. of DS (flagship: CBA Forum, SOBHA).
  3. **Finance Students' Society (FSS)** — Dept. of IM (flagship: Finnovate Summit, FinChron, Capital Market Video Series). *Note: Use official name "Finance Students' Society (FSS)", NOT "FSMSS".*
  4. **BPM Students' Society (BPMSS)** — Dept. of MOT (flagship: Abhimantra).
- **Faculty Academic Arm:** Business Research Unit (BRU) & ICBR.
- **UoM Partner Clubs for Business Students:** AIESEC UoM, Rotaract Club of UoM (*Are You Ready?*), Entrepreneurship Society, Gavel Club, IEEE Student Branch, Mora Spirit, Physical Education Division.
- Show official logos (where verified in `assets/logos/`), Senior Advisors, flagship initiatives, sponsorship/contact emails, and verified social links.

#### D. Filterable News & Events (`/news` and `/events`)
- Upgrade `/news` and `/events` with client-side **filtering by Department (Faculty-wide, DS, IM, MOT), Society (BFSU, SOBA, FSS, BPMSS, BRU), Category, and Year (2017–2026)**.
- **Strictly separate Event Date from Publication Date** on event cards and detail views.
- Preserve all 6 existing historical events (`hanthana-trip-batch-24`, `sarasavi-panhida-2025`, `bfsu-cricket-match-2025`, `kodu-heena`, `wasath-hiru-mangalyaya-2025`, `iced-coffee-dansala-2025`) and 3 existing news items (`colours-award-winners-2025`, `urgent-safety-alert`, `student-feedback-form`) while integrating verified 2026 events (CBA Forum 2026, Finnovate Summit 2026 & FinChron 2026, SOBHA '26, Abhimantra 2026, Batch 20 FSM Graduation, Dean Prof. Kuruppu Appointment, ICBR 2025/2026, Capital Market Video Series).
- Support responsive YouTube embeds for verified public recordings (`SOBHA '26`, `Abhimantra 2026`, `ICBR 2025`, `Capital Market Series`).

#### E. Career Hub with Automatic Vacancy Expiry (`/careers`)
- Driven directly by `CAREER_OPPORTUNITIES.json` (placed in `src/data/careerOpportunities.json`).
- **Automatic Expiry Logic (Client-Side, Zero Backend):**
  - Compare `closingDate` (`YYYY-MM-DD`, end-of-day `23:59:59+05:30` Sri Lanka Time) against the user's current date.
  - Automatically hide expired vacancies from the active list (with optional toggle or subtle count of recently closed opportunities, or strictly active-only by default).
  - Show urgency badges (e.g., "Closes in 3 days" for deadlines within 5 days) and display `verifiedDate` clearly on every card.
- **Filterable by Track:** `All`, `BA` (Business Analytics), `BPM` (Business Process Management), `FSM` (Financial Services Management), plus Role Type (`Internship`, `Management Trainee`, `Graduate / Entry-Level`) and Location.
- **Permanent Career Resource Directory:** Always visible even when specific listings expire — UoM CGU (`uom.lk/cgu`), *Are You Ready?* Career Fair, CFA Institute University Affiliation Scholarships, UoM EAP International Scholarships (`uom.lk/eap/news-students`), and direct Sri Lankan corporate career portals (HSBC, Dialog, MAS, JKH, KPMG, LSEG, WSO2, IFS, Seylan, RDB, TopJobs, XpressJobs, ITPro.lk, Intern.lk).

#### F. Student Resource Directory (`/resources`)
- Centralize verified daily student utilities from `content-ready/academic_resources.json`:
  - FoB Hall Reservation System (`https://www.uomba.net/admin/semesters`)
  - UGS Portal & Live Timetables (`https://uom.lk/business/undergraduate-studies`)
  - Academic Calendar (`https://uom.lk/business/undergraduate-studies/academic-calendar`)
  - UoM Moodle (`https://online.uom.lk`) & LearnOrg LMS (`https://lms.uom.lk`)
  - Library Business & Management Journals (`https://uom.lk/lib/business-management`) & Digital Library (`https://dl.lib.uom.lk/`)
  - UoM Open Learning (`https://open.uom.lk/`)
  - Student Welfare, Student Counsellors directory, Campus Safety Alerts, By-Law No. 14 of 2025, March 2025 Academic Guidelines, Intake 2025 Performance Criteria.

#### G. Faculty 10th Anniversary Hub (`/10-years` + Home Band)
- Grounded in verified legal and university chronology:
  - **1998:** Dept. of MOT founded under Faculty of Engineering.
  - **Feb 8, 2017:** Faculty of Business legally established via Gazette Extraordinary No. 2005/12.
  - **Feb 21, 2017:** Prof. N.D. Gunawardena appointed 1st (Founding) Dean.
  - **Sep 2017:** Inaugural Batch 17 (100 students) admitted.
  - **2017–2026:** 4 Deans (Prof. N.D. Gunawardena, Senior Prof. S.W.S.B. Dasanayaka, Prof. G.D. Samarasinghe, Prof. G.N. Kuruppu), CFA Institute Affiliation (Feb 2024), FSS inauguration (Jan–Feb 2025), First FSM Cohort graduation (Feb 2026).
  - **Feb 8, 2027:** Statutory 10th Anniversary milestone.
- Keep `siteConfig.anniversary` configurable so BFSU can keep "Coming soon" for official celebration event dates while displaying the verified statutory 10th-anniversary timeline and countdown to February 8, 2027.

#### H. Committee Display (`/about`)
- **Replace individual committee profile cards** with the **original 2026 BFSU Committee Announcement Poster** (`assets/committee/bfsu-committee-2026-poster.jpg`, already present in `public/images/committee_post.jpg`) alongside a clean, accessible text table of verified names and roles (for screen readers & SEO).
- **Important Correction Verified from Original Poster:**
  - `Warsha Joolige` is **Assistant Secretary** (උප ලේකම්).
  - `Poorna Lakshan` is **Co-Editor** (සම-සංස්කාරක).
  - `Lasitha Ranaweera` (ලසිත රණවීර on poster — previously misspelled as "Lakshitha Ranaweera" in `committeeData.js`; confirm with committee).

#### I. Replace Artificial Campus Imagery
- **Delete/Replace** `public/images/faculty.webp` (confirmed AI-generated glass building) with the authentic Faculty of Business building photograph `assets/campus/uom-fob-building.jpg` (converted to optimized `.webp`) sourced from `https://uom.lk/business` (subject to institutional credit & clearance noted in `ASSET_REGISTER.md`).

---

## 3. Staging & Data Hygiene Warnings (Critical)

1. **Public Staging Leak:** Gemini's audit discovered `https://bfsu-web-git-dev-bfsu.vercel.app/` is publicly indexed with internal Notion notes and placeholder alumni/committee data. Do **not** import any content from that dev deployment.
2. **Verify Before Publishing:** Check `MISSING_INFO_CHECKLIST.md` for items requiring manual confirmation from BFSU/society admins (e.g., UGS Director Dr. Harishani Liyanage vs. Prof. D.M. Mudalige, FinQuest details, SOBA/BPMSS logos & social URLs).

---

## 4. Bundle Map

| Path | Purpose |
| :--- | :--- |
| `PORTAL_EXPANSION_BRIEF.md` | This architectural and implementation handoff guide |
| `CONTENT_INVENTORY.md` | Full catalog of existing + new verified content mapped to routes |
| `ASSET_REGISTER.md` | Authentic visual assets inventory, source URLs, credits, reuse permissions |
| `CAREER_OPPORTUNITIES.json` | Schema-ready active Dec 2026 vacancies + permanent career resources |
| `MISSING_INFO_CHECKLIST.md` | Login-gated social posts, missing logos/links, and items for manual retrieval |
| `research/` | Original Gemini research report + verified source directory |
| `content-ready/` | Clean JSON datasets for departments, societies, events/news, resources, committee |
| `assets/` | Authentic campus photos, logos, 2026 committee poster, and event media |
| `screenshots/` | Current `feat/theme-contact-anniversary` website screenshots |
| `website-source/` | Clean snapshot of `D:\CODING\BFSU-web` on `feat/theme-contact-anniversary` |
