# Missing Information & Manual Retrieval Checklist

**Audit Date:** December 7, 2026  
**Policy:** We did **not** fabricate any missing facts or bypass social media login walls. The items below require manual access by a logged-in BFSU/society administrator or confirmation with the Faculty of Business Dean's Office.

---

## 1. Login-Walled Social Media Accounts & Posts to Retrieve Manually

| Target | Known URL / Contact | What to Retrieve Manually |
| :--- | :--- | :--- |
| **BFSU Official Facebook** | `https://www.facebook.com/BfacMora` | 1. Confirm whether any newer 2026/2027 committee poster supersedes `committee_post.jpg`.<br>2. Retrieve exact dates and high-res photos for **BFSU Cricket Match 2025** (and check if a **2026 edition** occurred).<br>3. Retrieve high-res photos from **Hanthana Trip Batch 24** (`https://www.facebook.com/share/p/1DW9LVobGK/`), **Sarasavi Panhinda 2025** (`https://www.facebook.com/share/p/1Ap6F9neTS/`), **Wasath Hiru Mangalyaya 2025** (`https://www.facebook.com/share/p/1B9HzirGrd/`), and **Iced Coffee Dansala 2025** (`https://www.facebook.com/share/p/1GkgHs59Dv/`).<br>4. Confirm if **Wasath Hiru Mangalyaya 2026** or **Kodu Heena** exact dates exist. |
| **BFSU Official LinkedIn** | `https://www.linkedin.com/company/business-faculty-students-union-university-of-moratuwa/` | Cross-check 2026 union announcements, industry visits, and student achievements not mirrored on Facebook. Confirm whether BFSU has an official Instagram or YouTube channel. |
| **Faculty of Business Official Facebook** | `https://www.facebook.com/business.mrt` | 2026 Dean transition photos (Prof. G.N. Kuruppu), Batch 20 FSM graduation photos, industry visits, and any 10th-anniversary teasers. |
| **Dept. of MOT Official Facebook** | `https://www.facebook.com/uom.mot.mba/` | Recent MOT/BPM announcements, ERP/IFS workshop photos, and MBA in MOT updates. |
| **CBA Forum (SOBA) Socials** | FB: `https://www.facebook.com/CBAForumlk`<br>LI: `https://www.linkedin.com/company/cbaforum`<br>Post URN: `urn:li:activity:7505118709766729728`<br>Email: `info@cbaforum.lk` | 1. High-resolution Oct 27, 2026 event photos & speaker posters (`cbaforum.lk` returned HTTP 500 on Dec 7, 2026).<br>2. Working CBAF Instagram handle (website linked to bare `instagram.com/`). |
| **SOBA Official Socials & Brand Kit** | Contact via `info@cbaforum.lk` or `@SocietyofBusinessAnalytics` YouTube | 1. Official **SOBA Facebook, LinkedIn, and Instagram** URLs.<br>2. Official **SOBA vector/PNG logo**.<br>3. 2026 SOBA ExCo roster, Senior Advisor full name (2025 handbook truncated as "Dr. I..."), and **SOBHA '26** official poster/photos. |
| **Finance Students' Society (FSS) Socials & FinQuest** | Contact via `info@finnovatesummit.lk` / `hello@finnovatesummit.lk` | 1. Official **FSS Facebook, LinkedIn, and Instagram** URLs.<br>2. **Verify "FinQuest"**: exhaustive public searches returned no UoM FSS record — confirm dates, format, and posters directly from FSS.<br>3. **Finnovate Summit 2026 & FinChron 2026** winner names and event photos.<br>4. 2026 FSS ExCo roster. |
| **BPM Students' Society (BPMSS) Socials & Brand Kit** | Contact via Dr. (Ms.) Amali Wijekoon (`amaliw@uom.lk`) or Batch 23 coordinators | 1. Official **BPMSS Facebook, LinkedIn, Instagram, and YouTube** URLs.<br>2. Official **BPMSS vector/PNG logo**.<br>3. **Exact event date, venue, and recap photos of Abhimantra 2026**.<br>4. 2026 BPMSS ExCo roster and IFS/ERP workshop photos. |

---

## 2. Administrative & Data Confirmations Needed Before Production Deploy

- [ ] **BFSU Public Contact Email:** Confirm whether `bfsu.uom@gmail.com` (from `IMPLEMENTATION_GUIDE.md`) should be published as the direct email with Copy-Email button on `/contact`.
- [ ] **Committee Member Name Spelling:** On the original 2026 poster (`committee_post.jpg`), the Sinhala text reads **"ලසිත රණවීර" (Lasitha Ranaweera)**, whereas `committeeData.js` had `"Lakshitha Ranaweera"`. Confirm the exact English spelling with the committee.
- [ ] **Director of Undergraduate Studies Discrepancy:** `uom.lk/business-faculty-staff` lists **Prof. D.M. Mudalige** (`dugs-fob@uom.lk`), whereas `uom.lk/business/undergraduate-studies` lists **Dr. (Ms.) Harishani Liyanage** (`dugs-bus@uom.lk`). Confirm the current incumbent with the UGS Office (2nd Floor, L-Block).
- [ ] **Assistant Registrar Confirmation:** Confirm whether Ms. G.N. Pushpa Mallika (`ar-fob@uom.lk`, Ext. 6502 — seen only on the unverified dev deployment) is the current Assistant Registrar.
- [ ] **2nd Dean Tenure Dates:** Confirm exact start/end months for Senior Prof. S.W.S.B. Dasanayaka (2020–2023) for the 10th Anniversary timeline.
- [ ] **ICBR 2026 (9th Edition) Exact Dates:** Confirm exact dates and call-for-papers/proceedings links with the Business Research Unit (BRU).
- [ ] **10th Anniversary Official Event Dates:** Confirm whether BFSU/Dean's Office has fixed dates for 10th Anniversary celebrations (statutory anniversary is verified as **February 8, 2027**).
- [ ] **Institutional Photo Clearance:** Request brief written clearance from the FoB Dean's Office (`dean-fob@uom.lk`) to reuse `uom-fob-building.jpg`, `uom-fob-batch17.jpg`, and department logos from `uom.lk/business`, OR shoot fresh daylight campus photos with the BFSU Editorial Team.
- [ ] **Staging Site Lockdown:** Restrict access and add `X-Robots-Tag: noindex` to `https://bfsu-web-git-dev-bfsu.vercel.app/` so internal Notion notes and dummy events are de-indexed.
