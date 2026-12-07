// ─────────────────────────────────────────────────────────────────────────────
// SITE CONFIG — union name, hero copy, faculty/union descriptions, anniversary
// announcement, social links and contact-form settings.
// Plain data only: do NOT import anything in this file.
// Instructions: CONTENT_UPDATE_GUIDE.md
// ─────────────────────────────────────────────────────────────────────────────

export const siteConfig = {
    name: "Business Faculty Students' Union",
    shortName: 'BFSU UoM',
    university: 'University of Moratuwa',
    url: 'https://bfsu-uom.lk',
    description:
        "The Business Faculty Students' Union represents the students of the Faculty of Business, University of Moratuwa — news, events, student resources and the committee.",

    hero: {
        titleLine1: 'Business Faculty',
        titleLine2: "Students' Union",
        subHeadline:
            'The Business Faculty Students’ Union represents the students of the Faculty of Business, University of Moratuwa. The union works to support student welfare, encourage leadership, and create opportunities for personal and professional development.',
    },

    faculty: {
        title: 'About Business Faculty',
        description:
            'The Faculty of Business, University of Moratuwa is a dynamic academic community dedicated to shaping the next generation of business leaders and innovators. Established in 2017 under the prestigious University of Moratuwa, the faculty focuses on integrating modern technology with management education to meet the evolving needs of the global business environment. Through its Bachelor of Business Science (Hons) programme and specialized fields such as Business Analytics, Financial Services Management, and Business Process Management, the faculty develops strong analytical, managerial, and problem-solving skills in its students. With industry-oriented curricula, research, and collaboration with the corporate sector, the Faculty of Business is committed to producing highly skilled, industry-ready graduates capable of driving innovation and creating value in modern organizations.',
    },

    union: {
        title: 'The Union',
        description:
            'The Business Faculty Students’ Union represents the students of the Faculty of Business, University of Moratuwa. The union works to support student welfare, encourage leadership, and create opportunities for personal and professional development. It organizes academic programs, networking events, social activities, and community projects that help students build connections and gain real-world experience. The union also acts as a bridge between students and the faculty, ensuring that student voices are heard and their needs are addressed.',
    },

    // ── 10th anniversary announcement ────────────────────────────────────────
    // Shown as a pill in the Hero, a band on the Home page and a line in the footer.
    // Set enabled:false to hide everywhere. Do NOT add a date until the union has
    // officially confirmed it: put it in `date` (free text, e.g. "14 March 2027") and
    // it will appear automatically.
    anniversary: {
        enabled: true,
        pill: '10th Anniversary · Coming soon',
        eyebrow: 'A milestone ahead',
        heading: '10th Anniversary',
        status: 'Coming soon',
        body: 'Dates and details will be announced here and on our official pages as soon as they are confirmed.',
        date: null,
    },

    social: {
        facebook: { label: 'Facebook', url: 'https://www.facebook.com/BfacMora' },
        linkedin: {
            label: 'LinkedIn',
            url: 'https://www.linkedin.com/company/business-faculty-students-union-university-of-moratuwa/',
        },
    },

    // ── Contact page ─────────────────────────────────────────────────────────
    // The destination mailbox is NOT stored here: it lives in the CONTACT_TO_EMAIL
    // environment variable on Vercel so it never appears in the public repository.
    // `publicEmail` is optional — set it only if the union wants an address printed on the page.
    contact: {
        publicEmail: null,
        subjects: [
            { value: 'general', label: 'General enquiry' },
            { value: 'events', label: 'Events & collaboration' },
            { value: 'sponsorship', label: 'Sponsorship & partnerships' },
            { value: 'feedback', label: 'Feedback or suggestion' },
            { value: 'website', label: 'Website issue' },
            { value: 'media', label: 'Media & press' },
        ],
        limits: { nameMax: 80, emailMax: 120, messageMin: 10, messageMax: 2000 },
    },

    footerBlurb:
        'Empowering the next generation of business leaders through innovation, leadership, and community development at the University of Moratuwa.',
};
