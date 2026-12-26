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
        "description": "The Union represents students across the Faculty of Business. Its elected committee brings student concerns to the Faculty and organises outreach, sport and cultural events.",
        "shortName": "BFSU",
        "name": "Business Faculty Students' Union",
        "type": "Statutory Faculty Union",
        "department": "Faculty-wide",
        "seniorAdvisor": {
            "needsConfirmation": true,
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
            "Sarasavi Panhinda (A/L study sessions)",
            "Wasath Hiru Mangalyaya (Sinhala & Tamil New Year Festival)",
            "Inter-batch cricket archive",
            "Hanthana Batch Fellowship Trip",
            "Iced Coffee Dansala",
            "Kodu Heena (Performing Arts Evening)"
        ],
        "logo": "/images/logo.png"
    },
    {
        "id": "soba",
        "description": "Business Analytics students bring researchers and industry speakers together at the Colombo Business Analytics Forum. They also organise SOBHA, an evening of live performances.",
        "shortName": "SOBA",
        "name": "Society of Business Analytics",
        "type": "Departmental Student Society",
        "department": "Decision Sciences (BA)",
        "seniorAdvisor": {
            "name": "Verify full name (2025 UoM Handbook truncated as 'Dr. I...')",
            "needsConfirmation": true
        },
        "website": null,
        "contactEmail": "societyofba@gmail.com",
        "socials": {
            "linkedin": "https://www.linkedin.com/company/society-of-business-of-business-analytics",
            "youtube": "https://www.youtube.com/@SocietyofBusinessAnalytics",
            "facebook": null,
            "instagram": null,
            "cbaForumFacebook": "https://www.facebook.com/CBAForumlk",
            "cbaForumLinkedin": "https://www.linkedin.com/company/cbaforum"
        },
        "flagshipInitiatives": [
            "Colombo Business Analytics Forum (CBA Forum, established in 2024)",
            "SOBHA (Annual Cultural & Live Performance Evening)"
        ],
        "logo": "/images/logos/soba.webp"
    },
    {
        "id": "fss",
        "description": "Financial Services Management students organise the Finnovate Summit, introduce students to capital markets and give undergraduates a platform to present research through FinChron.",
        "shortName": "FSS",
        "name": "Finance Students' Society",
        "type": "Departmental Student Society",
        "department": "Industrial Management (FSM)",
        "namingNote": "Official UoM registered name is 'Finance Students' Society (FSS)'. Do not use 'FSMSS'.",
        "seniorAdvisor": {
            "name": "Prof. D.M. Mudalige",
            "email": "darshanadm@uom.lk"
        },
        "website": "https://finnovatesummit.lk/",
        "contactEmail": "info@finnovatesummit.lk",
        "socials": {
            "finnovateYoutube": "https://www.youtube.com/@FinnovateSummit26",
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
        "description": "Business Process Management students organise sessions on enterprise software and industry practice. Their annual Abhimanthra showcase brings performers from the department to the stage.",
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
            "facebook": "https://www.facebook.com/bpm360uom",
            "linkedin": null,
            "instagram": null,
            "youtube": null
        },
        "flagshipInitiatives": [
            "Abhimanthra (BPM student talent showcase)",
            "ERP & Enterprise Systems Industry Sessions (IFS / SEBSA)"
        ],
        "logo": "/images/logos/bpmss.webp"
    }
];

export const departmentalSocieties = societies.filter((s) => s.id !== 'bfsu');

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
            "International Conference on Business Research (ICBR, ISSN 2630-7561)"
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
        "name": "IEEE Student Branch at UoM",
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
