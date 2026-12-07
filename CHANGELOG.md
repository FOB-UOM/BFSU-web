# Changelog

## V2: Faculty portal expansion (unreleased)

### Added
- **Academics**: `/academics` (programme facts, specialisation comparison table) and `/academics/ds|im|mot` (focus areas, minors, postgraduate programmes, CFA affiliation, heads, official links, resources, society).
- **Societies** `/societies`: BFSU, SOBA, FSS, BPMSS, Business Research Unit and seven university partner clubs, with verified links only. Flagships: SOBHA, CBA Forum, Finnovate, FinChron, Abhimantra, Capital Market Video Series.
- **Career Hub** `/careers`: 24 verified listings + 2 scholarships; BA/BPM/FSM and type filters; automatic expiry in Sri Lanka time; urgency badges; last-verified dates; 16 permanent portals.
- **Student resources** `/resources`: 31 links filterable by department, intake and type; counsellor and UGS contacts.
- **10 years** `/10-years` + Home band: verified timeline 1998-2027, four Deans, live day count to 8 Feb 2027.
- **News & events**: department, society, category and year filters (URL-persisted); event date vs published date shown separately; sources list; image credits; privacy-friendly YouTube embeds; 13 new verified items alongside all existing ones.
- Home: hero with portal doors, departments ledger, careers teaser, societies, authentic faculty photo.
- Navbar "More" menu; footer links and independence disclaimer.
- `npm run validate` extended (dates, URLs, filters, permissions warnings); 11 unit tests; `qa/` Playwright + axe scripts.

### Changed
- Contact page: direct email, copy button, social links, faculty and society contacts, feedback form link.
- About: committee shown as the poster only (no names or profile cards in code); `pendingUpdate` notice for the owner-flagged outdated poster.
- Artificial faculty image replaced by an authentic photograph.
- CSP tightened (no Cloudflare; YouTube-nocookie only); `form-action 'none'`.
- Existing 6 events and 3 news items keep their text unchanged; they only gained `department`, `society` and (events) `category` fields.

### Removed
- Resend/Turnstile contact backend, its API routes, tests, validation code and env example. The site now needs zero secrets.
