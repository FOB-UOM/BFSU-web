// ─────────────────────────────────────────────────────────────────────────────
// NEWS & ANNOUNCEMENTS — edit this file to add, change or remove news items.
// Full instructions: CONTENT_UPDATE_GUIDE.md
//
// RULES
//  • Put the NEWEST item at the TOP of the list — the site shows items in file order.
//  • slug      : lowercase-with-dashes, unique, never change once published (it is the URL).
//  • isoDate   : "YYYY-MM-DD" or null. NEVER guess a date — use null if you do not know it.
//  • dateLabel : optional text shown instead of the formatted date (e.g. "Incident date: …").
//  • icon      : one of the keys in src/utils/iconKeys.js.
//  • cover     : "/images/news/xyz.webp" or null.  gallery: array of image paths.
//  • blocks    : the article body. Types: paragraph | heading | list | link | divider  (see RichContent).
//  • source    : where the text came from, e.g. { platform: "facebook", url: "https://…" } or null.
//  • reviewed  : MUST be true for an item to appear on the site. AI-drafted items start as false
//                and are flipped to true only by a human editor after checking them.
//  • showOnHome: false hides it from the Home preview but keeps it on /news.
//  • department : "Faculty-wide" | "DS" | "IM" | "MOT"; society: "BFSU" | "SOBA" | "FSS" | "BPMSS" | "BRU" | other text (filters on /news).
//  • publishedDate : when the notice was published (YYYY-MM-DD). eventDate (optional) : the date of the thing it reports. Keep them separate.
//  • sources : [{ label, url }] links shown under the article.
// Do NOT import anything in this file. It must stay plain data.
// ─────────────────────────────────────────────────────────────────────────────

export const newsData =
[
    {
        "slug": "ugs-exam-timetables-dec-2026",
        "department": "Faculty-wide",
        "society": "UGS Division",
        "title": "Rescheduled examination timetable (1 Dec 2026) and Semester 2, 4, 6 and 8 schedules",
        "isoDate": "2026-12-01",
        "publishedDate": "2026-12-01",
        "category": "Academic",
        "summary": "Updated examination timetables are published on the Undergraduate Studies portal.",
        "icon": "calendar",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Updated examination timetables for Semesters 2, 4, 6 and 8, together with the rescheduled timetable for 1 December 2026, are published on the Undergraduate Studies (UGS) portal. Always check the portal for the latest version."
            },
            {
                "type": "link",
                "label": "Undergraduate Studies portal",
                "url": "https://uom.lk/business/undergraduate-studies"
            }
        ],
        "sources": [
            {
                "label": "Undergraduate Studies portal",
                "url": "https://uom.lk/business/undergraduate-studies"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true
    },
    {
        "slug": "insurechamp-2026-second-runner-up",
        "department": "IM",
        "society": "FSS",
        "title": "Faculty of Business team wins 2nd Runner-Up at InsureChamp 2026",
        "isoDate": "2026-11-26",
        "publishedDate": "2026-11-26",
        "eventDate": "2026-11-25",
        "category": "Achievement",
        "summary": "Undergraduates from the Department of Industrial Management won Second Runner-Up, Best TikTok Video, and Most Elegant Team at the IRCSL Inter-University Insurance Quiz Competition.",
        "icon": "trophy",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "A team of eight undergraduates from the Department of Industrial Management (Financial Services Management), Faculty of Business, represented the University of Moratuwa at InsureChamp 2026 — the inter-university insurance quiz competition organised by the Insurance Regulatory Commission of Sri Lanka (IRCSL) at BMICH on 25 November 2026."
            },
            {
                "type": "paragraph",
                "text": "The team secured the Second Runner-Up Award in the quiz competition alongside the Best TikTok Video Award and recognition as Most Elegant Team."
            }
        ],
        "sources": [
            {
                "label": "Faculty of Business on Facebook (InsureChamp 2026)",
                "url": "https://www.facebook.com/business.mrt/posts/pfbid0EY829wjr9aiM7vjgHZ5gLhSsfji5JhmcFGo5H53bVdMXbFRsK5qtZMEZKAbFH3jNl"
            },
            {
                "label": "BFSU on Facebook (InsureChamp 2026)",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid0SAvxWEFGYaiQV69kCfNBGSRwrc7sjzALJjgcfqAs8fYxZb3x1XUBgyNHyvX9rLs7l"
            }
        ],
        "source": {
            "platform": "facebook",
            "url": "https://www.facebook.com/business.mrt/posts/pfbid0EY829wjr9aiM7vjgHZ5gLhSsfji5JhmcFGo5H53bVdMXbFRsK5qtZMEZKAbFH3jNl"
        },
        "reviewed": true,
        "showOnHome": true
    },
    {
        "slug": "inter-university-championship-2026",
        "department": "Faculty-wide",
        "society": "BFSU",
        "title": "University of Moratuwa wins Men’s Championship and 1st Runner-Up Overall at Inter-University Championship 2026",
        "isoDate": "2026-11-17",
        "publishedDate": "2026-11-17",
        "category": "Sports",
        "summary": "BFSU congratulated UoM athletes on securing the Men’s Championship and 1st Runner-Up in the overall points table at the Inter-University Championship 2026.",
        "icon": "trophy",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The University of Moratuwa secured 1st Runner-Up in the Overall Points Table and emerged as Men’s Champions at the Inter-University Championship 2026. The Business Faculty Students’ Union joined the Moratuwa Students’ Union in congratulating all athletes and Faculty of Business competitors who represented the university."
            }
        ],
        "sources": [
            {
                "label": "BFSU on Facebook",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid0c7LmWg6ee6SyHQ5vMqNZ1Fcktc9oEKJSZUqCmU9JC6wCk3UF7ZbbK8kL4qM8kaVfl"
            }
        ],
        "source": {
            "platform": "facebook",
            "url": "https://www.facebook.com/BfacMora/posts/pfbid0c7LmWg6ee6SyHQ5vMqNZ1Fcktc9oEKJSZUqCmU9JC6wCk3UF7ZbbK8kL4qM8kaVfl"
        },
        "reviewed": true,
        "showOnHome": true
    },
    {
        "slug": "prof-gayithri-kuruppu-appointed-4th-dean",
        "department": "Faculty-wide",
        "society": "Faculty of Business",
        "title": "Prof. (Mrs.) Gayithri Kuruppu appointed 4th Dean of the Faculty of Business",
        "isoDate": "2026-09-15",
        "publishedDate": "2026-09-15",
        "category": "Governance",
        "summary": "Prof. G.N. Kuruppu assumed duties as the fourth Dean, succeeding Prof. G.D. Samarasinghe.",
        "icon": "users",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Prof. (Mrs.) G.N. Kuruppu assumed duties as the fourth Dean of the Faculty of Business on 15 September 2026, succeeding Prof. G.D. Samarasinghe."
            },
            {
                "type": "link",
                "label": "University of Moratuwa announcement",
                "url": "https://uom.lk/university_news/prof-mrs-gayithri-kuruppu-appointed-new-dean-faculty-business"
            }
        ],
        "sources": [
            {
                "label": "University of Moratuwa announcement",
                "url": "https://uom.lk/university_news/prof-mrs-gayithri-kuruppu-appointed-new-dean-faculty-business"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true,
        "eventDate": "2026-09-15"
    },
    {
        "slug": "first-fsm-cohort-batch-20-graduates",
        "department": "IM",
        "society": "Department of Industrial Management",
        "title": "First cohort of Financial Services Management (Batch 20) graduates",
        "isoDate": "2026-02-16",
        "publishedDate": "2026-02-16",
        "category": "Milestone",
        "summary": "The Department of Industrial Management celebrated the graduation of its first FSM batch.",
        "icon": "trophy",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The Department of Industrial Management celebrated the graduation of Batch 20, the first cohort of BBSc (Hons) in Financial Services Management."
            },
            {
                "type": "link",
                "label": "Department of Industrial Management",
                "url": "https://uom.lk/im"
            }
        ],
        "sources": [
            {
                "label": "Department of Industrial Management",
                "url": "https://uom.lk/im"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true
    },
    {
        "slug": "uom-research-week-2026-icbr",
        "department": "Faculty-wide",
        "society": "BRU",
        "title": "University of Moratuwa Research Week 2026 features the Faculty’s ICBR",
        "isoDate": "2026-11-01",
        "publishedDate": "2026-11-01",
        "category": "Research",
        "summary": "Research Week 2026 included the Faculty of Business’s International Conference on Business Research.",
        "icon": "book",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The University of Moratuwa’s 48th Inaugural Lecture Series & Research Week 2026 featured the Faculty of Business’s International Conference on Business Research (ICBR). Exact dates of the 9th ICBR are still to be confirmed."
            },
            {
                "type": "link",
                "label": "Daily FT report",
                "url": "https://www.ft.lk/business/University-of-Moratuwa-hosts-48th-Inaugural-lecture-series-Research-Week-2026/34-801116"
            }
        ],
        "sources": [
            {
                "label": "Daily FT report",
                "url": "https://www.ft.lk/business/University-of-Moratuwa-hosts-48th-Inaugural-lecture-series-Research-Week-2026/34-801116"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true
    },
    {
        "slug": "slfjbe-2019-champions",
        "department": "Faculty-wide",
        "society": "Faculty of Business",
        "title": "Faculty wins the first Sri Lanka Forum of Junior Business Economists",
        "isoDate": "2019-09-02",
        "publishedDate": "2019-09-02",
        "category": "Achievement",
        "summary": "The Faculty of Business emerged champions at the very first SLFJBE.",
        "icon": "trophy",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The Faculty of Business of the University of Moratuwa emerged champions at the very first Sri Lanka Forum of Junior Business Economists."
            },
            {
                "type": "link",
                "label": "University of Moratuwa announcement",
                "url": "https://uom.lk/university_news/faculty-business-university-moratuwa-emerged-champions-very-first-sri-lanka-forum"
            }
        ],
        "sources": [
            {
                "label": "University of Moratuwa announcement",
                "url": "https://uom.lk/university_news/faculty-business-university-moratuwa-emerged-champions-very-first-sri-lanka-forum"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true
    },
    {
        slug: "colours-award-winners-2025",
        department: "Faculty-wide",
        society: "BFSU",
        title: "Congratulations to the Colours Award winners - 2025!",
        isoDate: null,
        category: "Achievement",
        summary: "May your journey continue to shine with success and inspiration.",
        icon: "trophy",
        cover: "/images/colours-2025-1.webp",
        gallery: [
            "/images/colours-2025-1.webp",
            "/images/colours-2025-2.webp",
            "/images/colours-2025-3.webp"
        ],
        blocks: [
            { type: "paragraph", text: "Congratulations to the Colours Award winners - 2025!" },
            { type: "paragraph", text: "May your journey continue to shine with success and inspiration." }
        ],
        source: null,
        reviewed: true,
        showOnHome: true
    },
    {
        slug: "urgent-safety-alert",
        department: "Faculty-wide",
        society: "BFSU",
        title: "URGENT SAFETY ALERT: ATTEMPTED ROBBERIES",
        isoDate: "2026-03-12",
        dateLabel: "Incident date: 12 March 2026",
        category: "Security",
        summary: "Please be extremely careful. There have been incident (2026.03.12) of armed robbers targeting students.",
        icon: "alert",
        cover: null,
        gallery: [],
        blocks: [
            { type: "paragraph", text: "🚨 URGENT SAFETY ALERT: ATTEMPTED ROBBERIES 🚨", bold: true },
            {
                type: "paragraph",
                text: "Please be extremely careful. There have been incident (2026.03.12) of armed robbers targeting students heading back to their boarding places."
            },
            { type: "paragraph", text: "⚠️ 1. PLEASE ENSURE YOUR SAFETY & DO NOT WALK ALONE.", bold: true },
            { type: "paragraph", text: "⚠️ 2. THEFTS IN THE LIBRARY:", bold: true },
            {
                type: "paragraph",
                text: "We have also received reports of money being stolen inside the university library."
            },
            {
                type: "paragraph",
                text: "Please DO NOT leave your wallets, phones, or important belongings unattended in common areas or on desks, even for a short break. Always keep them with you."
            },
            {
                type: "paragraph",
                text: "📢 Union has officially informed all university administration and Police stations, urging them to immediately address this and increase security in the area."
            },
            { type: "paragraph", text: "-MSU-", italic: true }
        ],
        source: null,
        reviewed: true,
        showOnHome: true
    },
    {
        slug: "student-feedback-form",
        department: "Faculty-wide",
        society: "BFSU",
        title: "Faculty of Business – Student Feedback Form",
        isoDate: null,
        category: "Feedback",
        summary: "The Business Faculty Students’ Union invites all students to share their feedback, concerns, complaints, and suggestions.",
        icon: "link",
        cover: null,
        gallery: [],
        blocks: [
            { type: "paragraph", text: "📢 Faculty of Business – Student Feedback Form", bold: true },
            {
                type: "paragraph",
                text: "The Business Faculty Students’ Union, University of Moratuwa, invites all students to share their feedback, concerns, complaints, and suggestions to help improve the academic and student experience."
            },
            { type: "paragraph", text: "🔗 Submit your response here:", bold: true },
            {
                type: "link",
                label: "https://forms.gle/uPNxwgi6P3wp8HAA8",
                url: "https://forms.gle/uPNxwgi6P3wp8HAA8"
            },
            {
                type: "paragraph",
                text: "Your input is valuable and will help us work towards positive improvements."
            },
            { type: "paragraph", text: "Business Faculty Students’ Union\nUniversity of Moratuwa" }
        ],
        source: null,
        reviewed: true,
        showOnHome: true
    }
    ];
