// Dated records only. A single named officer does not establish a full term.
// portrait and posters are optional. Add local URLs only after publication consent.
const announcement = 'https://www.linkedin.com/search/results/content/?keywords=';
export const leadership = {
    soba: [{
        label: 'CBA Forum, October 2026',
        note: 'Dinusha Weerawardena described leading the society in the planning and delivery of the 2026 forum.',
        source: announcement + encodeURIComponent('"Society of Business Analytics" "Executive Committee" "Moratuwa"'),
        sourceLabel: 'President’s account on LinkedIn',
        members: [{ name: 'Dinusha Weerawardena', role: 'President' }],
    }],
    bpmss: [{
        label: '2025/2026 term',
        note: 'Punsisi Kanchana reflected on serving as president and working with the executive committee during this term.',
        source: announcement + encodeURIComponent('"BPM Students" "committee" "Moratuwa"'),
        sourceLabel: 'Term reflection on LinkedIn',
        members: [{ name: 'Punsisi Kanchana', role: 'President' }],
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
        ],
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
