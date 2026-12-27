// Dated records only. A single named officer does not establish a full term.
// Portraits: cropped from each society's own 2026 appointment announcements and approved for publication.
// Posters remain unpublished.
const announcement = 'https://www.linkedin.com/search/results/content/?keywords=';
const photographed = org => member => ({
    ...member,
    portrait: '/committee/' + org + '/' + member.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.webp',
});
export const leadership = {
    soba: [{
        label: 'Executive board and committee, 2026',
        source: announcement + encodeURIComponent('"Society of Business Analytics" "executive board"'),
        sourceLabel: 'SOBA board announcement on LinkedIn',
        members: [
            { name: 'Dinusha Weerawardena', role: 'President' },
            { name: 'Sasmika Wickramarathna', role: 'Vice President' },
            { name: 'Shenaya De Mel', role: 'Secretary' },
            { name: 'Tharusha Gamage', role: 'Assistant Secretary' },
            { name: 'Keshani Mahanama', role: 'Junior Treasurer' },
            { name: 'Dinuka Himsara', role: 'Editor' },
            ...['Rashini Dias', 'Thanurdha', 'Kaveen Abeydeera', 'Anouki Perera',
                'Senura Sathsara', 'Nisira Koswatta'].map(name => ({ name, role: 'Committee member' })),
        ].map(photographed('soba')),
    }],
    bpmss: [{
        label: 'Executive committee, 2026/27',
        source: 'https://www.facebook.com/photo.php?fbid=122186455148800986',
        sourceLabel: 'Bpm360 appointment announcement',
        members: [
            { name: 'Ihithisham Fazaal', role: 'President' },
            { name: 'Senun Fernando', role: 'Vice President' },
            { name: 'Abarna Arunagirinathan', role: 'Secretary' },
            { name: 'Sanitha Fernando', role: 'Assistant Secretary' },
            { name: 'Parami Gurusinghe', role: 'Junior Treasurer' },
            ...['Sandali Rajapaksha', 'Shanmuhi Karunanithy', 'Asith Chandrasekara']
                .map(name => ({ name, role: 'Committee member' })),
        ].map(photographed('bpmss')),
    }, {
        label: '2025/2026 founding committee',
        note: 'Two outgoing officers described their roles in the founding committee.',
        source: announcement + encodeURIComponent('"BPM Students" "committee" "Moratuwa"'),
        sourceLabel: 'Term reflection on LinkedIn',
        members: [
            { name: 'Punsisi Kanchana', role: 'President' },
            { name: 'Sethumya De Silva', role: 'Secretary' },
        ],
    }],
    fss: [{
        label: 'Executive board and committee, 2026',
        source: announcement + encodeURIComponent('"Finance Students’ Society" "executive" "UOM"'),
        sourceLabel: 'Industrial Management announcements on LinkedIn',
        members: [
            { name: 'Sinesh Senarathne', role: 'President' },
            { name: 'Hirushan Godagama', role: 'Vice President' },
            { name: 'Uthpala Welgama', role: 'Secretary' },
            { name: 'Udana Weeraratne', role: 'Assistant Secretary' },
            { name: 'M.M. Lakshitha', role: 'Treasurer' },
            ...['Pipuni Pramoda', 'Sanudi Perera', 'Tharindu Rathnayake', 'Siyani Kumarasinghe',
                'Thilexsan Mahenthirarsa', 'Nuwan Chinthaka', 'Deneth Sanidu', 'S. Krishanthan',
                'Reshan Nethmina'].map(name => ({ name, role: 'Executive committee member' })),
        ].map(photographed('fss')),
    }, {
        label: 'Inaugural committee, February 2025',
        source: 'https://uom.lk/pdf/jan-feb-2025-volume-14-issue-01.pdf#page=16',
        sourceLabel: 'University bulletin, page 16 (PDF)',
        members: [
            { name: 'Maheesha Goonaratne', role: 'President' },
            { name: 'Chamika Medagedara', role: 'Vice President' },
            { name: 'Sarah Razook', role: 'Secretary' },
            { name: 'Ornella John', role: 'Assistant Secretary' },
            { name: 'Prof. Darshana Mudalige', role: 'Senior Treasurer' },
            { name: 'Ashini Jayawickrama', role: 'Junior Treasurer' },
            ...['Hiruni Vitharana', 'Vihanga Nethmina', 'Nipuni Hansika', 'Shilpa Kumarasinghe',
                'Mayuri Lakshani', 'Mohammed Mahthi', 'Sinesh Senaratne', 'Kannadhasan Karnan',
                'Uthpala Welgama'].map(name => ({ name, role: 'Committee member' })),
        ],
    }],
};
