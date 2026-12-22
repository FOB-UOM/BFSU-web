// Transcribed left to right from BFSU's 6 October 2026 incoming artwork.
// Keep the published Sinhala spellings. Announcement date is not a term boundary.
// BFSU authorized web publication of the poster and its 11 crops with member consent.
// These English spellings were supplied for local review only. Move each
// confirmed value into its member record before publishing.
const previewEnglish = import.meta.env?.DEV || import.meta.env?.MODE === 'review' ? {
    'treasurer': 'Nithila Silva',
    'assistant-secretary': 'Kalhara Rathnayake',
    'samarawithana': 'Reshan Samarawithana',
    'navodya': 'Tharushi Navodya',
    'kavindya': 'Ridmi Kavindya',
} : {};

export const committeeData = {
    show: true,
    current: {
        label: 'Current committee',
        poster: '/committee/incoming.jpg',
        thumbnail: '/committee/incoming-thumb.webp',
        width: 1000,
        height: 1000,
        alt: 'October 2026 committee announcement in Sinhala',
        members: [
            { english: 'Lakshan Kosala', name: 'ලක්ෂාන් කෝසල', role: 'President', portrait: 'president' },
            { english: 'Harsha Jayaweera', name: 'හර්ෂ ජයවීර', role: 'Vice President', portrait: 'vice-president' },
            { english: 'Senura Niduk', name: 'සෙනුර නිදුක්', role: 'Secretary', portrait: 'secretary' },
            { english: 'Poorna Lakshan', name: 'පූර්ණ ලක්ෂාන්', role: 'Editor', portrait: 'editor' },
            { english: previewEnglish['treasurer'], name: 'නිතිල සිල්වා', role: 'Junior Treasurer', portrait: 'treasurer' },
            { english: previewEnglish['assistant-secretary'], name: 'කල්හාර රත්නායක', role: 'Assistant Secretary', portrait: 'assistant-secretary' },
            { english: 'Dinuka Himsara', name: 'දිනුක හිමිසර', role: 'Co-editor', portrait: 'co-editor' },
            { english: 'Uthpala Welgama', name: 'උත්පලා වෙල්ගම', role: 'Committee member', portrait: 'welgama' },
            { english: previewEnglish['samarawithana'], name: 'රෙෂාන් සමරවිතාන', role: 'Committee member', portrait: 'samarawithana' },
            { english: previewEnglish['navodya'], name: 'තරුෂි නවෝද්‍යා', role: 'Committee member', portrait: 'navodya' },
            { english: previewEnglish['kavindya'], name: 'රිද්මි කාවින්ද්‍යා', role: 'Committee member', portrait: 'kavindya' },
        ],
        announced: '6 October 2026',
        announcement: 'https://www.facebook.com/BfacMora/posts/pfbid0bdpshfDkbuVnDzdsNiQ2trZECwY6Hp9PhNhZVa84EfD57WDPYcFTmDjisKxtmuwKl',
        artwork: 'https://www.facebook.com/photo/?fbid=1525222412742261&set=a.522411629690016',
        linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7513229906579820544/',
        outgoing: 'https://www.facebook.com/BfacMora/posts/pfbid0319roTkxgWXmkRK4N35A1hAN4AXHcnLhRkgcMi3rfMvXp82nFQuE3SeUxba5uLwrql',
    },
    archive: [
        {
            label: 'Previous committee (2026 announcement)',
            poster: '/images/committee/poster.jpg',
            width: 900,
            height: 1024,
            alt: 'Archived BFSU committee announcement poster from 2026, in Sinhala. Not the current committee.',
        },
    ],
    seniorAdvisor: null,
};
