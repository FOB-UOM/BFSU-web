// ─────────────────────────────────────────────────────────────────────────────
// SITE CONFIG — union name, hero copy, faculty/union descriptions, anniversary
// announcement, social links and contact details.
// Plain data only: do NOT import anything in this file.
// Instructions: CONTENT_UPDATE_GUIDE.md
// ─────────────────────────────────────────────────────────────────────────────

export const siteConfig = {
    developmentNotice: true,
    contributionForm: 'https://forms.gle/BWoWNeE9YsjeSkKM9',
    name: "Business Faculty Students' Union",
    shortName: 'BFSU UoM',
    university: 'University of Moratuwa',
    url: 'https://bfsu-uom.lk',
    description:
        "The Business Faculty Students' Union represents the students of the Faculty of Business, University of Moratuwa — academics, societies, news, events, careers and student resources.",

    share: {
        title: 'Business Faculty Students’ Union | University of Moratuwa',
        description:
            'Meet your representatives, find student support and explore news, events and resources from the Business Faculty Students’ Union at the University of Moratuwa.',
        imageUrl: 'https://bfsu-uom.lk/images/og-cover-v28.jpg',
        imageAlt: 'Business Faculty Students’ Union, University of Moratuwa. Ivory and gold lettering over the Faculty entrance on a rainy evening. 10 Years of the Faculty of Business, 2017–2027.',
        imageWidth: 1200,
        imageHeight: 630,
        imageType: 'image/jpeg',
    },

    hero: {
        titleLine1: 'Business Faculty',
        titleLine2: "Students' Union",
        subHeadline:
            'We represent Business students at the University of Moratuwa. Meet your representatives, find support and see what students are organising on campus and in the community.',
    },

    faculty: {
        title: 'Faculty of Business',
        description:
            'The University established the Faculty of Business in 2017. Students in the four-year Bachelor of Business Science (Hons) programme study management and technology before specialising in Business Analytics, Financial Services Management or Business Process Management.',
    },

    union: {
        title: 'The Union',
        description:
            'Business students elect us to represent them at the Faculty of Business. We raise student concerns with the Faculty, help students find support and bring batches together for activities such as A/L study sessions in Bandarawela and Mullaitivu and traditional New Year celebrations.',
    },

    // ── 10th anniversary (2017–2027) ─────────────────────────────────────────
    // `establishedDate` / `statutoryDate` are VERIFIED: the Faculty of Business was
    // established by Gazette Extraordinary No. 2005/12 on 8 February 2017, so its
    // 10-year statutory milestone falls on 8 February 2027.
    // The celebration countdown below uses a centralized hypothetical demonstration
    // date (10 September 2027, 10:00 AM Asia/Colombo). Update `celebrationDate`,
    // `celebrationDateIso`, and `celebrationIsHypothetical` here once the Dean's
    // Office / BFSU confirms the official celebration date.
    anniversary: {
        enabled: true,
        pill: '10 years (2017–2027)',
        eyebrow: 'Faculty of Business, 2017–2027',
        heading: '10th Anniversary',
        status: 'Celebration details coming soon',
        body: 'The Faculty of Business was established on 8 February 2017. Dates and details of the anniversary celebrations will be announced here and on our official pages as soon as they are confirmed.',
        establishedDate: '2017-02-08',
        statutoryDate: '2027-02-08',
        celebrationDate: '10 September 2027, 10:00 AM (Sri Lanka Time)',
        celebrationDateIso: '2027-09-10T10:00:00+05:30',
        celebrationTimeZone: 'Asia/Colombo',
        celebrationIsHypothetical: true,
        celebrationNotice:
            'Hypothetical date for demonstration purposes. Official celebration date to be announced.',
    },

    social: {
        facebook: { label: 'Facebook', url: 'https://www.facebook.com/BfacMora' },
        linkedin: {
            label: 'LinkedIn',
            url: 'https://www.linkedin.com/company/business-faculty-students-union-university-of-moratuwa/',
        },
        facultyFacebook: { label: 'Faculty of Business on Facebook', url: 'https://www.facebook.com/business.mrt' },
    },

    // ── Contact ──────────────────────────────────────────────────────────────
    // No form, no backend, no environment variables. The page shows this address with a
    // mailto link and a copy button. CONFIRM the address with the union before launch.
    contact: {
        email: 'bfsu.uom@gmail.com',
        feedbackFormUrl: 'https://forms.gle/uPNxwgi6P3wp8HAA8',
        faculty: {
            name: "Dean's Office, Faculty of Business",
            email: 'dean-fob@uom.lk',
            phone: '+94 11 2640260',
            phoneHref: 'tel:+94112640260',
            address: 'Bandaranayake Mawatha, Katubedda, Moratuwa 10400, Sri Lanka',
        },
    },

    // Shown in the footer and on pages that reuse faculty imagery.
    disclaimer:
        "This is the website of the Business Faculty Students' Union (BFSU), a student-managed body. It is not the official website of the University of Moratuwa or the Faculty of Business. Official notices are published at uom.lk/business.",

    footerBlurb:
        'Representing Business students at the University of Moratuwa and bringing their concerns to the Faculty.',
};
