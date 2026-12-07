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
// Do NOT import anything in this file. It must stay plain data.
// ─────────────────────────────────────────────────────────────────────────────

export const newsData =
[
    {
        slug: "colours-award-winners-2025",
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
