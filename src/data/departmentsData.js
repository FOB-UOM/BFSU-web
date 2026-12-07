// ─────────────────────────────────────────────────────────────────────────────
// DEPARTMENTS — specializations, minors, postgraduate programmes, heads and links
// Plain data only: do NOT import anything in this file.
// `society` must match an id in societiesData.js.
// Heads change: confirm with uom.lk before editing.
// Verified against official sources on 7 December 2026. Source list: CONTENT_UPDATE_GUIDE.md.
// ─────────────────────────────────────────────────────────────────────────────

export const departments = [
    {
        "slug": "ds",
        "code": "DS",
        "name": "Department of Decision Sciences",
        "head": {
            "name": "Dr. (Ms.) S.D. Perera",
            "email": [
                "head-ds@uom.lk",
                "sulaniep@uom.lk"
            ],
            "phone": "+94 11 2640270 (Ext. 6700)",
            "roles": [
                "Head of Department",
                "Student Counsellor"
            ]
        },
        "specialization": {
            "code": "BA",
            "name": "Business Analytics",
            "focusAreas": [
                "Predictive Analytics & Machine Learning",
                "Econometrics & Applied Statistics",
                "Mathematical Optimization & Operations Research",
                "Spatial Analytics & Business Intelligence"
            ]
        },
        "minors": [
            {
                "code": "QF",
                "name": "Quantitative Finance"
            },
            {
                "code": "ES",
                "name": "Enterprise Systems"
            }
        ],
        "postgraduate": [
            {
                "name": "Master of Business Analytics (MBAn)",
                "level": "SLQF Level 9",
                "duration": "4 semesters (1.5 years, weekend in-person)",
                "contactEmail": "pg-ban@uom.lk",
                "url": "https://uom.lk/ds/mban"
            },
            {
                "name": "MPhil / PhD in Decision Sciences",
                "url": "https://fgs.uom.lk/services-facilities/pg_modules.php"
            }
        ],
        "officialUrls": {
            "undergraduate": "https://uom.lk/ds/undergraduate",
            "postgraduate": "https://uom.lk/ds/mban"
        },
        "logo": "/images/logos/dept-ds.webp",
        "society": "soba"
    },
    {
        "slug": "im",
        "code": "IM",
        "name": "Department of Industrial Management",
        "head": {
            "name": "Prof. G.D. Samarasinghe",
            "email": [
                "dineshs@uom.lk"
            ],
            "phone": "+94 11 2640051",
            "roles": [
                "Head of Department",
                "Immediate Past Dean (2023–2026)"
            ]
        },
        "specialization": {
            "code": "FSM",
            "name": "Financial Services Management",
            "introducedYear": 2020,
            "firstGraduatingBatch": "Batch 20 (Feb 2026)",
            "focusAreas": [
                "Corporate Finance & Accounting",
                "FinTech & Financial Innovation",
                "Capital Markets & Portfolio Management",
                "Service Management & Marketing"
            ]
        },
        "minors": [],
        "affiliations": [
            {
                "name": "CFA Institute University Affiliation Program",
                "joinedDate": "2024-02",
                "benefits": "Annual CFA student scholarships and CFA Institute Research Challenge support",
                "url": "https://cfasocietysrilanka.org/the-university-of-moratuwa-welcomed-into-the-cfa-institute-university-affiliation-program/"
            }
        ],
        "initiatives": [
            "Entrepreneurship Clinic"
        ],
        "postgraduate": [
            {
                "name": "MPhil / PhD in Industrial Management",
                "url": "https://fgs.uom.lk/services-facilities/pg_modules.php"
            }
        ],
        "officialUrls": {
            "department": "https://uom.lk/im"
        },
        "logo": "/images/logos/dept-im.webp",
        "society": "fss"
    },
    {
        "slug": "mot",
        "code": "MOT",
        "name": "Department of Management of Technology",
        "foundedYear": 1998,
        "head": {
            "name": "Dr. K.M.S. Senevirathne",
            "email": [
                "head-mot@uom.lk",
                "manulas@uom.lk"
            ],
            "roles": [
                "Head of Department"
            ]
        },
        "specialization": {
            "code": "BPM",
            "name": "Business Process Management",
            "focusAreas": [
                "End-to-End Business Process Analysis & Re-engineering",
                "Enterprise Resource Planning (ERP) & Enterprise Systems",
                "Technology Strategy & Digital Transformation",
                "Operations & Supply Chain Management"
            ]
        },
        "minors": [
            {
                "code": "ERP",
                "name": "Enterprise Resource Planning"
            }
        ],
        "postgraduate": [
            {
                "name": "MBA in Management of Technology (MBA in MOT)",
                "duration": "2 years (includes Outdoor-Based Training)",
                "url": "https://uom.lk/mot/postgraduate"
            },
            {
                "name": "MBA in Entrepreneurship",
                "url": "https://uom.lk/mot/postgraduate"
            },
            {
                "name": "MPhil / PhD in Management of Technology",
                "url": "https://fgs.uom.lk/services-facilities/pg_modules.php"
            }
        ],
        "officialUrls": {
            "overview": "https://uom.lk/mot/overview",
            "postgraduate": "https://uom.lk/mot/postgraduate",
            "facebook": "https://www.facebook.com/uom.mot.mba/"
        },
        "logo": "/images/logos/dept-mot.webp",
        "society": "bpmss"
    }
];
