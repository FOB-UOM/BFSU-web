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
        "title": "December 2026 exam timetables (archive)",
        "isoDate": null,
        "publishedDate": null,
        "category": "Academic",
        "summary": "The Undergraduate Studies Division links a rescheduled timetable for 1 December and separate schedules for semesters 2, 4, 6 and 8.",
        "icon": "calendar",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The Undergraduate Studies Division links a rescheduled timetable for 1 December and separate schedules for semesters 2, 4, 6 and 8."
            },
            {
                "type": "paragraph",
                "text": "For current examination dates, check the latest schedule for your semester on the Undergraduate Studies page."
            }
        ],
        "sources": [
            {
                "label": "FoB · undergraduate studies",
                "url": "https://uom.lk/business/undergraduate-studies"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false,
        "eventDate": "2026-12-01",
        "dateLabel": "Exam · 1 December 2026",
        "year": 2026
    },
    {
        "slug": "insurechamp-2026-second-runner-up",
        "department": "IM",
        "society": "BFSU",
        "title": "Faculty of Business team wins 2nd Runner-Up at InsureChamp 2026",
        "isoDate": null,
        "publishedDate": "2026-11-26",
        "eventDate": "2026-11-25",
        "category": "Achievement",
        "summary": "Industrial Management students represented Moratuwa in the IRCSL insurance quiz at BMICH and placed third.",
        "icon": "trophy",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Industrial Management students represented Moratuwa in the IRCSL insurance quiz at BMICH and placed third."
            },
            {
                "type": "paragraph",
                "text": "Eight students took part at BMICH on 25 November. BFSU congratulated the team the next day, and the Faculty published its account on 30 November."
            }
        ],
        "sources": [
            {
                "label": "InsureChamp • Union account",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid0SAvxWEFGYaiQV69kCfNBGSRwrc7sjzALJjgcfqAs8fYxZb3x1XUBgyNHyvX9rLs7l"
            },
            {
                "label": "InsureChamp • Faculty account",
                "url": "https://www.facebook.com/business.mrt/posts/pfbid0EY829wjr9aiM7vjgHZ5gLhSsfji5JhmcFGo5H53bVdMXbFRsK5qtZMEZKAbFH3jNl"
            },
            {
                "label": "Daily FT · InsureChamp",
                "url": "https://www.ft.lk/financial-services/IRCSL-concludes-InsureChamp-2026-with-152-undergraduates-from-19-universities/42-800838"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true,
        "year": 2026
    },
    {
        "slug": "inter-university-championship-2026",
        "department": "Faculty-wide",
        "society": "BFSU",
        "title": "Moratuwa takes the men’s title and second place overall",
        "isoDate": null,
        "publishedDate": "2026-11-17",
        "category": "Sports",
        "summary": "BFSU shared the University Students’ Union’s results from the 2026 Inter-University Championship.",
        "icon": "trophy",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "BFSU shared the University Students’ Union’s results from the 2026 Inter-University Championship."
            },
            {
                "type": "paragraph",
                "text": "The University Students’ Union reported that Moratuwa won the men’s championship and finished second on overall points. The announcement covers the University team across faculties."
            }
        ],
        "sources": [
            {
                "label": "Inter-University Championship 2026",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid0c7LmWg6ee6SyHQ5vMqNZ1Fcktc9oEKJSZUqCmU9JC6wCk3UF7ZbbK8kL4qM8kaVfl"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true,
        "eventDate": null,
        "year": 2026
    },
    {
        "slug": "prof-gayithri-kuruppu-appointed-4th-dean",
        "department": "Faculty-wide",
        "society": "Faculty of Business",
        "title": "Prof. (Mrs.) Gayithri Kuruppu appointed 4th Dean of the Faculty of Business",
        "isoDate": null,
        "publishedDate": "2026-09-18",
        "category": "Governance",
        "summary": "Prof. Gayithri Kuruppu became the fourth Dean of the Faculty of Business with effect from 15 September 2026.",
        "icon": "users",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Prof. Gayithri Kuruppu became the fourth Dean of the Faculty of Business with effect from 15 September 2026."
            }
        ],
        "sources": [
            {
                "label": "UoM · Dean appointment",
                "url": "https://uom.lk/university_news/prof-mrs-gayithri-kuruppu-appointed-new-dean-faculty-business"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false,
        "eventDate": "2026-09-15",
        "year": 2026
    },
    {
        "slug": "first-fsm-cohort-batch-20-graduates",
        "department": "IM",
        "society": "Department of Industrial Management",
        "title": "First cohort of Financial Services Management (Batch 20) graduates",
        "isoDate": null,
        "publishedDate": null,
        "category": "Milestone",
        "summary": "The first FSM cohort, Batch 20, graduated during the University’s 46th General Convocation at BMICH.",
        "icon": "trophy",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The first FSM cohort, Batch 20, graduated during the University’s 46th General Convocation at BMICH."
            }
        ],
        "sources": [
            {
                "label": "IM · first FSM convocation",
                "url": "https://uom.lk/im/banner/first-batch-financial-services-management-graduates-celebrated-46th-general-convocation"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false,
        "eventDate": "2025-12-18",
        "dateLabel": "Graduation · 18 December 2025",
        "year": 2025
    },
    {
        "slug": "uom-research-week-2026-icbr",
        "department": "Faculty-wide",
        "society": "BRU",
        "title": "University of Moratuwa Research Week 2026 features the Faculty’s ICBR",
        "isoDate": null,
        "publishedDate": "2026-12-07",
        "category": "Research",
        "summary": "Daily FT includes the International Conference on Business Research in its account of Research Week.",
        "icon": "book",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Daily FT includes the International Conference on Business Research in its account of Research Week."
            },
            {
                "type": "paragraph",
                "text": "The Faculty’s Business Research Unit held workshops and a conference on 25 and 26 November. Daily FT covered the wider University programme on 7 December."
            }
        ],
        "sources": [
            {
                "label": "Daily FT · Research Week",
                "url": "https://www.ft.lk/business/University-of-Moratuwa-hosts-48th-Inaugural-lecture-series-Research-Week-2026/34-801116"
            },
            {
                "label": "Ninth International Conference on Business Research",
                "url": "https://www.facebook.com/business.mrt/posts/pfbid036Lp2tpZgF3GEEW7e6f8HK2KFyfgyLyqid6abZMBFFvkryaiPAypyiqqHZuGt9dol"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false,
        "eventDate": null,
        "year": 2026
    },
    {
        "slug": "slfjbe-2019-champions",
        "department": "Faculty-wide",
        "society": "Faculty of Business",
        "title": "Faculty wins the first Sri Lanka Forum of Junior Business Economists",
        "isoDate": null,
        "publishedDate": "2019-09-02",
        "category": "Achievement",
        "summary": "Moratuwa’s Faculty of Business won the first Sri Lanka Forum of Junior Business Economists.",
        "icon": "trophy",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Moratuwa’s Faculty of Business won the first Sri Lanka Forum of Junior Business Economists."
            },
            {
                "type": "paragraph",
                "text": "The competition took place on 15 August. The University published its report on 2 September."
            }
        ],
        "sources": [
            {
                "label": "UoM · SLFJBE",
                "url": "https://uom.lk/university_news/faculty-business-university-moratuwa-emerged-champions-very-first-sri-lanka-forum"
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false,
        "eventDate": "2019-08-15",
        "year": 2019
    },
    {
        "slug": "colours-award-winners-2025",
        "department": "Faculty-wide",
        "society": "BFSU",
        "title": "Congratulations to the Colours Award winners - 2025!",
        "isoDate": null,
        "category": "Achievement",
        "summary": "BFSU’s archive holds three congratulatory graphics for the 2025 Colours Awards.",
        "icon": "trophy",
        "cover": "/images/colours-2025-1.webp",
        "gallery": [
            "/images/colours-2025-1.webp",
            "/images/colours-2025-2.webp",
            "/images/colours-2025-3.webp"
        ],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Congratulations to the Colours Award winners - 2025!"
            },
            {
                "type": "paragraph",
                "text": "May your journey continue to shine with success and inspiration."
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": true,
        "publishedDate": null,
        "eventDate": null,
        "year": 2025,
        "sources": [],
        "coverCredit": "BFSU · congratulatory graphics for Batches 24, 22 and 23"
    },
    {
        "slug": "urgent-safety-alert",
        "department": "Faculty-wide",
        "society": "BFSU",
        "title": "Archived safety notice from March 2026",
        "isoDate": null,
        "dateLabel": "Incident date: 12 March 2026",
        "category": "Security",
        "summary": "An archived BFSU safety alert refers to 12 March 2026. No current incident status has been established.",
        "icon": "alert",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Archive copy of a March 2026 notice. The date refers to the reported incident. For current information, check University notices."
            },
            {
                "type": "paragraph",
                "text": "🚨 URGENT SAFETY ALERT: ATTEMPTED ROBBERIES 🚨",
                "bold": true
            },
            {
                "type": "paragraph",
                "text": "Please be extremely careful. There have been incident (2026.03.12) of armed robbers targeting students heading back to their boarding places."
            },
            {
                "type": "paragraph",
                "text": "⚠️ 1. PLEASE ENSURE YOUR SAFETY & DO NOT WALK ALONE.",
                "bold": true
            },
            {
                "type": "paragraph",
                "text": "⚠️ 2. THEFTS IN THE LIBRARY:",
                "bold": true
            },
            {
                "type": "paragraph",
                "text": "We have also received reports of money being stolen inside the university library."
            },
            {
                "type": "paragraph",
                "text": "Please DO NOT leave your wallets, phones, or important belongings unattended in common areas or on desks, even for a short break. Always keep them with you."
            },
            {
                "type": "paragraph",
                "text": "📢 Union has officially informed all university administration and Police stations, urging them to immediately address this and increase security in the area."
            },
            {
                "type": "paragraph",
                "text": "-MSU-",
                "italic": true
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false,
        "publishedDate": null,
        "eventDate": null,
        "sources": [],
        "year": 2026
    },
    {
        "slug": "student-feedback-form",
        "department": "Faculty-wide",
        "society": "BFSU",
        "title": "Faculty of Business – Student Feedback Form",
        "isoDate": null,
        "category": "Feedback",
        "summary": "The feedback form lists Batches 21–25. If your batch is missing, contact the Union by email.",
        "icon": "link",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "The feedback form lists Batches 21–25. If your batch is missing, contact the Union by email."
            },
            {
                "type": "paragraph",
                "text": "Check who receives responses and how your information will be used before entering personal details."
            }
        ],
        "source": null,
        "reviewed": true,
        "showOnHome": false,
        "publishedDate": null,
        "eventDate": null,
        "sources": [
            {
                "label": "BFSU feedback link",
                "url": "https://forms.gle/uPNxwgi6P3wp8HAA8"
            }
        ]
    },
    {
        "slug": "dataxplore-2-runner-up",
        "department": "DS",
        "society": "BFSU",
        "category": "Achievement",
        "title": "Team Data Miners places second at DataXplore 2.0",
        "isoDate": null,
        "publishedDate": "2026-06-15",
        "eventDate": null,
        "year": null,
        "summary": "BFSU and SOBA congratulated the Batch 24 Decision Sciences team on second place in the inter-university data analysis competition organised at the University of Sri Jayewardenepura.",
        "icon": "trophy",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "BFSU and SOBA congratulated the Batch 24 Decision Sciences team on second place in the inter-university data analysis competition organised at the University of Sri Jayewardenepura."
            },
            {
                "type": "paragraph",
                "text": "SOBA identifies the team as Data Miners. The Union’s report places the students in Batch 24 and describes a challenge involving statistics and machine learning."
            }
        ],
        "sources": [
            {
                "label": "DataXplore 2.0",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid0FXa8Ac3cPDfg6mT29vMdHmqPQdpTMxFxqRVzF7sHHci6RAZEpJ9yTCN6bb7D4wRtl"
            },
            {
                "label": "SOBA · updates",
                "url": "https://lk.linkedin.com/company/society-of-business-of-business-analytics"
            }
        ],
        "source": null,
        "reviewed": false,
        "showOnHome": true,
        "preview": true
    },
    {
        "slug": "next-wave-2026-moratuwa",
        "department": "MOT",
        "society": "BFSU",
        "category": "Achievement",
        "title": "Batch 23 wins at Next Wave 2026",
        "isoDate": null,
        "publishedDate": "2026-06-04",
        "eventDate": null,
        "year": 2026,
        "summary": "BFSU reports that a Management of Technology team won the inter-university marketing competition at Rajarata University’s Next Wave Forum.",
        "icon": "trophy",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "BFSU reports that a Management of Technology team won the inter-university marketing competition at Rajarata University’s Next Wave Forum."
            },
            {
                "type": "paragraph",
                "text": "The team represented the Faculty of Business in a competition organised by Rajarata University’s Department of Marketing Management."
            }
        ],
        "sources": [
            {
                "label": "Next Wave 2026",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid0djvVgF1nXBDaqh1SWF3hhPgH84ti18Aq3duVKXxfvUGmvSesnTh7hXYRHY4xeyVFl"
            }
        ],
        "source": null,
        "reviewed": false,
        "showOnHome": true,
        "preview": true
    },
    {
        "slug": "brand-in-a-box-2026",
        "department": "MOT",
        "society": "BFSU",
        "category": "Achievement",
        "title": "Business students win Brand in a Box",
        "isoDate": null,
        "publishedDate": null,
        "eventDate": null,
        "year": 2026,
        "dateLabel": "2026 · exact date unconfirmed",
        "summary": "BFSU congratulated Batch 23 students on winning the marketing and package design competition at the University of Colombo’s 2026 marketers’ forum.",
        "icon": "trophy",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "BFSU congratulated Batch 23 students on winning the marketing and package design competition at the University of Colombo’s 2026 marketers’ forum."
            },
            {
                "type": "paragraph",
                "text": "The competition paired marketing with package design. The Union credited a team from the Department of Management of Technology’s 2023 intake."
            }
        ],
        "sources": [
            {
                "label": "BFSU · public updates",
                "url": "https://lk.linkedin.com/company/business-faculty-students-union-university-of-moratuwa"
            }
        ],
        "source": null,
        "reviewed": false,
        "showOnHome": false,
        "preview": true
    },
    {
        "slug": "asian-university-badminton-selection",
        "department": "Faculty-wide",
        "society": "BFSU",
        "category": "Sports",
        "title": "Selection for Asian university badminton",
        "isoDate": null,
        "publishedDate": "2026-06-05",
        "eventDate": null,
        "year": null,
        "summary": "BFSU congratulated Nilasi Balasuriya on selection to represent Sri Lanka in Asian university badminton.",
        "icon": "trophy",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "BFSU congratulated Nilasi Balasuriya on selection to represent Sri Lanka in Asian university badminton."
            },
            {
                "type": "paragraph",
                "text": "The Union’s announcement celebrates selection for the Asian University Badminton Championship."
            }
        ],
        "sources": [
            {
                "label": "Badminton selection",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid024ax5nSjzMjNNFWoN8tY52n53FQZg6HsX4LVNs9Jbo2wCmsXJrExSJmdMaE3Zwrgrl"
            }
        ],
        "source": null,
        "reviewed": false,
        "showOnHome": true,
        "preview": true
    },
    {
        "slug": "business-science-introduction",
        "department": "Faculty-wide",
        "society": "BFSU",
        "category": "Academic",
        "title": "An introduction to Business Science",
        "isoDate": null,
        "publishedDate": null,
        "eventDate": null,
        "year": null,
        "dateLabel": "Date unconfirmed",
        "summary": "BFSU shared a Sinhala and English introduction to the degree and its three study paths for prospective students.",
        "icon": "book",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "BFSU shared a Sinhala and English introduction to the degree and its three study paths for prospective students."
            },
            {
                "type": "paragraph",
                "text": "The guide introduces Business Analytics, Business Process Management and Financial Services Management. Check the Faculty site for current programme information."
            }
        ],
        "sources": [
            {
                "label": "BFSU · public updates",
                "url": "https://lk.linkedin.com/company/business-faculty-students-union-university-of-moratuwa"
            },
            {
                "label": "Faculty of Business",
                "url": "https://uom.lk/business"
            }
        ],
        "source": null,
        "reviewed": false,
        "showOnHome": false,
        "preview": true
    },
    {
        "slug": "value-masters-2026",
        "department": "DS",
        "society": "SOBA",
        "category": "Achievement",
        "title": "Decision Sciences wins Value Masters",
        "isoDate": null,
        "publishedDate": null,
        "eventDate": null,
        "year": 2026,
        "dateLabel": "2026 · exact date unconfirmed",
        "summary": "SOBA congratulated the Decision Sciences team on winning the 2026 inter-university equity valuation competition.",
        "icon": "trophy",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "SOBA congratulated the Decision Sciences team on winning the 2026 inter-university equity valuation competition."
            },
            {
                "type": "paragraph",
                "text": "The society celebrated students representing the Faculty of Business in an inter-university challenge focused on valuing equities."
            }
        ],
        "sources": [
            {
                "label": "SOBA · updates",
                "url": "https://lk.linkedin.com/company/society-of-business-of-business-analytics"
            }
        ],
        "source": null,
        "reviewed": false,
        "showOnHome": false,
        "preview": true
    },
    {
        "slug": "sparkling-minds-2026",
        "department": "DS",
        "society": "SOBA",
        "category": "Achievement",
        "title": "Students earn a place at Sparkling Minds",
        "isoDate": null,
        "publishedDate": null,
        "eventDate": null,
        "year": 2026,
        "dateLabel": "2026 · exact date unconfirmed",
        "summary": "SOBA reported a second runner-up finish in the 2026 tourism marketing competition.",
        "icon": "trophy",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "SOBA reported a second runner-up finish in the 2026 tourism marketing competition."
            },
            {
                "type": "paragraph",
                "text": "The competition focused on tourism marketing. SOBA credited the Department of Marketing Management at the University of Sri Jayewardenepura as organiser."
            }
        ],
        "sources": [
            {
                "label": "SOBA · updates",
                "url": "https://lk.linkedin.com/company/society-of-business-of-business-analytics"
            }
        ],
        "source": null,
        "reviewed": false,
        "showOnHome": false,
        "preview": true
    },
    {
        "slug": "business-gold-medals-2026",
        "title": "BFSU celebrates gold medallists in Business Science",
        "category": "Achievement",
        "department": "Faculty-wide",
        "society": "BFSU",
        "icon": "trophy",
        "isoDate": null,
        "eventDate": null,
        "publishedDate": "2026-12-15",
        "year": 2026,
        "summary": "On 15 December, BFSU congratulated Vinuki Bandara on the gold medal for the Faculty’s most outstanding graduand.",
        "blocks": [
            {
                "type": "paragraph",
                "text": "On 15 December, BFSU congratulated Vinuki Bandara on the gold medal for the Faculty’s most outstanding graduand."
            },
            {
                "type": "paragraph",
                "text": "The Union also recognised the Financial Services Management gold medal and two medals for the highest overall GPA in Business Process Management and in the Business Science degree. The Department of Industrial Management reported the FSM award at the 47th General Convocation."
            }
        ],
        "sources": [
            {
                "label": "Faculty gold medal",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid02eA4HooupFtZtKSQSdEAatqFw3rVrp7DWNMYDuZu3gYCqD4yEYwJBNuZWXTiCP9A7l"
            },
            {
                "label": "Financial Services Management",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid02xEh9VpsnTuidACXHXXp7MLKFSyZNGDUJLGMvEh6VG63P85Qz1RsgrmUzeBLTx6GCl"
            },
            {
                "label": "Two GPA medals",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid0KYqvQGX7YXdsCs3ZkQGwv67gxDNLdwwubLGSJVQxbANqDWSpfq1jsrYtpRK5ayKql"
            },
            {
                "label": "Department medal report",
                "url": "https://www.linkedin.com/feed/update/urn:li:activity:7537087423340707840/"
            }
        ],
        "reviewed": false,
        "preview": true,
        "showOnHome": true
    },
    {
        "slug": "incoming-committee-october-2026",
        "title": "BFSU welcomes newly elected representatives",
        "category": "Union",
        "department": "Faculty-wide",
        "society": "BFSU",
        "icon": "users",
        "isoDate": null,
        "eventDate": null,
        "publishedDate": "2026-10-06",
        "year": 2026,
        "summary": "On 6 October, the Union thanked the outgoing committee and welcomed the incoming representatives.",
        "blocks": [
            {
                "type": "paragraph",
                "text": "On 6 October, the Union thanked the outgoing committee and welcomed the incoming representatives."
            },
            {
                "type": "paragraph",
                "text": "The incoming announcement includes a Sinhala poster introducing the representatives. Students can reach the Union through the contact page."
            }
        ],
        "sources": [
            {
                "label": "Incoming Business Faculty committee",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid0bdpshfDkbuVnDzdsNiQ2trZECwY6Hp9PhNhZVa84EfD57WDPYcFTmDjisKxtmuwKl"
            },
            {
                "label": "Incoming notice on LinkedIn",
                "url": "https://www.linkedin.com/feed/update/urn:li:activity:7513229906579820544/"
            },
            {
                "label": "Outgoing Business Faculty committee",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid0319roTkxgWXmkRK4N35A1hAN4AXHcnLhRkgcMi3rfMvXp82nFQuE3SeUxba5uLwrql"
            }
        ],
        "reviewed": false,
        "preview": true,
        "showOnHome": true
    },
    {
        "slug": "diri-pawura",
        "title": "දිරි පවුර · Diri Pawura",
        "category": "Welfare",
        "department": "Faculty-wide",
        "society": "BFSU",
        "icon": "heart",
        "isoDate": null,
        "eventDate": null,
        "publishedDate": "2026-07-03",
        "year": 2026,
        "summary": "BFSU shared the University Students’ Union’s photo collection documenting voluntary work.",
        "blocks": [
            {
                "type": "paragraph",
                "text": "BFSU shared the University Students’ Union’s photo collection documenting voluntary work."
            },
            {
                "type": "paragraph",
                "text": "The photographs document Diri Pawura. The date above marks the Union’s post."
            }
        ],
        "sources": [
            {
                "label": "දිරි පවුර • voluntary work",
                "url": "https://www.facebook.com/BfacMora/posts/pfbid02HZWxh2cwkdUucasktpuf1fRH5Wvxpdh1F31EHMH2yDT87GMfnMx6qdSCwtdoEeEhl"
            },
            {
                "label": "University Students’ Union · photo album",
                "url": "https://www.facebook.com/media/set/?vanity=MoratuwaStudentsUnion&set=a.1036308602087240"
            }
        ],
        "reviewed": false,
        "preview": true,
        "showOnHome": true
    },
    {
        "slug": "icbs-banking-track-2026",
        "title": "FSM students win the banking track paper award at ICBS",
        "category": "Research",
        "department": "IM",
        "society": "Department of Industrial Management",
        "icon": "book",
        "isoDate": null,
        "eventDate": null,
        "publishedDate": null,
        "year": 2026,
        "dateLabel": "2026 · research award",
        "summary": "Three final-year Financial Services Management students studied why people in Mullaitivu make limited use of formal lending.",
        "blocks": [
            {
                "type": "paragraph",
                "text": "Three final-year Financial Services Management students studied why people in Mullaitivu make limited use of formal lending."
            },
            {
                "type": "paragraph",
                "text": "The Department of Industrial Management reported that the paper received the Banking and Financial Services track award at ICBS 2026."
            }
        ],
        "sources": [
            {
                "label": "ICBS 2026 track award",
                "url": "https://www.linkedin.com/feed/update/urn:li:activity:7538442336213860353/"
            }
        ],
        "reviewed": false,
        "preview": true,
        "showOnHome": true
    },
    {
        "slug": "financial-literacy-quiz-2026",
        "department": "IM",
        "society": "Department of Industrial Management",
        "title": "Moratuwa takes third place in the inter-university financial literacy quiz",
        "isoDate": null,
        "eventDate": "2026-07-07",
        "publishedDate": null,
        "year": 2026,
        "dateLabel": "Quiz · 7 July 2026",
        "category": "Achievement",
        "summary": "Students from the 2023 Financial Services Management intake and the Faculty of Engineering represented Moratuwa at the University of Peradeniya.",
        "icon": "trophy",
        "cover": null,
        "gallery": [],
        "blocks": [
            {
                "type": "paragraph",
                "text": "Students from the 2023 Financial Services Management intake and the Faculty of Engineering represented Moratuwa at the University of Peradeniya."
            },
            {
                "type": "paragraph",
                "text": "Teams from 12 state universities competed over six rounds. The University of Sri Jayewardenepura won, followed by Colombo and Moratuwa. Peradeniya’s Career Guidance Unit organised the quiz with the Institute of Chartered Accountants of Sri Lanka."
            }
        ],
        "sources": [
            {
                "label": "Results and gallery · University of Peradeniya",
                "url": "https://cgu.pdn.ac.lk/event_details.php?id=10"
            },
            {
                "label": "Moratuwa team · Department of Industrial Management",
                "url": "https://lk.linkedin.com/company/department-of-industrial-management"
            }
        ],
        "reviewed": false,
        "preview": true,
        "showOnHome": false
    }
];
