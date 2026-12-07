// ─────────────────────────────────────────────────────────────────────────────
// EVENTS — edit this file to add, change or remove events.
// Full instructions: CONTENT_UPDATE_GUIDE.md
//
// RULES
//  • slug       : lowercase-with-dashes, unique, never change once published (it is the URL).
//  • status     : "upcoming" | "completed".  Upcoming events appear first and get the "Upcoming" tab.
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
//  • youtubeIds : array of public YouTube video IDs, shown as privacy-friendly click-to-load embeds.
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
        "publishedDate": "2026-12-02",
        "status": "completed",
        "location": "Faculty of Business, University of Moratuwa",
        "summary": "Ninth annual international research conference of the Business Research Unit under the theme “Digital Economy for Development: Bridging Gaps, Empowering Communities”.",
        "icon": "book",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The Business Research Unit (BRU) of the Faculty of Business hosted the 9th International Conference on Business Research (ICBR 2026) on 25–26 November 2026 under the theme “Digital Economy for Development: Bridging Gaps, Empowering Communities”."
            },
            {
                "type": "paragraph",
                "text": "Dr. Manodha Gamage attended as Chief Guest, with keynote addresses by Prof. Phillip Tretten and Mr. Thorleif Hals. The conference was chaired by Dr. Prasanna Illankoon and co-chaired by Dean Prof. Gayithri N. Kuruppu."
            },
            {
                "type": "link",
                "label": "ICBR official conference website",
                "url": "https://icbr.uom.lk/"
            }
        ],
        "sources": [
            {
                "label": "Faculty of Business on Facebook (ICBR 2026)",
                "url": "https://www.facebook.com/business.mrt/posts/pfbid036Lp2tpZgF3GEEW7e6f8HK2KFyfgyLyqid6abZMBFFvkryaiPAypyiqqHZuGt9dol"
            },
            {
                "label": "ICBR official website",
                "url": "https://icbr.uom.lk/"
            }
        ],
        "source": {
            "platform": "facebook",
            "url": "https://www.facebook.com/business.mrt/posts/pfbid036Lp2tpZgF3GEEW7e6f8HK2KFyfgyLyqid6abZMBFFvkryaiPAypyiqqHZuGt9dol"
        },
        "reviewed": true,
        "showOnHome": true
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
        "summary": "The Faculty of Business and BFSU welcomed 150 newly enrolled undergraduates of Intake 2026 at the official inauguration ceremony and Batch 26 welcome activities.",
        "icon": "users",
        "cover": "/images/campus/batch26-welcome.webp",
        "coverCredit": "Business Faculty Students' Union (BFSU), University of Moratuwa",
        "coverStatus": "owned",
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The Inauguration Ceremony of the Intake of 2026 was held on 6 November 2026 at 9:00 a.m. at Faculty of Business Auditorium 2, welcoming 150 newly enrolled undergraduate students to the Bachelor of Business Science (Honours) programme."
            },
            {
                "type": "paragraph",
                "text": "Mr. Jehan Jeyaretnam (Senior Director & Country Head – Sri Lanka, Acuity Analytics) graced the ceremony as Chief Guest, alongside Vice-Chancellor Senior Prof. K. T. M. Udayanga Hemapala, Acting Deputy Vice-Chancellor Mr. B. H. Sudantha, Registrar Mr. D. L. Dishan Jayantha, Dean Prof. Gayithri N. Kuruppu, and Faculty Deans."
            },
            {
                "type": "paragraph",
                "text": "The Business Faculty Students’ Union (BFSU) and senior batches greeted the incoming cohort with campus welcome decorations and a bilingual welcome message: “26 සහෝදරත්වය සාදරයෙන් පිළිගනිමු” / “26ஆம் அணியினரை அன்புடன் வரவேற்கிறோம்!”."
            }
        ],
        "sources": [
            {
                "label": "Faculty of Business on Facebook (Inauguration Ceremony)",
                "url": "https://www.facebook.com/business.mrt/posts/pfbid02KLPU57uSCg9dhBHrKg2JfwvJm9fHVSgNGt5e2HVc4MyBMmrPFt6HNoZ4KfBepSfgl"
            },
            {
                "label": "BFSU on Facebook (Batch 26 Welcome)",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid02YMaNAZtysuAm7iNJEEkcGRGGLGqref4LMVpNHBizxMtva5ABdrdEyor3Teze2abHl"
            }
        ],
        "source": {
            "platform": "facebook",
            "url": "https://www.facebook.com/business.mrt/posts/pfbid02KLPU57uSCg9dhBHrKg2JfwvJm9fHVSgNGt5e2HVc4MyBMmrPFt6HNoZ4KfBepSfgl"
        },
        "reviewed": true,
        "showOnHome": true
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
        "summary": "62 participants completed Phase 3 of the National Entrepreneurship Development Programme hosted by the Department of Industrial Management with Union Bank and the National Innovation Agency.",
        "icon": "graduationCap",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Phase 3 of the collaborative entrepreneurship programme organised by the Department of Industrial Management, Faculty of Business, Union Bank, and the National Innovation Agency Sri Lanka concluded on 10 October 2026 at Auditorium 02, Faculty of Business, awarding certificates to 62 participants."
            }
        ],
        "sources": [
            {
                "label": "Faculty of Business on Facebook (NEDP Phase 3)",
                "url": "https://www.facebook.com/business.mrt/posts/pfbid03RTKTbYDyx4jYfTD6bE3stSoeQVdeUab2n4zBw7FZbfbsfAwVoSjp9ZCe8KeSNmCl"
            }
        ],
        "source": {
            "platform": "facebook",
            "url": "https://www.facebook.com/business.mrt/posts/pfbid03RTKTbYDyx4jYfTD6bE3stSoeQVdeUab2n4zBw7FZbfbsfAwVoSjp9ZCe8KeSNmCl"
        },
        "reviewed": true,
        "showOnHome": false
    },
    {
        "slug": "cba-forum-2026",
        "department": "DS",
        "society": "SOBA",
        "category": "National Forum",
        "title": "Colombo Business Analytics Forum (CBA Forum) 2026",
        "isoDate": "2026-10-27",
        "publishedDate": "2026-10-28",
        "status": "completed",
        "location": "The Pavilion at the Edge, Waters Edge",
        "summary": "Third annual national business analytics forum organised by the Society of Business Analytics (Department of Decision Sciences).",
        "icon": "sparkles",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The third annual Colombo Business Analytics Forum was organised by the Society of Business Analytics (SOBA) of the Department of Decision Sciences. The 2026 theme was “From AI to ROI: Unlocking Value Beyond Intelligence”, bridging enterprise AI adoption and measurable business return."
            },
            {
                "type": "paragraph",
                "text": "Venue: The Pavilion at the Edge, Waters Edge. Photographs and speaker details will be added once the organisers share them."
            },
            {
                "type": "link",
                "label": "Read the pre-event report in Daily News",
                "url": "https://dailynews.lk/2026/10/13/business/1044297/cba-forum-2026-ai-to-roi-unlocking-value-beyond-intelligence/"
            },
            {
                "type": "link",
                "label": "CBA Forum on Facebook",
                "url": "https://www.facebook.com/CBAForumlk"
            },
            {
                "type": "link",
                "label": "CBA Forum on LinkedIn",
                "url": "https://www.linkedin.com/company/cbaforum"
            }
        ],
        "sources": [
            {
                "label": "Daily News",
                "url": "https://dailynews.lk/2026/10/13/business/1044297/cba-forum-2026-ai-to-roi-unlocking-value-beyond-intelligence/"
            },
            {
                "label": "CBA Forum on Facebook",
                "url": "https://www.facebook.com/CBAForumlk"
            },
            {
                "label": "CBA Forum on LinkedIn",
                "url": "https://www.linkedin.com/company/cbaforum"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true
    },
    {
        "slug": "finnovate-summit-and-finchron-2026",
        "department": "IM",
        "society": "FSS",
        "category": "National Forum",
        "title": "Finnovate Summit 2026 & FinChron 2026",
        "isoDate": "2026-10-15",
        "publishedDate": "2026-10-15",
        "status": "completed",
        "location": "Rubert Peiries Auditorium (Main Auditorium), University of Moratuwa",
        "summary": "National FinTech and finance summit hosted by the Finance Students’ Society, with industry panels and the FinChron research storytelling competition.",
        "icon": "trophy",
        "cover": "/images/events/finnovate-summit-2026.webp",
        "coverCredit": "Finnovate Summit 2026 / Finance Students’ Society, UoM",
        "coverStatus": "pending",
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Finnovate Summit 2026 was hosted by the Finance Students’ Society (FSS) of the Department of Industrial Management for around 400 delegates. The programme included industry panels in English and Sinhala, a guest address by CFA Society Sri Lanka, and the FinChron 2026 Research Storytelling Competition."
            },
            {
                "type": "link",
                "label": "Finnovate Summit website",
                "url": "https://finnovatesummit.lk/"
            },
            {
                "type": "link",
                "label": "About the summit",
                "url": "https://finnovatesummit.lk/about.php"
            },
            {
                "type": "link",
                "label": "Venue details",
                "url": "https://finnovatesummit.lk/venue.php"
            }
        ],
        "sources": [
            {
                "label": "finnovatesummit.lk",
                "url": "https://finnovatesummit.lk/"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true
    },
    {
        "slug": "sobha-26",
        "department": "DS",
        "society": "SOBA",
        "category": "Cultural",
        "title": "SOBHA '26",
        "isoDate": "2026-09-16",
        "publishedDate": "2026-09-30",
        "status": "completed",
        "location": "University of Moratuwa",
        "summary": "Annual cultural and live music evening presented by the Society of Business Analytics. The full recording is on YouTube.",
        "icon": "sparkles",
        "cover": "/images/events/sobha-26-thumb.jpg",
        "coverCredit": "SOBA, YouTube @SocietyofBusinessAnalytics",
        "coverStatus": "pending",
        "gallery": [],
        "youtubeIds": [
            "NnEjv0584XM"
        ],
        "blocks": [
            {
                "type": "paragraph",
                "text": "SOBHA is the annual cultural and live performance evening of the Society of Business Analytics (SOBA). The full recording of the 2026 edition is published on SOBA’s YouTube channel."
            },
            {
                "type": "link",
                "label": "SOBA on YouTube",
                "url": "https://www.youtube.com/@SocietyofBusinessAnalytics"
            }
        ],
        "sources": [
            {
                "label": "Recording on YouTube",
                "url": "https://www.youtube.com/watch?v=NnEjv0584XM"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true
    },
    {
        "slug": "abhimantra-2026",
        "department": "MOT",
        "society": "BPMSS",
        "category": "Flagship Event",
        "title": "Abhimantra 2026",
        "isoDate": null,
        "publishedDate": "2026-11-01",
        "dateLabel": "Late 2026 · exact date to be confirmed",
        "year": 2026,
        "status": "completed",
        "location": "University of Moratuwa",
        "summary": "Flagship annual event of the BPM Students’ Society, coordinated by Batch 23.",
        "icon": "sparkles",
        "cover": "/images/events/abhimantra-2026-thumb.jpg",
        "coverCredit": "Title card by Poorna Lakshan and Koopika Puwaneshwaran (BPMSS Batch 23)",
        "coverStatus": "pending",
        "gallery": [],
        "youtubeIds": [
            "48QsKd2YLO4"
        ],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Abhimantra is the flagship annual event of the BPM Students’ Society (BPMSS). The 2026 edition was coordinated by Batch 23. The official title card was produced by Poorna Lakshan and Koopika Puwaneshwaran."
            },
            {
                "type": "paragraph",
                "text": "The exact date and recap photographs will be added once BPMSS confirms them."
            }
        ],
        "sources": [
            {
                "label": "Title card on YouTube",
                "url": "https://www.youtube.com/watch?v=48QsKd2YLO4"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true
    },
    {
        "slug": "capital-market-video-series-2026",
        "department": "IM",
        "society": "FSS",
        "category": "Educational Series",
        "title": "Capital Market Video Series 2026",
        "isoDate": null,
        "publishedDate": "2026-10-01",
        "dateLabel": "2026 · online series",
        "year": 2026,
        "status": "completed",
        "location": "YouTube (@FinnovateSummit26)",
        "summary": "Student-produced educational series from the Finance Students’ Society, building capital-market literacy ahead of Finnovate Summit 2026.",
        "icon": "book",
        "cover": null,
        "gallery": [],
        "youtubeIds": [
            "TW1G_JI1FM0",
            "wqNpQmkn-oA",
            "eh83xhsaPrA"
        ],
        "blocks": [
            {
                "type": "paragraph",
                "text": "A digital educational series produced by the Finance Students’ Society (FSS) to build capital-market literacy ahead of Finnovate Summit 2026. Episodes 05, 07 and 08 are embedded below; more are on the channel."
            },
            {
                "type": "link",
                "label": "Finnovate on YouTube",
                "url": "https://www.youtube.com/@FinnovateSummit26"
            }
        ],
        "sources": [
            {
                "label": "Episode 05",
                "url": "https://www.youtube.com/watch?v=TW1G_JI1FM0"
            },
            {
                "label": "Episode 07",
                "url": "https://www.youtube.com/watch?v=wqNpQmkn-oA"
            },
            {
                "label": "Episode 08",
                "url": "https://www.youtube.com/watch?v=eh83xhsaPrA"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true
    },
    {
        "slug": "icbr-2025",
        "department": "Faculty-wide",
        "society": "BRU",
        "category": "Research",
        "title": "8th International Conference on Business Research (ICBR 2025)",
        "isoDate": "2025-12-08",
        "publishedDate": "2026-05-15",
        "status": "completed",
        "location": "University of Moratuwa",
        "summary": "The Business Research Unit’s annual international conference. The inauguration ceremony is on YouTube.",
        "icon": "book",
        "cover": "/images/events/icbr-2025-thumb.jpg",
        "coverCredit": "Business Research Unit, YouTube @BRU-UOM",
        "coverStatus": "pending",
        "gallery": [],
        "youtubeIds": [
            "aP6dIs57UE0"
        ],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The 8th International Conference on Business Research (ICBR) was organised by the Business Research Unit of the Faculty of Business. The inauguration ceremony recording is below."
            },
            {
                "type": "link",
                "label": "ICBR website",
                "url": "https://icbr.uom.lk/"
            },
            {
                "type": "link",
                "label": "Digital Library record",
                "url": "https://dl.lib.uom.lk/items/e7f0505b-8829-41df-ab10-64d10511706e/full"
            }
        ],
        "sources": [
            {
                "label": "UoM Digital Library",
                "url": "https://dl.lib.uom.lk/items/e7f0505b-8829-41df-ab10-64d10511706e/full"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false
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
        "summary": "The official University of Moratuwa career fair, organised with the Career Guidance Unit and the Rotaract Club of UoM.",
        "icon": "users",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Are You Ready? is the University of Moratuwa’s official career fair, run by the Career Guidance Unit with the Rotaract Club of UoM."
            },
            {
                "type": "link",
                "label": "Career Guidance Unit",
                "url": "https://uom.lk/cgu"
            }
        ],
        "sources": [
            {
                "label": "UoM CGU",
                "url": "https://uom.lk/cgu/slideshow/career-guidance-unit"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false
    },
    {
        "slug": "cba-forum-2024",
        "department": "DS",
        "society": "SOBA",
        "category": "National Forum",
        "title": "Inaugural Colombo Business Analytics Forum (CBAF 2024)",
        "isoDate": "2024-08-19",
        "publishedDate": null,
        "status": "completed",
        "location": "Colombo",
        "summary": "The first edition of the national analytics forum organised by SOBA.",
        "icon": "sparkles",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The inaugural Colombo Business Analytics Forum was organised by the Society of Business Analytics (SOBA) of the Department of Decision Sciences."
            },
            {
                "type": "link",
                "label": "Daily News coverage",
                "url": "https://dailynews.lk/2024/08/19/business/610637/wia-systems-takes-center-stage-as-titlepartner-at-colombo-business-analytics-forum-supporting-future-leaders-in-business-analytics/"
            }
        ],
        "sources": [],
        "source": null,
        "reviewed": true,
        "showOnHome": false
    },
    {
        "slug": "cfa-affiliation-2024",
        "department": "IM",
        "society": "Department of IM",
        "category": "Achievement",
        "title": "Faculty welcomed into the CFA Institute University Affiliation Program",
        "isoDate": "2024-02-16",
        "publishedDate": null,
        "status": "completed",
        "location": "University of Moratuwa",
        "summary": "The Financial Services Management programme joined the CFA Institute University Affiliation Program.",
        "icon": "trophy",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The University of Moratuwa’s Financial Services Management programme was welcomed into the CFA Institute University Affiliation Program, which brings CFA student scholarships and Research Challenge support."
            },
            {
                "type": "link",
                "label": "CFA Society Sri Lanka announcement",
                "url": "https://cfasocietysrilanka.org/the-university-of-moratuwa-welcomed-into-the-cfa-institute-university-affiliation-program/"
            }
        ],
        "sources": [],
        "source": null,
        "reviewed": true,
        "showOnHome": false
    },
    {
        "slug": "fob-code-slam-2021",
        "department": "Faculty-wide",
        "society": "Faculty of Business",
        "category": "Hackathon",
        "title": "FoB Code Slam: first Faculty hackathon",
        "isoDate": "2021-04-09",
        "publishedDate": null,
        "status": "completed",
        "location": "Faculty of Business",
        "summary": "The first hackathon held by the Faculty of Business.",
        "icon": "sparkles",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "FoB Code Slam was the first hackathon held at the Faculty of Business."
            },
            {
                "type": "link",
                "label": "Faculty news & events archive",
                "url": "https://uom.lk/business/news-events"
            }
        ],
        "sources": [],
        "source": null,
        "reviewed": true,
        "showOnHome": false
    },
    {
        "slug": "adcon-2021-champions",
        "department": "Faculty-wide",
        "society": "Faculty of Business",
        "category": "Achievement",
        "title": "ADCON 2021 inter-university champions (Intake 2020)",
        "isoDate": null,
        "publishedDate": null,
        "dateLabel": "2021",
        "year": 2021,
        "status": "completed",
        "location": "Online / inter-university",
        "summary": "Faculty of Business students from Intake 2020 won the ADCON 2021 inter-university competition.",
        "icon": "trophy",
        "cover": "/images/events/adcon-2021-champions.webp",
        "coverCredit": "Faculty of Business, University of Moratuwa (uom.lk/business)",
        "coverStatus": "pending",
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Students of Faculty of Business Intake 2020 were crowned champions at ADCON 2021."
            },
            {
                "type": "link",
                "label": "Source",
                "url": "https://itum.mrt.ac.lk/node/857"
            }
        ],
        "sources": [],
        "source": null,
        "reviewed": true,
        "showOnHome": false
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
        "location": "University of Moratuwa",
        "summary": "A talent show by the first batch of the Faculty of Business.",
        "icon": "users",
        "cover": "/images/events/sahas-roo-2017.webp",
        "coverCredit": "Faculty of Business, University of Moratuwa (uom.lk/business)",
        "coverStatus": "pending",
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Sahas Roo was the talent show of Batch 17, the first intake of the Faculty of Business."
            },
            {
                "type": "link",
                "label": "Faculty news & events archive",
                "url": "https://uom.lk/business/news-events"
            }
        ],
        "sources": [],
        "source": null,
        "reviewed": true,
        "showOnHome": false
    },
    {
        slug: "hanthana-trip-batch-24",
        department: "Faculty-wide",
        society: "BFSU",
        category: "Social",
        title: "Hanthana trip batch 24. මොරටු සුළඟ හන්තානට🌳🍂",
        isoDate: "2026-01-24",
        status: "completed",
        location: "Hanthana Mountain Range",
        summary: "A successful beginning to a promising year, strengthening the bonds of brotherhood.",
        icon: "users",
        cover: "/images/hanthana-trip.webp",
        gallery: [],
        blocks: [
            {
                type: "paragraph",
                text: "සාර්ථක වසරක ආරම්භය සනිටුහන් කරමින් මොරටුව විශ්වවිද්‍යාලයීය ව්‍යාපාර පීඨ 24 කණ්ඩායමේ හන්තාන චාරිකාව 2026 ජනවාරි මස 24 වන දින සහෝදරත්වයේ සහ සුන්දර මතක රැසක එකතුවෙන් නිමා විය❤️."
            },
            { type: "paragraph", text: "ව්‍යාපාර පීඨ ශිෂ්‍ය සංගමය\nමොරටුව විශ්වවිද්‍යාලය" },
            {
                type: "paragraph",
                text: "Many amazing memories were captured during the Hanthana trip of 24 batch of the Moratuwa Business Faculty on the 24th of January, 2026. A successful beginning to a promising year, strengthening the bonds of brotherhood. ❤"
            },
            { type: "paragraph", text: "Business Faculty Students' Union\nUniversity of Moratuwa." },
            {
                type: "link",
                label: "View the full album on Facebook",
                url: "https://www.facebook.com/share/p/1DW9LVobGK/?mibextid=wwXIfr"
            }
        ],
        source: { platform: "facebook", url: "https://www.facebook.com/share/p/1DW9LVobGK/?mibextid=wwXIfr" },
        reviewed: true,
        showOnHome: true
    },
    {
        slug: "sarasavi-panhida-2025",
        department: "Faculty-wide",
        society: "BFSU",
        category: "Community Service",
        title: "සරසවි පන්හිඳ 2025",
        isoDate: "2025-04-08",
        isoEndDate: "2025-04-11",
        status: "completed",
        location: "Bandarawela & Mullaitivu",
        summary: "අධ්‍යාපනයේ වසන්තය ගෙනයන්නට, 'සරසවියක් වන්නට, සරසවියෙන් සවියක්' අධ්‍යාපනික සත්කාරය.",
        icon: "file",
        cover: null,
        gallery: [],
        blocks: [
            { type: "heading", text: "සරසවි පන්හිඳ 2025" },
            {
                type: "paragraph",
                text: "හීන පොදිබැඳුණු ජීවිත මිටියාවත්වලට,\nඅධ්‍යාපනයේ වසන්තය ගෙනයන්නට,\nසවියක්-අත්වැලක් වූ,\nඅනේක-නෙක විධ,\nඋපකාර-සත්කාරයන්ට,\nසියදහස්වාරයක් තුතියි!"
            },
            {
                type: "paragraph",
                text: "ඒ අංකුර ජීවිත මතුයම් දිනක,\nහැඩී-වැඩී රූස්ස ගස් ලෙසින,\nසෙවන-සිසිලස උදාකරමින්,\nතනා නිමවයි අප පැතූ හෙටදින!"
            },
            {
                type: "paragraph",
                text: "\"සරසවියක් වන්නට, සරසවියෙන් සවියක්\" යන තේමාව යටතේ මොරටුව විශ්වවිද්‍යාලයීය ව්‍යාපාර පීඨ ශිෂ්‍ය සංගමය විසින් සංවිධානය කළ \"සරසවි පන්හිඳ\" අධ්‍යාපනික සත්කාරය පසුගියදා සාර්ථකව නිමාවිය."
            },
            {
                type: "paragraph",
                text: "2025 උසස්පෙළ විභාගය සඳහා සිංහල සහ ඉංග්‍රීසි මාධ්‍යයෙන් මුහුණදෙන සොයුරු සොයුරියන් වෙනුවෙන් අප්‍රේල් 08 සහ 09 යන දෙදින තුළ බණ්ඩාරවෙල මධ්‍ය විද්‍යාලයේදී මෙන්ම, දෙමළ මාධ්‍යයෙන් මුහුණ දෙන සොයුරු සොයුරියන් වෙනුවෙන් අප්‍රේල් 09 සහ 11 යන දෙදින තුළ මුලතිව් උදයාර්කාඩු මහා විද්‍යාලය තුළදී, සොයුරු සොයුරියන් සියයකට අධික ප්‍රමාණයකගේ සහභාගීත්වයෙන් යුතුව \"සරසවි පන්හිඳ\" අධ්‍යාපනික සත්කාරය සාර්ථකව පැවැත්වුණි."
            },
            {
                type: "paragraph",
                text: "පුංචි හිත්වල, විසල් සිහින විචිත්‍රවත් කරන්නට සරසවි පන්හිඳට නන් අයුරින් සවියක් වූ සියලු දෙනාටමත්, මොරටුව විශ්වවිද්‍යාලයේ ව්‍යාපාර පීඨයේ සියලුම සොයුරු සොයුරියන්ටත් අපගේ කෘතඥපූර්වක ස්තූතිය!"
            },
            { type: "paragraph", text: "තවත් මෙවැනි අධ්‍යාපනික සත්කාරයක් සමඟින් නුදුරේම මුණගැසෙමු." },
            { type: "paragraph", text: "ව්‍යාපාර පීඨ ශිෂ්‍ය සංගමය\nමොරටුව විශ්වවිද්‍යාලය." },
            { type: "divider" },
            { type: "heading", text: "பல்கலைக்கழக பன்ஹிந்த 2025" },
            {
                type: "paragraph",
                text: "கனவுகளில் சிக்கிய வாழ்க்கையின் பள்ளத்தாக்குகளுக்கு,\nகல்வியின் வசந்தத்தை கொண்டு வர,\nஒரு வலிமை - ஒரு உதவி கரம்,\nபல, பல வழிகளில்,\nஉதவியாளர்களுக்கு,\nநூறாயிரம் முறை நன்றி!"
            },
            {
                type: "paragraph",
                text: "அந்த துளிர்க்கும் வாழ்க்கை ஒரு நாள் வெளிப்படும்,\nஅழகான மரங்கள் போல் வளர்ந்து,\nநிழலையும் குளிர்ச்சியையும் தருகிறது,\nநாம் விரும்பும் நாளை இறுதியாக வந்துவிட்டது!"
            },
            {
                type: "paragraph",
                text: "\"பல்கலைக்கழகமாக மாறுவதற்கு பல்கலைக்கழகத்தில் இருந்து பலம்\" என்ற தொனிப்பொருளில் மொரட்டுவ பல்கலைக்கழகத்தின் வணிக பீட மாணவர் ஒன்றியத்தினால் ஏற்பாடு செய்யப்பட்ட \"பல்கலைக்கழக பன்ஹிந்த\" கல்வி நிகழ்வு அண்மையில் வெற்றிகரமாக நிறைவுற்றது."
            },
            {
                type: "paragraph",
                text: "2025ஆம் ஆண்டுக்கான உயர்தரப் பரீட்சைக்கு சிங்கள மொழி மற்றும் ஆங்கில மொழி மூலமும், தமிழ் மொழி மூலமும் நூற்றுக்கணக்கான சிங்கள தமிழ்ச் சகோதர சகோதரிகளுக்கான \"சரசவி பன்ஹிந்த\" கல்வி நிகழ்வு ஏப்ரல் 08 மற்றும் 09 ஆம் திகதிகளில் பண்டாரவளை மத்திய கல்லூரியிலும், 09 மற்றும் 11 ஆம் திகதிகளில் உடையார்கட்டு மகா வித்தியாலயத்திலும் சிறப்பாக நடைபெற்றது."
            },
            {
                type: "paragraph",
                text: "சிறிய மனங்களில் பெரிய கனவுகளை நனவாக்க பல்கலைக்கழக சமூகத்திற்கு பல்வேறு வழிகளில் பலமாக விளங்கும் அனைவருக்கும் மற்றும் மொரட்டுவைப் பல்கலைக்கழக வணிகவியல் பீட சகோதர சகோதரிகள் அனைவருக்கும் எமது மனமார்ந்த நன்றிகள்!"
            },
            { type: "paragraph", text: "இது போன்ற மற்றொரு கல்வி நிகழ்வுடன் விரைவில் சந்திப்போம்." },
            { type: "paragraph", text: "வணிகபீட மாணவர் சங்கம்\nமொரட்டுவ பல்கலைக்கழகம்." },
            {
                type: "link",
                label: "View more photos on Facebook",
                url: "https://www.facebook.com/share/p/1Ap6F9neTS/"
            }
        ],
        source: { platform: "facebook", url: "https://www.facebook.com/share/p/1Ap6F9neTS/" },
        reviewed: true,
        showOnHome: true
    },
    {
        slug: "bfsu-cricket-match-2025",
        department: "Faculty-wide",
        society: "BFSU",
        category: "Sports",
        title: "BFSU Cricket Match 2025",
        isoDate: null,
        status: "completed",
        location: "University Ground",
        summary: "The annual inter-batch cricket tournament full of excitement and sportsmanship.",
        icon: "users",
        cover: null,
        gallery: [],
        blocks: [
            {
                type: "paragraph",
                text: "The highly anticipated BFSU Cricket Match 2025 concluded with thrilling performances from all batches."
            }
        ],
        source: null,
        reviewed: true,
        showOnHome: true
    },
    {
        slug: "kodu-heena",
        department: "Faculty-wide",
        society: "BFSU",
        category: "Cultural",
        title: "Kodu Heena",
        isoDate: null,
        status: "completed",
        location: "UoM Premises",
        summary: "A special evening dedicated to performing arts and musical excellence.",
        icon: "heart",
        cover: null,
        gallery: [],
        blocks: [
            {
                type: "paragraph",
                text: "Kodu Heena brought the faculty together for a breathtaking evening of music, drama, and extraordinary performances."
            }
        ],
        source: null,
        reviewed: true,
        showOnHome: true
    },
    {
        slug: "wasath-hiru-mangalyaya-2025",
        department: "Faculty-wide",
        society: "BFSU",
        category: "Cultural",
        title: "වසත් හිරු මංගල්‍යය 2025",
        isoDate: "2025-05-01",
        status: "completed",
        location: "Faculty Premises",
        summary: "නැටුම්, ගැයුම්, වැයුම් මැද අවුරුදු සිරි සමරමින්, සතුට සහ සිනහව පිරුණු සොඳුරු මතකයන්...",
        icon: "calendar",
        cover: null,
        gallery: [],
        blocks: [
            { type: "paragraph", text: "🌞🌞 වසත් හිරු මංගල්‍යය 2025 🌞🌞", bold: true },
            {
                type: "paragraph",
                text: "පසුගිය මැයි මස පළමුවැනි දින ව්‍යාපාර පීඨ ශිෂ්‍ය සංගමය විසින් සංවිධානය කළ වසත් හිරු මංගල්‍යය 2025 සාර්ථකව නිමා විය."
            },
            {
                type: "paragraph",
                text: "නැටුම්, ගැයුම්, වැයුම් මැද අවුරුදු සිරි සමරමින්, සතුට සහ සිනහව පිරුණු සොඳුරු මතකයන් සනිටුහන් වූ මොහොත මෙසේ විය......."
            },
            { type: "paragraph", text: "ව්‍යාපාර පීඨ ශිෂ්‍ය සංගමය\nමොරටුව විශ්වවිද්‍යාලය" },
            {
                type: "link",
                label: "View more photos on Facebook",
                url: "https://www.facebook.com/share/p/1B9HzirGrd/"
            }
        ],
        source: { platform: "facebook", url: "https://www.facebook.com/share/p/1B9HzirGrd/" },
        reviewed: true,
        showOnHome: true
    },
    {
        slug: "iced-coffee-dansala-2025",
        department: "Faculty-wide",
        society: "BFSU",
        category: "Community",
        title: "Iced Coffee දන්සල'2025",
        isoDate: "2025-07-31",
        status: "completed",
        location: "University Premises",
        summary: "The Business Faculty organized its first-ever Iced Coffee Dansala, successfully bringing the community together.",
        icon: "coffee",
        cover: null,
        gallery: [],
        blocks: [
            {
                type: "paragraph",
                text: "මොරටුව විශ්වවිද්‍යාලයීය ව්‍යාපාර පීඨ සහෝදරත්වය විසින් සංවිධානය කරනු ලැබූ Iced Coffee දන්සල'2025, ජූලී මස 31 වන දින ඉතා සාර්ථක අයුරින් පවත්වනු ලැබීය."
            },
            {
                type: "paragraph",
                text: "අප ව්‍යාපාර පීඨය විසින් ප්‍රථම වරට පවත්වනු ලැබු මෙම කර්තව්‍යයේ සංවිධායක කටයුතු 24 කණ්ඩායම විසින් සිදුකරනු ලැබූ අතර, පීඨයේ සියලු සිසුන්ගේ සහයෝගය ද ඇතිව එදින කටයුතු මෙසේ සාර්ථකව දිගහැරන ලදී."
            },
            { type: "paragraph", text: "ව්‍යාපාර පීඨ ශිෂ්‍ය සංගමය\nමොරටුව විශ්වවිද්‍යාලය" },
            {
                type: "link",
                label: "View the full album on Facebook",
                url: "https://www.facebook.com/share/p/1GkgHs59Dv/"
            }
        ],
        source: { platform: "facebook", url: "https://www.facebook.com/share/p/1GkgHs59Dv/" },
        reviewed: true,
        showOnHome: true
    }
    ];
