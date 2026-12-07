// ─────────────────────────────────────────────────────────────────────────────
// SOCIETIES — BFSU, SOBA, FSS, BPMSS, BRU and partner clubs
// Plain data only: do NOT import anything in this file.
// `logo: null` shows a lettered monogram until an official logo is supplied.
// A social link of null is simply not shown. Only add URLs you have opened and confirmed.
// `needsConfirmation: true` items are NOT displayed on the public site (see MISSING_CONTENT_AND_PERMISSIONS.md).
// Verified against official sources on 7 December 2026. Source list: CONTENT_UPDATE_GUIDE.md.
// ─────────────────────────────────────────────────────────────────────────────

export const societies = [
    {
        "id": "bfsu",
        "shortName": "BFSU",
        "name": "Business Faculty Students' Union",
        "type": "Statutory Faculty Union",
        "department": "Faculty-wide",
        "legalBasis": "Section 112 of the Universities Act No. 16 of 1978 (as amended) & UoM By-Law No. 21",
        "seniorAdvisor": {
            "name": "Mr. C.M. Suwandaarachchi",
            "email": "methsiri@uom.lk",
            "ext": "5204"
        },
        "website": "https://bfsu-uom.lk/",
        "contactEmail": "bfsu.uom@gmail.com",
        "socials": {
            "facebook": "https://www.facebook.com/BfacMora",
            "linkedin": "https://www.linkedin.com/company/business-faculty-students-union-university-of-moratuwa/",
            "instagram": null,
            "youtube": null
        },
        "flagshipInitiatives": [
            "Sarasavi Panhinda (Annual A/L Educational CSR)",
            "Wasath Hiru Mangalyaya (Sinhala & Tamil New Year Festival)",
            "BFSU Cricket Match (Inter-Batch Tournament)",
            "Hanthana Batch Fellowship Trip",
            "Iced Coffee Dansala",
            "Kodu Heena (Performing Arts Evening)"
        ],
        "logo": "/images/logo.png"
    },
    {
        "id": "soba",
        "shortName": "SOBA",
        "name": "Society of Business Analytics",
        "type": "Departmental Student Society",
        "department": "Decision Sciences (BA)",
        "seniorAdvisor": {
            "name": "Verify full name (2025 UoM Handbook truncated as 'Dr. I...')",
            "needsConfirmation": true
        },
        "website": "https://cbaforum.lk/",
        "contactEmail": "info@cbaforum.lk",
        "socials": {
            "linkedin": "https://www.linkedin.com/company/society-of-business-of-business-analytics",
            "youtube": "https://www.youtube.com/@SocietyofBusinessAnalytics",
            "facebook": null,
            "instagram": null,
            "cbaForumFacebook": "https://www.facebook.com/CBAForumlk",
            "cbaForumLinkedin": "https://www.linkedin.com/company/cbaforum"
        },
        "flagshipInitiatives": [
            "Colombo Business Analytics Forum (CBA Forum — Annual National Analytics Forum, est. 2024)",
            "SOBHA (Annual Cultural & Live Performance Evening)"
        ],
        "logo": "/images/logos/soba.webp"
    },
    {
        "id": "fss",
        "shortName": "FSS",
        "name": "Finance Students' Society",
        "type": "Departmental Student Society",
        "department": "Industrial Management (FSM)",
        "inaugurated": "Jan–Feb 2025",
        "namingNote": "Official UoM registered name is 'Finance Students' Society (FSS)'. Do not use 'FSMSS'.",
        "seniorAdvisor": {
            "name": "Prof. D.M. Mudalige",
            "email": "darshanadm@uom.lk"
        },
        "website": "https://finnovatesummit.lk/",
        "contactEmail": "info@finnovatesummit.lk",
        "socials": {
            "youtube": "https://www.youtube.com/@FinnovateSummit26",
            "facebook": null,
            "linkedin": null,
            "instagram": null
        },
        "flagshipInitiatives": [
            "Finnovate Summit (National FinTech & Finance Summit)",
            "FinChron (Student Research Storytelling Competition)",
            "Capital Market Video Series (Digital Educational Series)"
        ],
        "logo": "/images/logos/fss.webp"
    },
    {
        "id": "bpmss",
        "shortName": "BPMSS",
        "name": "BPM Students' Society",
        "type": "Departmental Student Society",
        "department": "Management of Technology (BPM)",
        "seniorAdvisor": {
            "name": "Dr. (Ms.) Amali Wijekoon",
            "email": "amaliw@uom.lk",
            "ext": "6604"
        },
        "website": null,
        "contactEmail": null,
        "socials": {
            "facebook": null,
            "linkedin": null,
            "instagram": null,
            "youtube": null
        },
        "flagshipInitiatives": [
            "Abhimantra (Annual Flagship Event — 2026 coordinated by Batch 23)",
            "ERP & Enterprise Systems Industry Sessions (IFS / SEBSA)"
        ],
        "logo": null
    }
];

export const academicUnits = [
    {
        "id": "bru",
        "shortName": "BRU",
        "name": "Business Research Unit",
        "type": "Faculty Research Arm",
        "website": "https://uom.lk/business/bru/icbr",
        "conferenceSite": "https://icbr.uom.lk/",
        "socials": {
            "youtube": "https://www.youtube.com/@BRU-UOM"
        },
        "flagshipInitiatives": [
            "International Conference on Business Research (ICBR — ISSN 2630-7561)"
        ]
    }
];

export const partnerClubs = [
    {
        "name": "AIESEC in University of Moratuwa",
        "pillar": "Global Exchange & Leadership",
        "relevance": "International internships, global volunteer exchanges, corporate leadership."
    },
    {
        "name": "Rotaract Club of University of Moratuwa",
        "pillar": "Career & Community Service",
        "relevance": "Co-organizer of UoM's official career fair 'Are You Ready?' and community projects."
    },
    {
        "name": "Entrepreneurship Society & IM Entrepreneurship Clinic",
        "pillar": "Entrepreneurship & Innovation",
        "relevance": "Startup mentorship, business plan competitions, venture incubation."
    },
    {
        "name": "Gavel Club of University of Moratuwa",
        "pillar": "Professional Skills",
        "relevance": "Public speaking, executive communication, and leadership."
    },
    {
        "name": "IEEE Student Branch — UoM",
        "pillar": "Technology & FinTech",
        "relevance": "Interdisciplinary tech, analytics, and fintech events."
    },
    {
        "name": "Mora Spirit Students' Club",
        "pillar": "Sports & Media",
        "relevance": "UoM varsity sports coverage and inter-university athletics."
    },
    {
        "name": "Physical Education Division (21 Varsity Sports)",
        "pillar": "Sports & Colours",
        "relevance": "Cricket, athletics, chess, rowing, swimming, basketball, badminton, table tennis, and UoM Colours."
    }
];
