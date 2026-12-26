// ─────────────────────────────────────────────────────────────────────────────
// EVENTS — edit this file to add, change or remove events.
// Full instructions: CONTENT_UPDATE_GUIDE.md
//
// RULES
//  • slug       : lowercase-with-dashes, unique, never change once published (it is the URL).
//  • status     : "upcoming" | "completed" | "archive".  Upcoming events appear first and get the "Upcoming" tab.
//  • isoDate    : "YYYY-MM-DD" or null (never guess).  isoEndDate: optional, for multi-day events.
//  • icon       : one of the keys in src/utils/iconKeys.js.
//  • cover      : "/images/events/xyz.webp" or null.  gallery: array of image paths.
//  • blocks     : article body. Sinhala / Tamil / English text can be mixed freely, the
//                 language of each block is detected automatically for correct fonts.
//  • source     : { platform: "facebook" | "linkedin" | "other", url: "https://…" } or null.
//  • reviewed   : MUST be true to appear on the site (see CONTENT_UPDATE_GUIDE.md).
//  • showOnHome : false hides it from the Home preview.
//  • department : "Faculty-wide" | "DS" | "IM" | "MOT"      (filter on /events)
//  • society    : "BFSU" | "SOBA" | "FSS" | "BPMSS" | "BRU" | other text
//  • category   : short label, reused across items so the filter stays tidy.
//  • isoDate is the EVENT date. publishedDate is when it was announced/recorded. Never mix them.
//  • dateLabel  : text shown instead of a date when the exact day is unknown (e.g. "Late 2026"). year: used for the Year filter when isoDate is null.
//  • coverCredit / coverStatus : credit line, and "owned" | "pending" (permission still to be confirmed).
//  • youtubeIds : array of public YouTube video IDs, linked externally with matching labels in sources.
//  • sources    : [{ label, url }] extra links shown under the article.
// Do NOT import anything in this file. It must stay plain data.
// ─────────────────────────────────────────────────────────────────────────────

export const eventsData =
[
    {
        "slug": "icbr-2026",
        "department": "Faculty-wide",
        "society": "BRU",
        "category": "Conference",
        "title": "9th International Conference on Business Research (ICBR 2026)",
        "isoDate": "2026-11-25",
        "isoEndDate": "2026-11-26",
        "publishedDate": "2026-12-01",
        "status": "completed",
        "location": "Faculty of Business, University of Moratuwa",
        "summary": "The Business Research Unit’s two-day programme included workshops on responsible AI, interdisciplinary work and mixed methods. The main conference was on 26 November.",
        "icon": "book",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The Business Research Unit’s two-day programme included workshops on responsible AI, interdisciplinary work and mixed methods. The main conference was on 26 November."
            },
            {
                "type": "paragraph",
                "text": "The Faculty credited student volunteers for their work on the programme. The two days brought researchers together to discuss how a digital economy can support development."
            }
        ],
        "sources": [
            {
                "label": "Ninth International Conference on Business Research",
                "url": "https://www.facebook.com/business.mrt/posts/pfbid036Lp2tpZgF3GEEW7e6f8HK2KFyfgyLyqid6abZMBFFvkryaiPAypyiqqHZuGt9dol"
            },
            {
                "label": "ICBR · programme",
                "url": "https://icbr.uom.lk/"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false,
        "year": 2026
    },
    {
        "slug": "batch-26-inauguration-2026",
        "department": "Faculty-wide",
        "society": "BFSU",
        "category": "Inauguration",
        "title": "Batch 26 Inauguration & Welcome Activities",
        "isoDate": "2026-11-06",
        "publishedDate": "2026-11-07",
        "status": "completed",
        "location": "Auditorium 2, Faculty of Business, University of Moratuwa",
        "summary": "The Faculty welcomed 150 new undergraduates to Auditorium 2. BFSU shared a welcome in Sinhala and Tamil for the incoming batch.",
        "icon": "users",
        "cover": "/images/campus/batch26-welcome.webp",
        "coverCredit": "Business Faculty Students' Union (BFSU), University of Moratuwa",
        "coverStatus": "owned",
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The Faculty welcomed 150 new undergraduates to Auditorium 2. BFSU shared a welcome in Sinhala and Tamil for the incoming batch."
            },
            {
                "type": "paragraph",
                "text": "The Faculty ceremony began at 9 am on 6 November. On the same day, BFSU welcomed Batch 26 in Sinhala and Tamil. The Faculty published its report the following day."
            }
        ],
        "sources": [
            {
                "label": "Inauguration of the 2026 intake",
                "url": "https://www.facebook.com/business.mrt/posts/pfbid02KLPU57uSCg9dhBHrKg2JfwvJm9fHVSgNGt5e2HVc4MyBMmrPFt6HNoZ4KfBepSfgl"
            },
            {
                "label": "Batch 26 greeting",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid02YMaNAZtysuAm7iNJEEkcGRGGLGqref4LMVpNHBizxMtva5ABdrdEyor3Teze2abHl"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true,
        "isoEndDate": null,
        "year": 2026
    },
    {
        "slug": "nedp-phase-3-2026",
        "department": "IM",
        "society": "Faculty of Business",
        "category": "Industry Programme",
        "title": "NEDP Phase 3 Certificate Awarding Ceremony",
        "isoDate": "2026-10-10",
        "publishedDate": "2026-10-21",
        "status": "completed",
        "location": "Auditorium 02, Faculty of Business, University of Moratuwa",
        "summary": "The Faculty awarded certificates to 62 participants after 12 sessions and two workshops.",
        "icon": "graduationCap",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The Faculty awarded certificates to 62 participants after 12 sessions and two workshops."
            },
            {
                "type": "paragraph",
                "text": "The Department of Industrial Management worked with Union Bank and the National Innovation Agency on this phase. Participants gathered in Auditorium 02 for the ceremony on 10 October."
            }
        ],
        "sources": [
            {
                "label": "Entrepreneurship programme • Phase 3",
                "url": "https://www.facebook.com/business.mrt/posts/pfbid03RTKTbYDyx4jYfTD6bE3stSoeQVdeUab2n4zBw7FZbfbsfAwVoSjp9ZCe8KeSNmCl"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false,
        "isoEndDate": null,
        "year": 2026
    },
    {
        "slug": "cba-forum-2026",
        "department": "DS",
        "society": "SOBA",
        "category": "National Forum",
        "title": "Colombo Business Analytics Forum (CBA Forum) 2026",
        "isoDate": "2026-10-27",
        "publishedDate": null,
        "status": "completed",
        "location": "The Pavilion at the Edge, Waters Edge",
        "summary": "At Waters Edge, the forum explored how organisations can measure the return on their investment in AI.",
        "icon": "sparkles",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The Society of Business Analytics and the Department of Decision Sciences brought students and industry practitioners together for the third Colombo Business Analytics Forum."
            },
            {
                "type": "paragraph",
                "text": "At Waters Edge, the forum explored how organisations can measure the return on their investment in AI."
            }
        ],
        "sources": [
            {
                "label": "Faculty · updates",
                "url": "https://lk.linkedin.com/company/business-mrt"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true,
        "isoEndDate": null,
        "year": 2026
    },
    {
        "slug": "finnovate-summit-and-finchron-2026",
        "department": "IM",
        "society": "FSS",
        "category": "National Forum",
        "title": "Finnovate Summit 2026 & FinChron 2026",
        "isoDate": "2026-10-15",
        "publishedDate": null,
        "status": "completed",
        "location": "Rubert Peiries Auditorium (Main Auditorium), University of Moratuwa",
        "summary": "The Finance Students’ Society brought students and finance professionals together. FinChron participants presented and defended finance research ideas in short sessions.",
        "icon": "trophy",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The Finance Students’ Society brought students and finance professionals together. FinChron participants presented and defended finance research ideas in short sessions."
            },
            {
                "type": "paragraph",
                "text": "The organisers reported 400 delegates at the first summit in the University’s main auditorium. A separate quiz, FinQuest, brought school teams into the programme."
            }
        ],
        "sources": [
            {
                "label": "Finnovate Summit 2026",
                "url": "https://finnovatesummit.lk/"
            },
            {
                "label": "Industrial Management · updates",
                "url": "https://lk.linkedin.com/company/department-of-industrial-management"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true,
        "isoEndDate": null,
        "year": 2026
    },
    {
        "slug": "sobha-26",
        "department": "DS",
        "society": "SOBA",
        "category": "Cultural",
        "title": "SOBHA '26",
        "isoDate": "2026-09-16",
        "publishedDate": null,
        "status": "completed",
        "location": "University of Moratuwa",
        "summary": "The Society of Business Analytics held SOBHA on 16 September. Watch the evening in full or go straight to the drama performance.",
        "icon": "sparkles",
        "cover": null,
        "gallery": [],
        "youtubeIds": [
            "NnEjv0584XM",
            "xS_JkaRCdCg"
        ],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The Society of Business Analytics held SOBHA on 16 September. Watch the evening in full or go straight to the drama performance."
            }
        ],
        "sources": [
            {
                "label": "Full event · 3 h 43 min",
                "url": "https://www.youtube.com/watch?v=NnEjv0584XM"
            },
            {
                "label": "Drama performance · 56 min",
                "url": "https://www.youtube.com/watch?v=xS_JkaRCdCg"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true,
        "isoEndDate": null,
        "year": 2026
    },
    {
        "slug": "abhimantra-2026",
        "department": "MOT",
        "society": "BPMSS",
        "category": "Flagship Event",
        "title": "Abhimanthra 2026",
        "aftermovie": "https://drive.google.com/file/d/1KxsYzYqMDcMbpw8Tqw0nTifkP2F2PUtc/view?usp=sharing",
        "isoDate": "2026-10-12",
        "publishedDate": null,
        "year": 2026,
        "status": "completed",
        "location": "Sumanadasa Courtyard",
        "summary": "BPM Students’ Society hosted its third consecutive talent showcase at Sumanadasa Courtyard. BPM undergraduates shared performances and creative work.",
        "icon": "sparkles",
        "cover": null,
        "gallery": [],
        "youtubeIds": [
            "48QsKd2YLO4"
        ],
        "blocks": [
            {
                "type": "paragraph",
                "text": "BPM Students’ Society hosted its third consecutive talent showcase at Sumanadasa Courtyard. BPM undergraduates shared performances and creative work."
            }
        ],
        "sources": [
            {
                "label": "Faculty · updates",
                "url": "https://lk.linkedin.com/company/business-mrt"
            },
            {
                "label": "BeeZon · title animation",
                "url": "https://www.youtube.com/watch?v=48QsKd2YLO4"
            },
            {
                "label": "Event album · ChapterOne Photography via Bpm360",
                "url": "https://www.facebook.com/media/set/?vanity=61590558328096&set=a.122151852273351944"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true,
        "isoEndDate": null
    },
    {
        "slug": "capital-market-video-series-2026",
        "department": "IM",
        "society": "FSS",
        "category": "Educational Series",
        "title": "Capital Market Video Series 2026",
        "isoDate": null,
        "publishedDate": null,
        "dateLabel": "2026 · online series",
        "year": 2026,
        "status": "completed",
        "location": "YouTube (@FinnovateSummit26)",
        "summary": "The Finnovate Summit 2026 channel carries episodes 05, 07 and 08 of its Capital Market series.",
        "icon": "book",
        "cover": null,
        "gallery": [],
        "youtubeIds": [
            "briwYirriLw", "kIlDO1MMKLw", "584omklpK1I",
            "TW1G_JI1FM0",
            "wqNpQmkn-oA",
            "eh83xhsaPrA"
        ],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The Finnovate Summit 2026 channel carries episodes 05, 07 and 08 of its Capital Market series."
            },
            {
                "type": "paragraph",
                "text": "Choose an episode below to start playback."
            }
        ],
        "sources": [
            {
                "label": "Series introduction",
                "url": "https://www.youtube.com/watch?v=briwYirriLw"
            },
            {
                "label": "Introduction in Sinhala",
                "url": "https://www.youtube.com/watch?v=kIlDO1MMKLw"
            },
            {
                "label": "Introduction in Tamil",
                "url": "https://www.youtube.com/watch?v=584omklpK1I"
            },
            {
                "label": "Capital Market 05",
                "url": "https://www.youtube.com/watch?v=TW1G_JI1FM0"
            },
            {
                "label": "Capital Market 07",
                "url": "https://www.youtube.com/watch?v=wqNpQmkn-oA"
            },
            {
                "label": "Capital Market 08",
                "url": "https://www.youtube.com/watch?v=eh83xhsaPrA"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false,
        "isoEndDate": null
    },
    {
        "slug": "icbr-2025",
        "department": "Faculty-wide",
        "society": "BRU",
        "category": "Research",
        "title": "8th International Conference on Business Research (ICBR 2025)",
        "isoDate": "2025-12-08",
        "publishedDate": null,
        "status": "completed",
        "location": "University of Moratuwa",
        "summary": "The Business Research Unit held its eighth conference on 8 December. BRU also published a recording of the inauguration.",
        "icon": "book",
        "cover": null,
        "gallery": [],
        "youtubeIds": [
            "aP6dIs57UE0"
        ],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The Business Research Unit held its eighth conference on 8 December. BRU also published a recording of the inauguration."
            }
        ],
        "sources": [
            {
                "label": "UoM Library · ICBR proceedings",
                "url": "https://dl.lib.uom.lk/items/e7f0505b-8829-41df-ab10-64d10511706e/full"
            },
            {
                "label": "BRU · inauguration",
                "url": "https://www.youtube.com/watch?v=aP6dIs57UE0"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false,
        "isoEndDate": null,
        "year": 2025
    },
    {
        "slug": "are-you-ready-2025",
        "department": "Faculty-wide",
        "society": "Rotaract UoM & CGU",
        "category": "Careers",
        "title": "Are You Ready? 2025: UoM Career Fair",
        "isoDate": "2025-03-05",
        "publishedDate": null,
        "status": "completed",
        "location": "University of Moratuwa",
        "summary": "Rotaract and the University’s Career Guidance Unit held the flagship career fair on campus.",
        "icon": "users",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Rotaract and the University’s Career Guidance Unit held the flagship career fair on campus."
            }
        ],
        "sources": [
            {
                "label": "CGU · flagship fair",
                "url": "https://uom.lk/cgu/news_events/ary-you-ready-2025-flagship-fair"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false,
        "isoEndDate": null,
        "year": 2025
    },
    {
        "slug": "cba-forum-2024",
        "department": "DS",
        "society": "SOBA",
        "category": "National Forum",
        "title": "Inaugural Colombo Business Analytics Forum (CBAF 2024)",
        "isoDate": "2024-08-14",
        "publishedDate": null,
        "status": "completed",
        "location": "BMICH, Colombo",
        "summary": "SOBA convened the forum at BMICH in Colombo to discuss digital transformation in Sri Lankan businesses.",
        "icon": "sparkles",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "SOBA convened the forum at BMICH in Colombo to discuss digital transformation in Sri Lankan businesses."
            }
        ],
        "sources": [
            {
                "label": "Daily FT · forum day",
                "url": "https://www.ft.lk/Business/Colombo-Business-Analytics-Forum-2024-today-at-BMICH/34-765486"
            },
            {
                "label": "CBA Forum · 2024 partner announcement",
                "url": "https://www.linkedin.com/posts/cbaforum_were-thrilled-to-announce-that-pickme-has-activity-7228432698464161792-Ur6V"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false,
        "isoEndDate": null,
        "year": 2024
    },
    {
        "slug": "cfa-affiliation-2024",
        "department": "IM",
        "society": "Department of IM",
        "category": "Achievement",
        "title": "Faculty welcomed into the CFA Institute University Affiliation Program",
        "isoDate": null,
        "publishedDate": null,
        "status": "completed",
        "location": null,
        "summary": "CFA Society Sri Lanka reports that the Financial Services Management specialisation joined the University Affiliation Program.",
        "icon": "trophy",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "CFA Society Sri Lanka reports that the Financial Services Management specialisation joined the University Affiliation Program."
            }
        ],
        "sources": [
            {
                "label": "CFA Society Sri Lanka",
                "url": "https://cfasocietysrilanka.org/the-university-of-moratuwa-welcomed-into-the-cfa-institute-university-affiliation-program/"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false,
        "isoEndDate": null,
        "dateLabel": "2024 · affiliation announcement",
        "year": 2024
    },
    {
        "slug": "fob-code-slam-2021",
        "department": "Faculty-wide",
        "society": "Faculty of Business",
        "category": "Hackathon",
        "title": "FoB Code Slam announcement",
        "isoDate": "2021-04-09",
        "publishedDate": null,
        "status": "archive",
        "location": "Online",
        "summary": "The Faculty announced a two-day online coding competition for student teams in April 2021.",
        "icon": "sparkles",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The Faculty announced a two-day online coding competition for student teams in April 2021."
            },
            {
                "type": "paragraph",
                "text": "The published schedule lists 9 and 10 April. The original notice describes the planned format."
            }
        ],
        "sources": [
            {
                "label": "Code Slam notice",
                "url": "https://uom.lk/business/news_events/fob-code-slam"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false,
        "isoEndDate": "2021-04-10",
        "year": 2021,
        "dateLabel": "Scheduled for 9–10 April 2021"
    },
    {
        "slug": "adcon-2021-champions",
        "department": "Faculty-wide",
        "society": "Faculty of Business",
        "category": "Achievement",
        "title": "AdCon 2021 champions",
        "isoDate": "2021-11-19",
        "publishedDate": "2022-02-16",
        "year": 2021,
        "status": "completed",
        "location": "80 Club of Colombo",
        "summary": "Business students from the 2020 intake won the inter-university advertising competition at the 80 Club of Colombo.",
        "icon": "trophy",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Business students from the 2020 intake won the inter-university advertising competition at the 80 Club of Colombo."
            },
            {
                "type": "paragraph",
                "text": "The University of Ruhuna’s Department of Marketing organised the competition. Teams from state universities put their advertising ideas to the test and met people working in the industry."
            }
        ],
        "sources": [
            {
                "label": "ITUM · AdCon",
                "url": "https://itum.mrt.ac.lk/node/857"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false,
        "isoEndDate": null
    },
    {
        "slug": "sahas-roo-2017",
        "department": "Faculty-wide",
        "society": "Batch 17",
        "category": "Cultural",
        "title": "Sahas Roo: inaugural Batch 17 talent show",
        "isoDate": "2017-12-18",
        "publishedDate": null,
        "status": "completed",
        "location": "James George Hall",
        "summary": "The Faculty’s first intake staged a talent show with dance, instrumental performances and contemporary music at James George Hall.",
        "icon": "users",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The Faculty’s first intake staged a talent show with dance, instrumental performances and contemporary music at James George Hall."
            }
        ],
        "sources": [
            {
                "label": "Sahas Roo",
                "url": "https://uom.lk/business/news_events/sahas-roo"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false,
        "isoEndDate": null,
        "year": 2017
    },
    {
        "slug": "hanthana-trip-batch-24",
        "department": "Faculty-wide",
        "society": "BFSU",
        "category": "Social",
        "title": "Hanthana · Batch 24 | මොරටු සුළඟ හන්තානට🌳🍂",
        "isoDate": "2026-01-24",
        "status": "completed",
        "location": "Hanthana Mountain Range",
        "summary": "Batch 24 marked the start of 2026 with a hike in the Hanthana range on 24 January.",
        "icon": "users",
        "cover": "/images/hanthana-trip.webp",
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "සාර්ථක වසරක ආරම්භය සනිටුහන් කරමින් මොරටුව විශ්වවිද්‍යාලයීය ව්‍යාපාර පීඨ 24 කණ්ඩායමේ හන්තාන චාරිකාව 2026 ජනවාරි මස 24 වන දින සහෝදරත්වයේ සහ සුන්දර මතක රැසක එකතුවෙන් නිමා විය❤️."
            },
            {
                "type": "paragraph",
                "text": "ව්‍යාපාර පීඨ ශිෂ්‍ය සංගමය\nමොරටුව විශ්වවිද්‍යාලය"
            },
            {
                "type": "paragraph",
                "text": "Many amazing memories were captured during the Hanthana trip of 24 batch of the Moratuwa Business Faculty on the 24th of January, 2026. A successful beginning to a promising year, strengthening the bonds of brotherhood. ❤"
            },
            {
                "type": "paragraph",
                "text": "Business Faculty Students' Union\nUniversity of Moratuwa."
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true,
        "publishedDate": "2026-01-28",
        "isoEndDate": null,
        "sources": [
            {
                "label": "Batch 24 at Hanthana",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid02v3npgKsfhXNaMxA8ZNxBgZTGJ8TK2rP2XdynKEg7z7GvxZgR3ZH8U8Amnpph1KN6l"
            }
        ],
        "coverCredit": "BFSU / Batch 24"
    },
    {
        "slug": "sarasavi-panhida-2025",
        "department": "Faculty-wide",
        "society": "BFSU",
        "category": "Community Service",
        "title": "සරසවි පන්හිඳ 2025",
        "isoDate": "2025-04-08",
        "isoEndDate": null,
        "status": "completed",
        "location": "Bandarawela & Mullaitivu",
        "summary": "BFSU organised A/L study sessions in Sinhala, English and Tamil for more than 100 students across two schools.",
        "icon": "file",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Bandarawela Central College hosted Sinhala and English sessions on 8 and 9 April. Students at உடையார்கட்டு மகா வித்தியாலயம் in Mullaitivu studied in Tamil on 9 and 11 April."
            },
            {
                "type": "heading",
                "text": "සරසවි පන්හිඳ 2025"
            },
            {
                "type": "paragraph",
                "text": "හීන පොදිබැඳුණු ජීවිත මිටියාවත්වලට,\nඅධ්‍යාපනයේ වසන්තය ගෙනයන්නට,\nසවියක්-අත්වැලක් වූ,\nඅනේක-නෙක විධ,\nඋපකාර-සත්කාරයන්ට,\nසියදහස්වාරයක් තුතියි!"
            },
            {
                "type": "paragraph",
                "text": "ඒ අංකුර ජීවිත මතුයම් දිනක,\nහැඩී-වැඩී රූස්ස ගස් ලෙසින,\nසෙවන-සිසිලස උදාකරමින්,\nතනා නිමවයි අප පැතූ හෙටදින!"
            },
            {
                "type": "paragraph",
                "text": "\"සරසවියක් වන්නට, සරසවියෙන් සවියක්\" යන තේමාව යටතේ මොරටුව විශ්වවිද්‍යාලයීය ව්‍යාපාර පීඨ ශිෂ්‍ය සංගමය විසින් සංවිධානය කළ \"සරසවි පන්හිඳ\" අධ්‍යාපනික සත්කාරය පසුගියදා සාර්ථකව නිමාවිය."
            },
            {
                "type": "paragraph",
                "text": "2025 උසස්පෙළ විභාගය සඳහා සිංහල සහ ඉංග්‍රීසි මාධ්‍යයෙන් මුහුණදෙන සොයුරු සොයුරියන් වෙනුවෙන් අප්‍රේල් 08 සහ 09 යන දෙදින තුළ බණ්ඩාරවෙල මධ්‍ය විද්‍යාලයේදී මෙන්ම, දෙමළ මාධ්‍යයෙන් මුහුණ දෙන සොයුරු සොයුරියන් වෙනුවෙන් අප්‍රේල් 09 සහ 11 යන දෙදින තුළ මුලතිව් උදයාර්කාඩු මහා විද්‍යාලය තුළදී, සොයුරු සොයුරියන් සියයකට අධික ප්‍රමාණයකගේ සහභාගීත්වයෙන් යුතුව \"සරසවි පන්හිඳ\" අධ්‍යාපනික සත්කාරය සාර්ථකව පැවැත්වුණි."
            },
            {
                "type": "paragraph",
                "text": "පුංචි හිත්වල, විසල් සිහින විචිත්‍රවත් කරන්නට සරසවි පන්හිඳට නන් අයුරින් සවියක් වූ සියලු දෙනාටමත්, මොරටුව විශ්වවිද්‍යාලයේ ව්‍යාපාර පීඨයේ සියලුම සොයුරු සොයුරියන්ටත් අපගේ කෘතඥපූර්වක ස්තූතිය!"
            },
            {
                "type": "paragraph",
                "text": "තවත් මෙවැනි අධ්‍යාපනික සත්කාරයක් සමඟින් නුදුරේම මුණගැසෙමු."
            },
            {
                "type": "paragraph",
                "text": "ව්‍යාපාර පීඨ ශිෂ්‍ය සංගමය\nමොරටුව විශ්වවිද්‍යාලය."
            },
            {
                "type": "divider"
            },
            {
                "type": "heading",
                "text": "பல்கலைக்கழக பன்ஹிந்த 2025"
            },
            {
                "type": "paragraph",
                "text": "கனவுகளில் சிக்கிய வாழ்க்கையின் பள்ளத்தாக்குகளுக்கு,\nகல்வியின் வசந்தத்தை கொண்டு வர,\nஒரு வலிமை - ஒரு உதவி கரம்,\nபல, பல வழிகளில்,\nஉதவியாளர்களுக்கு,\nநூறாயிரம் முறை நன்றி!"
            },
            {
                "type": "paragraph",
                "text": "அந்த துளிர்க்கும் வாழ்க்கை ஒரு நாள் வெளிப்படும்,\nஅழகான மரங்கள் போல் வளர்ந்து,\nநிழலையும் குளிர்ச்சியையும் தருகிறது,\nநாம் விரும்பும் நாளை இறுதியாக வந்துவிட்டது!"
            },
            {
                "type": "paragraph",
                "text": "\"பல்கலைக்கழகமாக மாறுவதற்கு பல்கலைக்கழகத்தில் இருந்து பலம்\" என்ற தொனிப்பொருளில் மொரட்டுவ பல்கலைக்கழகத்தின் வணிக பீட மாணவர் ஒன்றியத்தினால் ஏற்பாடு செய்யப்பட்ட \"பல்கலைக்கழக பன்ஹிந்த\" கல்வி நிகழ்வு அண்மையில் வெற்றிகரமாக நிறைவுற்றது."
            },
            {
                "type": "paragraph",
                "text": "2025ஆம் ஆண்டுக்கான உயர்தரப் பரீட்சைக்கு சிங்கள மொழி மற்றும் ஆங்கில மொழி மூலமும், தமிழ் மொழி மூலமும் நூற்றுக்கணக்கான சிங்கள தமிழ்ச் சகோதர சகோதரிகளுக்கான \"சரசவி பன்ஹிந்த\" கல்வி நிகழ்வு ஏப்ரல் 08 மற்றும் 09 ஆம் திகதிகளில் பண்டாரவளை மத்திய கல்லூரியிலும், 09 மற்றும் 11 ஆம் திகதிகளில் உடையார்கட்டு மகா வித்தியாலயத்திலும் சிறப்பாக நடைபெற்றது."
            },
            {
                "type": "paragraph",
                "text": "சிறிய மனங்களில் பெரிய கனவுகளை நனவாக்க பல்கலைக்கழக சமூகத்திற்கு பல்வேறு வழிகளில் பலமாக விளங்கும் அனைவருக்கும் மற்றும் மொரட்டுவைப் பல்கலைக்கழக வணிகவியல் பீட சகோதர சகோதரிகள் அனைவருக்கும் எமது மனமார்ந்த நன்றிகள்!"
            },
            {
                "type": "paragraph",
                "text": "இது போன்ற மற்றொரு கல்வி நிகழ்வுடன் விரைவில் சந்திப்போம்."
            },
            {
                "type": "paragraph",
                "text": "வணிகபீட மாணவர் சங்கம்\nமொரட்டுவ பல்கலைக்கழகம்."
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true,
        "publishedDate": "2025-04-16",
        "year": 2025,
        "sources": [
            {
                "label": "සරසවි පන්හිඳ · Sarasavi Panhinda",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid02oFqXpnDQrhiradiijwXc62bMWJYuVg5peqD9p3ETmBN9zz9M2k7SzJ3bV3VoXaddl"
            }
        ],
        "dateLabel": "8, 9 & 11 April 2025"
    },
    {
        "slug": "bfsu-cricket-match-2025",
        "department": "Faculty-wide",
        "society": "BFSU",
        "category": "Sports",
        "title": "BFSU Cricket Match 2025",
        "isoDate": null,
        "status": "archive",
        "location": null,
        "summary": "The Union archive lists an inter-batch cricket match for 2025. The fixture and scorecard remain unconfirmed.",
        "icon": "users",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The Union archive lists an inter-batch cricket match for 2025. The fixture and scorecard remain unconfirmed."
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false,
        "publishedDate": null,
        "isoEndDate": null,
        "sources": [],
        "year": 2025
    },
    {
        "slug": "kodu-heena",
        "department": "Faculty-wide",
        "society": "BFSU",
        "category": "Cultural",
        "title": "Kodu Heena",
        "isoDate": null,
        "status": "archive",
        "location": null,
        "summary": "The Union archive lists Kodu Heena as an evening of music and drama. The programme and date remain unconfirmed.",
        "icon": "heart",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The Union archive lists Kodu Heena as an evening of music and drama. The programme and date remain unconfirmed."
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false,
        "publishedDate": null,
        "isoEndDate": null,
        "sources": []
    },
    {
        "slug": "wasath-hiru-mangalyaya-2025",
        "department": "Faculty-wide",
        "society": "BFSU",
        "category": "Cultural",
        "title": "වසත් හිරු මංගල්‍යය 2025",
        "isoDate": "2025-05-01",
        "status": "completed",
        "location": "Faculty Premises",
        "summary": "BFSU brought students together for a New Year celebration with music and dancing.",
        "icon": "calendar",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "🌞🌞 වසත් හිරු මංගල්‍යය 2025 🌞🌞",
                "bold": true
            },
            {
                "type": "paragraph",
                "text": "පසුගිය මැයි මස පළමුවැනි දින ව්‍යාපාර පීඨ ශිෂ්‍ය සංගමය විසින් සංවිධානය කළ වසත් හිරු මංගල්‍යය 2025 සාර්ථකව නිමා විය."
            },
            {
                "type": "paragraph",
                "text": "නැටුම්, ගැයුම්, වැයුම් මැද අවුරුදු සිරි සමරමින්, සතුට සහ සිනහව පිරුණු සොඳුරු මතකයන් සනිටුහන් වූ මොහොත මෙසේ විය......."
            },
            {
                "type": "paragraph",
                "text": "ව්‍යාපාර පීඨ ශිෂ්‍ය සංගමය\nමොරටුව විශ්වවිද්‍යාලය"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true,
        "publishedDate": "2025-05-25",
        "isoEndDate": null,
        "year": 2025,
        "sources": [
            {
                "label": "වසත් හිරු මංගල්‍යය 2025",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid0tJCEVnBMNiR1efiK4gDNj5ag62AYmTZmzvJHiArtrz9DGLp9UPZuFbM3xrjKnbzgl"
            }
        ]
    },
    {
        "slug": "iced-coffee-dansala-2025",
        "department": "Faculty-wide",
        "society": "BFSU",
        "category": "Community",
        "title": "Iced Coffee දන්සල'2025",
        "isoDate": "2025-07-31",
        "status": "completed",
        "location": "University Premises",
        "summary": "Batch 24 organised the Faculty’s first iced coffee dansala with help from across the Faculty.",
        "icon": "coffee",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "මොරටුව විශ්වවිද්‍යාලයීය ව්‍යාපාර පීඨ සහෝදරත්වය විසින් සංවිධානය කරනු ලැබූ Iced Coffee දන්සල'2025, ජූලී මස 31 වන දින ඉතා සාර්ථක අයුරින් පවත්වනු ලැබීය."
            },
            {
                "type": "paragraph",
                "text": "අප ව්‍යාපාර පීඨය විසින් ප්‍රථම වරට පවත්වනු ලැබු මෙම කර්තව්‍යයේ සංවිධායක කටයුතු 24 කණ්ඩායම විසින් සිදුකරනු ලැබූ අතර, පීඨයේ සියලු සිසුන්ගේ සහයෝගය ද ඇතිව එදින කටයුතු මෙසේ සාර්ථකව දිගහැරන ලදී."
            },
            {
                "type": "paragraph",
                "text": "ව්‍යාපාර පීඨ ශිෂ්‍ය සංගමය\nමොරටුව විශ්වවිද්‍යාලය"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true,
        "publishedDate": "2025-09-06",
        "isoEndDate": null,
        "year": 2025,
        "sources": [
            {
                "label": "Iced Coffee දන්සල 2025",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid0pCSghLUtUPDrXpvG2TEsF9E4SmQXW1FhBo5RC37CzoKr78ur9TExziooQNC3zQGil"
            }
        ]
    },
    {
        "slug": "madulla-commerce-guidance-2026",
        "department": "Faculty-wide",
        "society": "BFSU",
        "category": "Community Service",
        "title": "BFSU joins Madulla Central College’s A/L Commerce programme",
        "isoDate": "2026-07-03",
        "publishedDate": "2026-07-08",
        "status": "completed",
        "location": null,
        "summary": "At the school’s invitation, BFSU joined AAT Sri Lanka for a guidance programme for Advanced Level Commerce students.",
        "icon": "heart",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "At the school’s invitation, BFSU joined AAT Sri Lanka for a guidance programme for Advanced Level Commerce students."
            },
            {
                "type": "paragraph",
                "text": "BFSU thanked the school’s principal and Commerce teachers, as well as AAT Sri Lanka, for their part in the programme. For students exploring the degree, the Faculty lists the three Business Science pathways on its website."
            }
        ],
        "sources": [
            {
                "label": "Madulla Central College",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid02JubvqAtuNoHfB4QeK9CAZT7YC5xkS6oW2MpaDUX2VH3GsVF8bNmX9Ep5YM1FQFfcl"
            },
            {
                "label": "Faculty of Business",
                "url": "https://uom.lk/business"
            }
        ],
        "source": null,
        "reviewed": false,
        "showOnHome": true,
        "preview": true
    },
    {
        "slug": "ifs-customer-day-2026",
        "department": "Faculty-wide",
        "society": "Faculty of Business",
        "category": "Industry Programme",
        "title": "Students explore enterprise software at IFS Customer Day",
        "isoDate": "2026-09-30",
        "publishedDate": null,
        "status": "completed",
        "location": "University of Moratuwa",
        "summary": "The Faculty, SEBSA and IFS brought undergraduates and industry users together to discuss enterprise systems and practical work with IFS Cloud.",
        "icon": "book",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The Faculty, SEBSA and IFS brought undergraduates and industry users together to discuss enterprise systems and practical work with IFS Cloud."
            },
            {
                "type": "paragraph",
                "text": "Undergraduates met customers who use enterprise resource planning systems. Their conversations covered how those systems are used at work and what employers expect from graduates."
            }
        ],
        "sources": [
            {
                "label": "Faculty · updates",
                "url": "https://lk.linkedin.com/company/business-mrt"
            }
        ],
        "source": null,
        "reviewed": false,
        "showOnHome": false,
        "preview": true
    },
    {
        "slug": "finquest-2026",
        "department": "IM",
        "society": "FSS",
        "category": "Educational Series",
        "title": "School teams compete in FinQuest",
        "isoDate": null,
        "publishedDate": null,
        "status": "completed",
        "location": null,
        "year": 2026,
        "dateLabel": "2026 · exact date unconfirmed",
        "summary": "Industrial Management reports that Bishop’s College, Colombo won the inter-school finance quiz held as part of Finnovate 2026.",
        "icon": "book",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Industrial Management reports that Bishop’s College, Colombo won the inter-school finance quiz held as part of Finnovate 2026."
            },
            {
                "type": "paragraph",
                "text": "The department reports participation from around 25 schools. The school quiz was separate from FinChron, where undergraduates presented their research."
            }
        ],
        "sources": [
            {
                "label": "Industrial Management · updates",
                "url": "https://lk.linkedin.com/company/department-of-industrial-management"
            },
            {
                "label": "Finnovate · programme",
                "url": "https://finnovatesummit.lk/agenda"
            }
        ],
        "source": null,
        "reviewed": false,
        "showOnHome": false,
        "preview": true
    },
    {
        "slug": "im-central-bank-visit-2026",
        "department": "IM",
        "society": "Department of Industrial Management",
        "category": "Industry Programme",
        "title": "Two intakes visit the Central Bank",
        "isoDate": "2026-08-17",
        "publishedDate": null,
        "status": "completed",
        "location": "Central Bank of Sri Lanka",
        "summary": "Industrial Management undergraduates from the 2024 and 2025 intakes visited the Central Bank of Sri Lanka to study its organisation and role in financial stability.",
        "icon": "book",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Industrial Management undergraduates from the 2024 and 2025 intakes visited the Central Bank of Sri Lanka to study its organisation and role in financial stability."
            },
            {
                "type": "paragraph",
                "text": "The visit connected what the two intakes study in financial services with the responsibilities of a central bank. Students explored how the institution is organised and what its main functions are."
            }
        ],
        "sources": [
            {
                "label": "Industrial Management · updates",
                "url": "https://lk.linkedin.com/company/department-of-industrial-management"
            }
        ],
        "source": null,
        "reviewed": false,
        "showOnHome": false,
        "preview": true
    },
    {
        "slug": "fsm-team-building-2026",
        "department": "IM",
        "society": "Department of Industrial Management",
        "category": "Careers",
        "title": "Team building with the Career Guidance Unit",
        "isoDate": "2026-08-13",
        "publishedDate": null,
        "status": "completed",
        "location": null,
        "summary": "Anusha Rathnayake from the Career Guidance Unit led an interactive team-building session for the 2022 FSM intake.",
        "icon": "graduationCap",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Anusha Rathnayake from the Career Guidance Unit led an interactive team-building session for the 2022 FSM intake."
            },
            {
                "type": "paragraph",
                "text": "The Career Guidance Unit worked directly with Financial Services Management students on teamwork. Students looking for other sessions can check the unit’s current programme."
            }
        ],
        "sources": [
            {
                "label": "Industrial Management · updates",
                "url": "https://lk.linkedin.com/company/department-of-industrial-management"
            },
            {
                "label": "UoM · Career Guidance Unit",
                "url": "https://uom.lk/cgu"
            }
        ],
        "source": null,
        "reviewed": false,
        "showOnHome": false,
        "preview": true
    },
    {
        "slug": "fsm-professional-dress-2026",
        "department": "IM",
        "society": "Department of Industrial Management",
        "category": "Careers",
        "title": "A workshop on professional dress",
        "isoDate": "2026-07-30",
        "publishedDate": null,
        "status": "completed",
        "location": null,
        "summary": "The 2022 FSM intake discussed how expectations about workplace dress vary across business settings as part of an intercultural etiquette module.",
        "icon": "graduationCap",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The 2022 FSM intake discussed how expectations about workplace dress vary across business settings as part of an intercultural etiquette module."
            },
            {
                "type": "paragraph",
                "text": "The session drew on the experience of a brand manager from Emerald International. The discussion linked professional appearance to differences between workplaces."
            }
        ],
        "sources": [
            {
                "label": "Industrial Management · updates",
                "url": "https://lk.linkedin.com/company/department-of-industrial-management"
            }
        ],
        "source": null,
        "reviewed": false,
        "showOnHome": false,
        "preview": true
    },
    {
        "slug": "fsm-workplace-readiness-2026",
        "department": "IM",
        "society": "Department of Industrial Management",
        "category": "Careers",
        "title": "Preparing for the workplace",
        "isoDate": "2026-07-23",
        "publishedDate": null,
        "status": "completed",
        "location": null,
        "summary": "A Dialog Axiata HR practitioner spoke with FSM undergraduates about employer expectations and early career development.",
        "icon": "graduationCap",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "A Dialog Axiata HR practitioner spoke with FSM undergraduates about employer expectations and early career development."
            },
            {
                "type": "paragraph",
                "text": "The session formed part of the Intercultural Business Etiquettes module for the 2022 intake. It covered the transition from university to employment."
            }
        ],
        "sources": [
            {
                "label": "Industrial Management · updates",
                "url": "https://lk.linkedin.com/company/department-of-industrial-management"
            }
        ],
        "source": null,
        "reviewed": false,
        "showOnHome": false,
        "preview": true
    },
    {
        "slug": "fss-first-agm-2025",
        "department": "IM",
        "society": "FSS",
        "category": "Inauguration",
        "title": "Finance Students’ Society holds its first AGM",
        "isoDate": "2025-02-13",
        "publishedDate": null,
        "status": "completed",
        "location": null,
        "summary": "The Faculty marked the formation of the Finance Students’ Society and its first annual general meeting for Financial Services Management students.",
        "icon": "users",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The Faculty marked the formation of the Finance Students’ Society and its first annual general meeting for Financial Services Management students."
            },
            {
                "type": "paragraph",
                "text": "The first annual general meeting gave students a platform for leadership, professional development and contact with the finance industry."
            }
        ],
        "sources": [
            {
                "label": "UoM Bulletin · Jan–Feb 2025, p. 16",
                "url": "https://uom.lk/sites/default/files/news_letter/Jan%20-%20Feb%202025%20News%20Letter_0.pdf#page=16"
            },
            {
                "label": "UoM · unions and 2025/26 societies",
                "url": "https://uom.lk/clubs-unions-sports"
            }
        ],
        "source": null,
        "reviewed": false,
        "showOnHome": false,
        "preview": true
    },
    {
        "slug": "business-analyst-session-2018",
        "department": "Faculty-wide",
        "society": "Faculty of Business",
        "category": "Careers",
        "title": "What does a business analyst do?",
        "isoDate": "2018-08-03",
        "publishedDate": null,
        "status": "completed",
        "location": "University of Moratuwa",
        "summary": "Industry guests discussed the work of business analysts and answered undergraduates’ questions about entering the profession.",
        "icon": "graduationCap",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Industry guests discussed the work of business analysts and answered undergraduates’ questions about entering the profession."
            },
            {
                "type": "paragraph",
                "text": "Speakers from MillenniumIT discussed what analysts do and how to develop a career in the field. A question session gave students time to explore those routes with practitioners."
            }
        ],
        "sources": [
            {
                "label": "Analyst seminar",
                "url": "https://uom.lk/business/news_events/ba-session"
            },
            {
                "label": "FoB · archive",
                "url": "https://uom.lk/business/news-events"
            }
        ],
        "source": null,
        "reviewed": false,
        "showOnHome": false,
        "preview": true
    },
    {
        "slug": "personal-branding-workshop-2018",
        "department": "Faculty-wide",
        "society": "Sparks Unilever Team",
        "category": "Careers",
        "title": "Students explore personal branding",
        "isoDate": "2018-07-19",
        "publishedDate": null,
        "status": "completed",
        "location": null,
        "summary": "A workshop by the Sparks Unilever team at Moratuwa explored how students use social media to build a professional identity.",
        "icon": "graduationCap",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "A workshop by the Sparks Unilever team at Moratuwa explored how students use social media to build a professional identity."
            },
            {
                "type": "paragraph",
                "text": "The session linked online presence with building professional relationships in business and finance."
            }
        ],
        "sources": [
            {
                "label": "Sparks workshop",
                "url": "https://uom.lk/business/news_events/personal-branding-sparks-unilever-team"
            },
            {
                "label": "FoB · archive",
                "url": "https://uom.lk/business/news-events"
            }
        ],
        "source": null,
        "reviewed": false,
        "showOnHome": false,
        "preview": true
    },
    {
        "slug": "wasath-hiru-mangalyaya-2018",
        "department": "Faculty-wide",
        "society": "Faculty of Business",
        "category": "Cultural",
        "title": "The Faculty’s first Wasath Hiru Mangalyaya",
        "isoDate": "2018-05-24",
        "publishedDate": null,
        "status": "completed",
        "location": "Old Gym, University of Moratuwa",
        "summary": "Business students celebrated Sinhala and Tamil New Year with customs and traditional games at the Old Gym. Students and staff from across the University joined them.",
        "icon": "sparkles",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Business students celebrated Sinhala and Tamil New Year with customs and traditional games at the Old Gym. Students and staff from across the University joined them."
            },
            {
                "type": "paragraph",
                "text": "The Faculty’s report describes this as its students’ first New Year celebration. Years later, BFSU recorded a separate celebration on 1 May 2025."
            }
        ],
        "sources": [
            {
                "label": "Wasath Hiru",
                "url": "https://uom.lk/business/news_events/wasath-hiru-mangalyaya"
            },
            {
                "label": "FoB · archive",
                "url": "https://uom.lk/business/news-events"
            },
            {
                "label": "BFSU · Wasath Hiru",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid0tJCEVnBMNiR1efiK4gDNj5ag62AYmTZmzvJHiArtrz9DGLp9UPZuFbM3xrjKnbzgl"
            }
        ],
        "source": null,
        "reviewed": false,
        "showOnHome": false,
        "preview": true
    },
    {
        "slug": "cfa-career-fest-2026",
        "department": "IM",
        "society": "Department of Industrial Management",
        "category": "Careers",
        "title": "Financial Services Management students join CFA Career Fest",
        "isoDate": "2026-03-27",
        "publishedDate": null,
        "status": "completed",
        "location": "Courtyard by Marriott Colombo, Colombo City Centre",
        "summary": "Final-year Financial Services Management students met finance professionals and employers at CFA Society Sri Lanka’s Career Fest.",
        "icon": "graduationCap",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Final-year Financial Services Management students met finance professionals and employers at CFA Society Sri Lanka’s Career Fest."
            },
            {
                "type": "paragraph",
                "text": "The programme included a panel on moving from university into finance, a discussion about how AI is changing analysts’ work and a session on presenting professional experience on LinkedIn."
            }
        ],
        "sources": [
            {
                "label": "Student participation · Department of Industrial Management",
                "url": "https://www.linkedin.com/posts/department-of-industrial-management_careerfest2026-cfasocietysrilanka-cfasrilanka-activity-7444987425866829824-6EgM"
            },
            {
                "label": "Programme · CFA Society Sri Lanka",
                "url": "https://cfasocietysrilanka.org/career-fest/"
            }
        ],
        "source": null,
        "reviewed": false,
        "showOnHome": false,
        "preview": true
    }
];
