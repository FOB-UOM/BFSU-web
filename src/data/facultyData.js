// ─────────────────────────────────────────────────────────────────────────────
// FACULTY — facts, leadership and timeline for the Faculty of Business
// Plain data only: do NOT import anything in this file.
// Update the Dean / Heads here when they change. Every entry should have a public source.
// `timeline` feeds /10-years. Add entries newest-last; keep `verified:false` items out until confirmed.
// Verified against official sources on 7 December 2026. Source list: CONTENT_UPDATE_GUIDE.md.
// ─────────────────────────────────────────────────────────────────────────────

export const faculty = {
    "name": "Faculty of Business",
    "university": "University of Moratuwa",
    "establishedGazetteDate": "2017-02-08",
    "gazetteNumber": "Gazette Extraordinary No. 2005/12",
    "firstDeanAppointedDate": "2017-02-21",
    "inauguralIntakeDate": "2017-09",
    "tenthAnniversaryDate": "2027-02-08",
    "degreeProgram": {
        "name": "Bachelor of Business Science (Honours)",
        "shortName": "BBSc (Hons)",
        "durationYears": 4,
        "totalCredits": 150,
        "creditBreakdown2020Prospectus": {
            "gpaModules": 122,
            "nonGpaModules": 14,
            "researchProject": 8,
            "industrialInternship": 6
        },
        "structure": "Semesters 1–3 common foundation (business mathematics, statistics, economics, accounting, computing, management); Semesters 4–8 departmental specialization."
    },
    "currentDean": {
        "name": "Prof. (Ms.) G.N. Kuruppu",
        "appointedDate": "2026-09-15",
        "deanNumber": 4,
        "email": [
            "dean-fob@uom.lk",
            "gayithri@uom.lk"
        ],
        "phone": "+94 11 2650365 (Ext. 6501); Dean's Office +94 11 2640260"
    },
    "deansHistory": [
        {
            "order": 1,
            "name": "Prof. N.D. Gunawardena",
            "tenure": "Feb 21, 2017 – 2020",
            "notes": "Founding Dean"
        },
        {
            "order": 2,
            "name": "Senior Prof. S.W.S.B. Dasanayaka",
            "tenure": "2020 – 2023",
            "notes": "Exact start/end months require Council minutes confirmation"
        },
        {
            "order": 3,
            "name": "Prof. G.D. Samarasinghe",
            "tenure": "Sep 15, 2023 – Sep 2026",
            "notes": "Immediate Past Dean; current Head of Dept. of IM"
        },
        {
            "order": 4,
            "name": "Prof. (Ms.) G.N. Kuruppu",
            "tenure": "Sep 15, 2026 – Present",
            "notes": "Current Dean"
        }
    ],
    "location": {
        "address": "Bandaranayake Mawatha, Katubedda, Moratuwa 10400, Sri Lanka",
        "coordinates": {
            "lat": 6.79743,
            "lng": 79.90125
        },
        "openLocationCode": "6JRXQWW2+XG",
        "ugsOffice": "2nd Floor, L-Block"
    },
    "verifiedDate": "2026-12-07",
    "photo": {
        "src": "/images/campus/batch26-welcome.webp",
        "alt": "Faculty of Business welcome entrance decorated for Batch 26, reading 'Welcome FOB UOM — Transforming Business Through Innovation — Batch 26'.",
        "credit": "Business Faculty Students' Union (BFSU), University of Moratuwa",
        "status": "owned"
    },
    "officialUrl": "https://uom.lk/business"
};

export const timeline = [
    {
        "date": "1998",
        "label": "1998",
        "title": "Department of Management of Technology founded",
        "text": "The Department of Management of Technology was founded under the Faculty of Engineering.",
        "source": "https://uom.lk/mot/overview"
    },
    {
        "date": "2017-02-08",
        "label": "8 Feb 2017",
        "title": "Faculty of Business established",
        "text": "Established by Gazette Extraordinary No. 2005/12.",
        "source": "https://uom.lk/business"
    },
    {
        "date": "2017-02-21",
        "label": "21 Feb 2017",
        "title": "Founding Dean appointed",
        "text": "Prof. N.D. Gunawardena became the first Dean.",
        "source": "https://uom.lk/business"
    },
    {
        "date": "2017-09",
        "label": "Sep 2017",
        "title": "Batch 17 begins",
        "text": "The inaugural batch of 100 students joined the Faculty.",
        "source": "https://uom.lk/business"
    },
    {
        "date": "2017-12-18",
        "label": "18 Dec 2017",
        "title": "Sahas Roo",
        "text": "Batch 17's talent show.",
        "to": "/events/sahas-roo-2017"
    },
    {
        "date": "2018-06-12",
        "label": "12 Jun 2018",
        "title": "First Faculty Students’ Union",
        "text": "BFSU dates its formation to this day in its first Union album.",
        "source": "https://www.facebook.com/media/set/?set=a.203614786986997&type=3"
    },
    {
        "date": "2019-08-15",
        "label": "15 Aug 2019",
        "title": "Champions at the first SLFJBE",
        "text": "The Faculty won the first Sri Lanka Forum of Junior Business Economists.",
        "to": "/news/slfjbe-2019-champions"
    },
    {
        "date": "2020",
        "label": "2020",
        "title": "Financial Services Management introduced",
        "text": "FSM joined Business Analytics and Business Process Management as a specialization.",
        "source": "https://uom.lk/im"
    },
    {
        "date": "2021-04-09",
        "label": "9 Apr 2021",
        "title": "FoB Code Slam",
        "text": "The Faculty announced an online coding competition for 9–10 April.",
        "to": "/events/fob-code-slam-2021"
    },
    {
        "date": "2023-09-15",
        "label": "15 Sep 2023",
        "title": "Prof. G.D. Samarasinghe becomes Dean",
        "text": "Third Dean of the Faculty.",
        "source": "https://uom.lk/business"
    },
    {
        "date": "2024-02",
        "label": "Feb 2024",
        "title": "CFA Institute University Affiliation",
        "text": "The FSM programme joined the CFA Institute University Affiliation Program.",
        "to": "/events/cfa-affiliation-2024"
    },
    {
        "date": "2024-08-14",
        "label": "14 Aug 2024",
        "title": "First Colombo Business Analytics Forum",
        "text": "Organised by SOBA.",
        "to": "/events/cba-forum-2024"
    },
    {
        "date": "2025-02-13",
        "label": "13 Feb 2025",
        "title": "First Finance Students’ Society AGM",
        "text": "Students of Industrial Management held the first annual general meeting of FSS.",
        "source": "https://finnovatesummit.lk/"
    },
    {
        "date": "2025-12-18",
        "label": "18 Dec 2025",
        "title": "First FSM batch graduates",
        "text": "Batch 20 was the first cohort of Financial Services Management.",
        "to": "/news/first-fsm-cohort-batch-20-graduates"
    },
    {
        "date": "2026-09-15",
        "label": "15 Sep 2026",
        "title": "Prof. G.N. Kuruppu becomes Dean",
        "text": "Fourth Dean of the Faculty.",
        "to": "/news/prof-gayithri-kuruppu-appointed-4th-dean"
    },
    {
        "date": "2027-02-08",
        "label": "8 Feb 2027",
        "title": "Tenth anniversary",
        "text": "Ten years since the Faculty was established.",
        "future": true
    }
];
