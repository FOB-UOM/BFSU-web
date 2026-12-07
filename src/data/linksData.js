// ─────────────────────────────────────────────────────────────────────────────
// LINKS — single source of truth for the Student Portal tiles, footer links
// and main navigation. Plain data only: do NOT import anything in this file.
// External links must start with https:// (checked by `npm run validate`).
// ─────────────────────────────────────────────────────────────────────────────

export const navLinks = [
    { name: 'Academics', to: '/academics' },
    { name: 'Societies', to: '/societies' },
    { name: 'News', to: '/news' },
    { name: 'Events', to: '/events' },
    { name: 'Careers', to: '/careers' },
];

// Shown under "More" on desktop and in the mobile menu.
export const moreLinks = [
    { name: 'Student resources', to: '/resources' },
    { name: '10 years · 2017–2027', to: '/10-years' },
    { name: 'About the Union', to: '/about' },
];

export const contactLink = { name: 'Contact', to: '/contact' };

export const curriculumUrl =
    'https://uom.lk/sites/default/files/business/files/FOB%20Full%20Curriculum%20Intake%202025%20for%20Website%2027-11-2025_0.pdf';

// Update the curriculum PDF URL above whenever the faculty publishes a new intake document.

export const quickLinks = [
    {
        id: 'academic-calendar',
        title: 'Academic Calendar',
        description: 'Current semester dates and holidays.',
        icon: 'calendar',
        cta: 'View calendar',
        url: 'https://uom.lk/business/undergraduate-studies/academic-calendar',
    },
    {
        id: 'time-tables',
        title: 'Time Tables',
        description: 'Latest lecture and examination schedules.',
        icon: 'clock',
        cta: 'View schedules',
        url: 'https://uom.lk/business/undergraduate-studies',
    },
    {
        id: 'library',
        title: 'Library',
        description: 'Digital resources, book catalog and study spaces.',
        icon: 'library',
        cta: 'Visit library',
        url: 'https://uom.lk/lib',
    },
    {
        id: 'curriculum',
        title: 'FOB Curriculum',
        description: 'Downloadable PDFs and module guides.',
        icon: 'book',
        cta: 'Download PDF',
        url: curriculumUrl,
    },
    {
        id: 'complaints',
        title: 'Complaints & Feedback',
        description: 'Report issues and submit feedback directly.',
        icon: 'alert',
        cta: 'Open the form',
        url: 'https://forms.gle/uPNxwgi6P3wp8HAA8',
    },
];

export const footerResources = [
    { name: 'Student Portal – Time Tables', url: "https://lms.uom.lk" },
    { name: 'Library – Business Faculty', url: 'https://uom.lk/lib' },
    { name: 'Curriculum Details', url: curriculumUrl },
    { name: 'Complaints & Feedback Form', url: 'https://forms.gle/uPNxwgi6P3wp8HAA8' },
];

export const footerQuickLinks = [
    { name: 'Home', to: '/' },
    { name: 'Academics', to: '/academics' },
    { name: 'Societies', to: '/societies' },
    { name: 'News', to: '/news' },
    { name: 'Events', to: '/events' },
    { name: 'Career Hub', to: '/careers' },
    { name: 'Student resources', to: '/resources' },
    { name: '10 years · 2017–2027', to: '/10-years' },
    { name: 'About the Union', to: '/about' },
    { name: 'Contact', to: '/contact' },
];
