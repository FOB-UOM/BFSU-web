// ─────────────────────────────────────────────────────────────────────────────
// COMMITTEE — Board of Officials and Executive Members.
// Plain data only: do NOT import anything in this file.
//
// HOW TO HAND OVER TO A NEW BATCH
//  1. Copy the whole `current` object into `past` (at the top of the array) and
//     change nothing inside it.
//  2. Replace `current` with the new committee.
//  3. Photos are optional: put a square image (600×600 WebP) in public/images/committee/<year>/
//     and set  photo: "/images/committee/2027/president.webp"  — otherwise initials are shown.
//
// NEVER add a name, role or photo that has not been confirmed by the union.
// ─────────────────────────────────────────────────────────────────────────────

export const committeeData = {
    current: {
        label: '2026 academic year',
        officials: [
            { role: 'President', name: 'Yasitha Sandakalum', photo: null },
            { role: 'Secretary', name: 'Miyuranga Rajakaruna', photo: null },
            { role: 'Vice President', name: 'Naveen Sandeepa', photo: null },
            { role: 'Editor', name: 'Prageeth Harshana', photo: null },
            { role: 'Junior Treasurer', name: 'Lakshan Kosala', photo: null },
        ],
        executives: [
            { name: 'Poorna Lakshan', photo: null },
            { name: 'Warsha Joolige', photo: null },
            { name: 'Mayuri Lakshani', photo: null },
            { name: 'Senura Niduk', photo: null },
            { name: 'Lakshitha Ranaweera', photo: null },
            { name: 'Siyani Kumarasinghe', photo: null },
        ],
    },

    // Previous committees, newest first. Same shape as `current`. Empty until the first handover.
    past: [],
};
