// ─────────────────────────────────────────────────────────────────────────────
// STUDENT RESOURCES — one list; the /resources page filters it.
// Plain data only: do NOT import anything in this file. Links must start with https://
//
//  group       : "portal" | "utility" | "handbook" | "curriculum" | "policy" | "support" | "career"
//  departments : ["all"] or any of "ds" | "im" | "mot"   (which department's students it applies to)
//  intakes     : ["all"] or any of "archive" | "2018-2020" | "2021-2024" | "2025+"
//  Verified 7 December 2026 against uom.lk. When the faculty publishes a new document,
//  ADD a new entry (do not overwrite) so older intakes keep their own paperwork.
// ─────────────────────────────────────────────────────────────────────────────

const PDF = 'https://uom.lk/sites/default/files/business/files/';

export const intakeOptions = [
    { id: 'all', label: 'All intakes' },
    { id: '2025+', label: 'Intake 2025 onwards' },
    { id: '2021-2024', label: 'Intakes 2021–2024' },
    { id: '2018-2020', label: 'Intakes 2018–2020' },
    { id: 'archive', label: 'Archive (2017)' },
];

export const departmentOptions = [
    { id: 'all', label: 'All departments' },
    { id: 'ds', label: 'Decision Sciences' },
    { id: 'im', label: 'Industrial Management' },
    { id: 'mot', label: 'Management of Technology' },
];

export const groupLabels = {
    portal: 'Faculty portals',
    utility: 'Daily tools',
    curriculum: 'Curricula & module outlines',
    handbook: 'Handbooks & prospectus',
    policy: 'Policies & guidelines',
    support: 'Support & welfare',
    career: 'Careers & research',
};

export const resources = [
    // ── portals ──
    { group: 'portal', name: 'Faculty of Business', note: 'Official faculty homepage', url: 'https://uom.lk/business', departments: ['all'], intakes: ['all'] },
    { group: 'portal', name: 'Undergraduate Studies (UGS) Division', note: 'Live timetables, forms, curricula and notices', url: 'https://uom.lk/business/undergraduate-studies', departments: ['all'], intakes: ['all'] },
    { group: 'portal', name: 'Academic Calendar', note: 'Extends to June–July 2027', url: 'https://uom.lk/business/undergraduate-studies/academic-calendar', departments: ['all'], intakes: ['all'] },
    { group: 'portal', name: 'Academic staff directory', url: 'https://uom.lk/business-faculty-staff', departments: ['all'], intakes: ['all'] },
    { group: 'portal', name: 'Quality Assurance Cell (BFQAC)', url: 'https://www.uom.lk/business/qau/staff', departments: ['all'], intakes: ['all'] },
    { group: 'portal', name: 'Decision Sciences, undergraduate', note: 'Business Analytics', url: 'https://uom.lk/ds/undergraduate', departments: ['ds'], intakes: ['all'] },
    { group: 'portal', name: 'Industrial Management', note: 'Financial Services Management', url: 'https://uom.lk/im', departments: ['im'], intakes: ['all'] },
    { group: 'portal', name: 'Management of Technology, overview', note: 'Business Process Management', url: 'https://uom.lk/mot/overview', departments: ['mot'], intakes: ['all'] },
    // ── daily tools ──
    { group: 'utility', name: 'Hall reservation system', note: 'Faculty lecture halls require a ZenOne sign-in', url: 'https://www.uomba.net/admin/semesters', departments: ['all'], intakes: ['all'] },
    { group: 'utility', name: 'UoM Moodle', note: 'Course materials and submissions', url: 'https://online.uom.lk', departments: ['all'], intakes: ['all'] },
    { group: 'utility', name: 'LearnOrg LMS', note: 'Registrations and academic records', url: 'https://lms.uom.lk', departments: ['all'], intakes: ['all'] },
    { group: 'utility', name: 'Library: business & management journals', url: 'https://uom.lk/lib/business-management', departments: ['all'], intakes: ['all'] },
    { group: 'utility', name: 'Digital Library', note: 'Theses, ICBR papers and open-access repository', url: 'https://dl.lib.uom.lk/', departments: ['all'], intakes: ['all'] },
    { group: 'utility', name: 'UoM Open Learning', note: 'Free certificate courses', url: 'https://open.uom.lk/', departments: ['all'], intakes: ['all'] },
    { group: 'utility', name: 'UoM telephone directory', url: 'https://uom.lk/telephone-directory', departments: ['all'], intakes: ['all'] },
    // ── curricula ──
    { group: 'curriculum', name: 'BBSc full curriculum from Intake 2025', note: 'BA, BPM and FSM. Approved by the Senate on 26 November 2025. PDF', url: PDF + 'FOB%20Full%20Curriculum%20Intake%202025%20for%20Website%2027-11-2025_0.pdf', departments: ['all'], intakes: ['2025+'] },
    { group: 'curriculum', name: 'Business Analytics (BA) curriculum and module outlines', note: 'Enterprise Systems minor from Intake 2022. Intake 2021 can take the electives. PDF', url: PDF + 'Intake%202021%20BA%20curriculum%20with%20ES%20minor%20and%20Module%20Outlines%202024-12-29_0.pdf', departments: ['ds'], intakes: ['2021-2024'] },
    { group: 'curriculum', name: 'Business Process Management (BPM) curriculum and module outlines', note: 'Includes the ERP minor. March 2025 revision. PDF', url: PDF + 'Intake%202021%20BPM%20Curriculume%20with%20ERP%20Minor%20March%202025_0.pdf', departments: ['mot'], intakes: ['2021-2024'] },
    { group: 'curriculum', name: 'Financial Services Management (FSM) curriculum and module outlines', note: 'Specialisation requirements and module descriptions. PDF', url: PDF + 'Intake%202021%20FSM%20Curriculum%20with%20Module%20Outlines_0.pdf', departments: ['im'], intakes: ['2021-2024'] },
    { group: 'curriculum', name: 'BBSc curriculum', note: 'PDF, 2021 intake onwards', url: PDF + 'BBSc%20Curriculum%20from%202021%20Intake%20Onwards_0.pdf', departments: ['all'], intakes: ['2021-2024'] },
    { group: 'curriculum', name: 'BBSc curriculum', note: 'PDF, revised Dec 2024', url: PDF + 'Curriculm%20applicable%20to%20intake%202018-2020%20With%20All%20Changes%202024-12-29_0.pdf', departments: ['all'], intakes: ['2018-2020'] },
    { group: 'curriculum', name: 'Module outlines', note: 'PDF, revised Dec 2024', url: PDF + 'Module%20Outline%20Applicable%20to%20Intakes%202018-2020%202024-12-29_0.pdf', departments: ['all'], intakes: ['2018-2020'] },
    { group: 'curriculum', name: 'FSM curriculum proposal (2020)', note: 'PDF, reference only', url: PDF + 'FSM%20Curriculum-Proposal_0.pdf', departments: ['im'], intakes: ['2018-2020'] },
    // ── handbooks ──
    { group: 'handbook', name: 'Student handbook, Intake 2023', note: 'PDF', url: PDF + 'FOB%20Student%20Handbook%20-%20Intake%202023%20FINAL_0.pdf', departments: ['all'], intakes: ['2021-2024'] },
    { group: 'handbook', name: 'Student handbook, Intake 2022', note: 'PDF', url: PDF + 'FOB%20Student%20Handbook%20-%20Intake%202022_0.pdf', departments: ['all'], intakes: ['2021-2024'] },
    { group: 'handbook', name: 'Student handbook, 2017', note: 'PDF, archive', url: PDF + 'FOB%20STUDENT%20HANDBOOK%202017.pdf', departments: ['all'], intakes: ['archive'] },
    { group: 'handbook', name: 'Faculty prospectus 2020', note: 'PDF', url: 'https://uom.lk/sites/default/files/math/files/FOB_Prospectus_2020_0.pdf', departments: ['all'], intakes: ['all'] },
    // ── policies ──
    { group: 'policy', name: 'Academic guidelines of the Faculty (March 2025)', note: 'PDF', url: PDF + 'Academic%20Guidelines%20of%20FOB%20March%202025_0.pdf', departments: ['all'], intakes: ['all'] },
    { group: 'policy', name: 'Performance criteria', note: 'PDF, Intake 2025 onwards', url: PDF + 'Performance%20Criteria%20Intake%202025%20for%20Website%2027-11-2025_0.pdf', departments: ['all'], intakes: ['2025+'] },
    { group: 'policy', name: 'By-Law No. 14 of 2025', note: 'PDF, residence, discipline, anti-ragging and harassment', url: 'https://uom.lk/sites/default/files/inline-files/By-Law%20No.14%20of%202025-%20Conditions%20of%20Residence%2C%20Studnet%20Discipline%20and%20Ragging%20%26%20Harrasment%20at%20University%20of%20Moratuwa_0.pdf', departments: ['all'], intakes: ['all'] },
    // ── support ──
    { group: 'support', name: 'Welfare services and boarding information', note: 'Ask about Mahapola, bursaries, local boarding surveys and student event approvals.', url: 'https://uom.lk/welfare', departments: ['all'], intakes: ['all'] },
    { group: 'support', name: 'Travel and student letter forms', note: 'Under Students, find bus and rail season ticket applications, confirmation letters and progress report forms.', url: 'https://uom.lk/welfare/download', departments: ['all'], intakes: ['all'] },
    { group: 'support', name: 'University hostels', note: 'Check eligibility and the current application process with the wardens or Student Welfare.', url: 'https://uom.lk/student-accommodation', departments: ['all'], intakes: ['all'] },
    { group: 'support', name: 'Welfare and hostel contacts', note: 'Find the correct office for financial support or accommodation enquiries.', url: 'https://uom.lk/welfare/contacts', departments: ['all'], intakes: ['all'] },
    { group: 'support', name: 'Student Counselling Unit', note: 'Find university support for academic, personal and social concerns.', url: 'https://uom.lk/scu', departments: ['all'], intakes: ['all'] },
    { group: 'support', name: 'Counsellor directory', note: 'Find a university counsellor through the official directory.', url: 'https://uom.lk/scu/student-counsellors', departments: ['all'], intakes: ['all'] },
    { group: 'support', name: 'Society and event support', note: 'Check which student activities and approvals the Welfare Division helps with.', url: 'https://uom.lk/student-welfare-facilities', departments: ['all'], intakes: ['all'] },
    { group: 'support', name: 'BFSU complaints & feedback form', note: 'Lists Batches 21–25. Email the Union if your batch is missing.', url: 'https://forms.gle/uPNxwgi6P3wp8HAA8', departments: ['all'], intakes: ['all'] },
    // ── careers & research ──
    { group: 'career', name: 'Career Guidance Unit (CGU)', note: 'CV clinics, workshops, placements', url: 'https://uom.lk/cgu', departments: ['all'], intakes: ['all'] },
    { group: 'career', name: 'Business Research Unit & ICBR', url: 'https://uom.lk/business/bru/icbr', departments: ['all'], intakes: ['all'] },
    { group: 'career', name: 'International scholarships (EAP)', url: 'https://uom.lk/eap/news-students', departments: ['all'], intakes: ['all'] },
];

// People students are told to contact. Emails are the published university addresses.
export const supportContacts = {
    counsellors: [
        { name: 'Prof. (Ms.) G.N. Kuruppu', unit: 'Dean / Industrial Management', email: 'gayithri@uom.lk' },
        { name: 'Dr. (Ms.) S.D. Perera', unit: 'Decision Sciences', email: 'sulaniep@uom.lk' },
        { name: 'Prof. D.M. Mudalige', unit: 'Industrial Management', email: 'darshanadm@uom.lk' },
        { name: 'Dr. (Ms.) Amali Wijekoon', unit: 'Management of Technology', email: 'amaliw@uom.lk' },
        { name: 'Ms. T.S.D. Yapa', unit: 'Faculty of Business', email: 'sajeewanied@uom.lk', phone: '+94 11 2640433 (ext. 6351 / 6350)' },
    ],
    ugs: [
        { name: 'Ms. Dhananjani Chethana', scope: 'Registrations, repeats, leave, Moodle', email: 'chethanad@uom.lk' },
        { name: 'Ms. Sajini Srikugan', scope: 'DB modules / Management of Technology', email: 'Sajinis.20@uom.lk' },
        { name: 'Ms. Uththara Nandadewa', scope: 'Decision Sciences', email: 'uththarag@uom.lk' },
    ],
    note: 'Confirm the current Director of Undergraduate Studies on the UGS page before quoting a name; two university pages currently differ.',
};
