# Content Inventory — BFSU Portal Expansion

**Audit Date:** December 7, 2026  
**Baseline Branch:** `feat/theme-contact-anniversary`  
**Structured Data Location:** `content-ready/` and `CAREER_OPPORTUNITIES.json`

---

## 1. Existing Website Content (Preserve 100%)

All existing content from `website-source/src/data/` must be preserved intact:

| Data File | Items | Preservation Notes |
| :--- | :--- | :--- |
| `siteConfig.js` | Union identity, Hero copy, Faculty & Union descriptions, 10th Anniversary banner config, BFSU Facebook (`facebook.com/BfacMora`) & LinkedIn (`linkedin.com/company/business-faculty-students-union-university-of-moratuwa/`) | Keep verified social links; replace `contact.subjects`/`limits` form config with direct email + copy-email config (`bfsu.uom@gmail.com` pending final confirmation). |
| `committeeData.js` | 2026 Academic Year Board of Officials (5) + Executive Members (6) | Cross-checked against original poster `committee_post.jpg`: add exact roles for Warsha Joolige (Assistant Secretary) and Poorna Lakshan (Co-Editor), and flag Lasitha vs. Lakshitha Ranaweera for confirmation. Display original poster instead of individual profile cards. |
| `eventsData.js` | 6 events: `hanthana-trip-batch-24` (2026-01-24), `sarasavi-panhida-2025` (2025-04-08 to 11, Sinhala & Tamil), `bfsu-cricket-match-2025`, `kodu-heena`, `wasath-hiru-mangalyaya-2025` (2025-05-01, Sinhala), `iced-coffee-dansala-2025` (2025-07-31, Sinhala) | Preserve all Sinhala, Tamil, and English text blocks character-for-character. Add metadata tags (`department`, `society`, `category`, `year`, `publishedDate`) for filtering. |
| `newsData.js` | 3 items: `colours-award-winners-2025`, `urgent-safety-alert` (2026-03-12), `student-feedback-form` | Preserve verbatim. Add `department`, `society`, and `publishedDate` fields. |
| `linksData.js` | Nav links, Quick Links (Academic Calendar, Time Tables, Library, Intake 2025 Curriculum PDF, Complaints & Feedback Form), Footer Resources | Expand into full Student Resource Directory while retaining all 5 existing verified URLs (including the direct Intake 2025 Curriculum PDF URL). |

---

## 2. New Verified Content Prepared for Portal Expansion

### A. Departments & Academic Programmes (`content-ready/departments.json`)
- **Faculty Overview:** BBSc (Hons) 4-year, 150-credit structure (Semesters 1–3 common foundation; Semesters 4–8 specialization; 8-credit Research Project; 6-credit Industrial Internship).
- **Department of Decision Sciences (DS):** Business Analytics (BA) specialization; Quantitative Finance (QF) & Enterprise Systems (ES) minors; Master of Business Analytics (MBAn), MPhil/PhD; Head: Dr. (Ms.) S.D. Perera.
- **Department of Industrial Management (IM):** Financial Services Management (FSM) specialization; CFA Institute University Affiliation Program; Entrepreneurship Clinic; MPhil/PhD; Head: Prof. G.D. Samarasinghe.
- **Department of Management of Technology (MOT):** Business Process Management (BPM) specialization; Enterprise Resource Planning (ERP) minor; MBA in MOT, MBA in Entrepreneurship, MPhil/PhD; Head: Dr. K.M.S. Senevirathne.
- **Faculty Leadership & Staff Contacts:** Dean Prof. (Ms.) G.N. Kuruppu (appointed Sep 15, 2026), BFQAC Director Prof. (Ms.) T.S. De Silva, Postgraduate Director Mr. C.M. Suwandaarachchi, Student Counsellors, UGS Instructional Support.

### B. Societies & Student Ecosystem (`content-ready/societies.json`)
- **4 Core Organizations:** BFSU (statutory union), SOBA (DS), Finance Students' Society / FSS (IM), BPM Students' Society / BPMSS (MOT).
- **1 Academic Research Arm:** Business Research Unit (BRU) & ICBR.
- **7 University-Wide Partner Clubs / Initiatives:** AIESEC UoM, Rotaract Club of UoM, Entrepreneurship Society, Gavel Club of UoM, IEEE Student Branch, Mora Spirit, Physical Education Division, plus SEBSA/IFS ERP CSR and CFA Society SL partnerships.

### C. 2026 & Historical News & Events (`content-ready/events_and_news.json`)
- **2026 Events & Announcements (Verified):**
  1. **Rescheduled Exam Timetable & Sem 2/4/6/8 Exam Schedules** (Dec 1, 2026 — UGS)
  2. **Colombo Business Analytics Forum (CBA Forum) 2026** (Event: Oct 27, 2026; Pub: Oct 13 & Oct 28, 2026 — SOBA)
  3. **Finnovate Summit 2026 & FinChron 2026** (Event: Oct 15, 2026 — FSS)
  4. **Capital Market Video Series 2026** (Episodes 05, 07, 08 on YouTube — FSS)
  5. **SOBHA '26** (Event: Sep 16, 2026 — SOBA; full YouTube recording)
  6. **Abhimantra 2026** (Late 2026 — BPMSS Batch 23; official YouTube title card)
  7. **Prof. (Mrs.) G.N. Kuruppu Appointed 4th Dean** (Sep 15, 2026 — UoM News)
  8. **Urgent Safety Alert** (Incident: Mar 12, 2026 — MSU/BFSU, preserved)
  9. **First FSM Cohort (Batch 20) Graduates** (Pub: Feb 16, 2026 — Dept. of IM)
  10. **Hanthana Trip – Batch 24** (Event: Jan 24, 2026 — BFSU, preserved)
  11. **Research Week 2026 & ICBR 2026** (Late 2026 — UoM / BRU)
- **Preserved Historical Milestones (2017–2025):**
  - ICBR 2025 (Dec 8, 2025), BFSU Cricket Match 2025, Colours Award Winners 2025, Sarasavi Panhinda 2025 (Apr 8–11, 2025), Wasath Hiru Mangalyaya 2025 (May 1, 2025), Iced Coffee Dansala 2025 (Jul 31, 2025), SOBHA '25, Kodu Heena, Are You Ready? 2025 (Mar 5, 2025), Bartleet Religare CSR (Mar 2025), IFS Customer Day CSR, CBA Forum 2024 (Aug 2024), CFA Affiliation (Feb 2024), ADCON 2021 Champions, FoB Code Slam (Apr 9–10, 2021), SLFJBE 2019 Champions, Sahas Roo (Dec 18, 2017).

### D. Academic & Student Resources (`content-ready/academic_resources.json`)
- 6 Core Faculty Portals
- 8 Daily Student Utilities (`uomba.net` Hall Reservation, Moodle, LearnOrg, Library Journals, Digital Library, Open Learning, CGU, EAP Scholarships)
- 7 Official Handbooks & Policy PDFs (2017, 2022, 2023 Handbooks; 2020 Prospectus; March 2025 Academic Guidelines; Nov 2025 Performance Criteria; By-Law No. 14 of 2025)
- 5 Official Curriculum PDFs (Intake 2025 Full Curriculum, Intake 2021 Onwards, Intakes 2018–2020 Rev. Dec 2024, Module Outlines, FSM Proposal)

### E. Career Hub (`CAREER_OPPORTUNITIES.json`)
- **15 Verified Fixed-Deadline Vacancies** closing between December 10 and December 31, 2026 (all verified December 7, 2026; mapped to `BA`, `BPM`, `FSM`).
- **9 Active Early-December 2026 Rolling Vacancies** (John Keells PLC, Seylan Bank, Hemas, Thyāga, DMS, LOLC Finance, Fintrex Finance, Process361, eBuilder, Oak Integrated Systems, DAPS Innovations, FinTech Hive, Amerck Care, Singer SL).
- **2 International Postgraduate Fellowships** (University of Macau 2027/28 Master's, HKPFS).
- **16 Permanent Career Resource & Employer Portal Links**.

---

## 3. Proposed Route Map

| Route | Page | Primary Data Source |
| :--- | :--- | :--- |
| `/` | Home (Hero, 10th Anniversary Band, Department Highlights, Latest News & Events, Quick Portal) | `siteConfig`, `departments`, `newsData`, `eventsData`, `linksData` |
| `/about` | About Faculty, Union, 4 Deans, Original 2026 Committee Poster & Accessible Roster | `siteConfig`, `committee_2026` |
| `/10-years` | 10th Anniversary Hub (2017–2027 Timeline, Feb 8 2027 Statutory Decennial, Milestones) | `siteConfig`, `departments` |
| `/academics` | Academics Overview + Semester 3 Stream Comparator | `departments`, `academic_resources` |
| `/academics/:dept` | Department Detail (`/academics/ds`, `/academics/im`, `/academics/mot`) | `departments`, `academic_resources` |
| `/societies` | Core Societies (BFSU, SOBA, FSS, BPMSS), BRU & UoM Partner Clubs | `societies` |
| `/news` & `/news/:slug` | Filterable News & Announcements | `events_and_news` |
| `/events` & `/events/:slug` | Filterable Events Archive (2017–2026) with Event vs. Published Dates | `events_and_news` |
| `/careers` | Career Hub with Automatic Expiry + Permanent Employer & CGU Resources | `CAREER_OPPORTUNITIES.json` |
| `/resources` | Student Resource Directory, Handbooks, Curricula, Welfare & Counsellors | `academic_resources` |
| `/contact` | Direct Email + Copy-Email + Official Socials + Feedback Form (No Backend Form) | `siteConfig`, `societies` |
