# Missing Content, Open Questions and Image Permissions

Nothing below blocks development or the preview deployment. Items are hidden or shown neutrally until resolved.

## A. Needs the owner / admins
| # | Item | Current behaviour | Who can resolve |
|---|---|---|---|
| 1 | Confirm `bfsu.uom@gmail.com` as the public address | Published on `/contact` | BFSU committee |
| 2 | **New committee poster** (2026 poster is outdated per owner) | Old poster shown with "new poster coming" note; no names stored | BFSU committee |
| 3 | 10th-anniversary **celebration** dates | "Celebration details coming soon"; only the statutory 8 Feb 2027 date and countdown shown | Dean's Office / BFSU |
| 4 | Date and photos of Abhimantra 2026 | Shown as "Late 2026 · exact date to be confirmed" | BPMSS Batch 23 / Dr. Amali Wijekoon |
| 5 | CBA Forum 2026 photos and posters (cbaforum.lk returned HTTP 500 on 7 Dec 2026) | Text-only entry with links | SOBA, info@cbaforum.lk |
| 6 | **FinQuest**: no public record found | **Not shown anywhere** | FSS, info@finnovatesummit.lk |
| 7 | SOBA and BPMSS official logos | Lettered marks (SO / BP) | SOBA, BPMSS |
| 8 | SOBA, FSS, BPMSS Facebook / LinkedIn / Instagram URLs | Not shown (only verified YouTube / forum / site links) | Each society |
| 9 | SOBA Senior Advisor full name (handbook truncated "Dr. I...") | Hidden | SOBA |
| 10 | Director of Undergraduate Studies: uom.lk lists two different people | No name published; note on `/resources` | UGS Office, L-Block 2nd floor |
| 11 | Assistant Registrar (seen only on the unverified dev site) | Not published | Dean's Office |
| 12 | 2nd Dean's exact term (2020-2023) | Shown as "2020 - 2023" with a note | University Council records |
| 13 | ICBR 2026 (9th) exact dates and call for papers | Mentioned without dates | Business Research Unit |
| 14 | BFSU Cricket Match 2025 / Kodu Heena exact dates and any 2026 editions | Existing text unchanged, dates "to be confirmed" | BFSU |
| 15 | Instagram / YouTube accounts for BFSU (if any) | Not shown | BFSU |
| 16 | Event categories I assigned to the six original events (Social, Community Service, Sports, Cultural, Community) | Used by the Category filter | BFSU editor to approve wording |

## B. Image permissions
| File | Used on | Source | Status |
|---|---|---|---|
| `campus/fob-building.webp` | Home (Faculty), replaces AI-generated image | uom.lk/business | **Pending**: ask Dean's Office, dean-fob@uom.lk |
| `campus/fob-students.webp` | About | uom.lk/business | **Pending** (same) |
| `campus/fob-batch17.webp` | Home band, `/10-years` | uom.lk/business | **Pending** (same) |
| `events/adcon-2021-champions.webp`, `events/sahas-roo-2017.webp` | Events | uom.lk/business | **Pending** (same) |
| Department logos `logos/dept-*.webp`, `logos/fob.webp` | Academics pages (`fob.webp` unused) | uom.lk | **Pending**: © departments, shown for identification |
| `events/finnovate-summit-2026.webp`, `logos/fss.webp`, `logos/finnovate-*.webp` | Event, Societies (fss only on site) | finnovatesummit.lk | **Pending**: FSS |
| `events/sobha-26-thumb.jpg` | Event poster for video | YouTube @SocietyofBusinessAnalytics | **Pending**: SOBA (embed itself is permitted) |
| `events/abhimantra-2026-thumb.jpg` | Event | YouTube; creators Poorna Lakshan & Koopika Puwaneshwaran | **Pending**: BPMSS; credit shown |
| `events/icbr-2025-thumb.jpg` | Event | YouTube @BRU-UOM | **Pending**: BRU |
| `hero.webp`, `logo.png`, Colours 2025 photos, Hanthana photo, committee poster | Various | BFSU | Owned / already published |
| CFA affiliation press photo, CBA Forum photos | **Not used** | LMD / Daily FT / Facebook | Restricted: not included |

Every image from a third party carries a visible credit line. To remove one: set `cover: null` (events) or edit the component (`WelcomeSection`, `AboutUs`, `AnniversarySection`, `TenYearsPage`).

## C. Data hygiene
- Do not import anything from `bfsu-web-git-dev-bfsu.vercel.app` (public staging site with internal notes). Lock it down.
- Career listings were verified on 7 Dec 2026; two portals (SLTC board, XpressJobs) block automated checks (HTTP 403) and were confirmed from the research notes, so open them yourself when re-verifying. The MAS advert shows two deadlines (10 Dec in the advert text, 29 Dec on the portal header); the earlier one is used.
