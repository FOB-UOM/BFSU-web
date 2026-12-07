// ─────────────────────────────────────────────────────────────────────────────
// COMMITTEE — poster-only display on /about. No names are stored on the site.
//
// The union announces each committee as a poster image. To publish the CURRENT committee:
//   1. Save the new poster in /public/images/committee/ (about 900×1024, under 300 KB, WebP or JPG).
//   2. Fill in `current` below (poster, width, height, label, alt).
//      `alt` = one sentence describing the poster; do NOT type member names here.
//   3. Move the previous `current` into `archive` (newest first).
// While `current.poster` is null the site shows a "to be announced" panel instead.
// The 2026 poster was reported OUTDATED by the project owner, so it is shown only as an
// archived item and is never presented as the current committee.
// ─────────────────────────────────────────────────────────────────────────────

export const committeeData = {
    show: true,
    current: {
        label: 'Current committee',
        poster: null, // e.g. '/images/committee/poster-2027.webp'
        width: 900,
        height: 1024,
        alt: '',
        pendingMessage: 'The current committee poster will be published here once the union confirms it.',
    },
    archive: [
        {
            label: '2026 academic year (previous committee)',
            poster: '/images/committee/poster.jpg',
            width: 900,
            height: 1024,
            alt: 'Archived BFSU committee announcement poster for the 2026 academic year, in Sinhala. Not the current committee.',
        },
    ],
    seniorAdvisor: { role: 'Senior Advisor (union contact)', name: 'Mr. C.M. Suwandaarachchi', email: 'methsiri@uom.lk' },
};
