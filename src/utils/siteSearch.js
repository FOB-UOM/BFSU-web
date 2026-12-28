import { getEvents, getNews, yearOf } from './content.js';
import { footerQuickLinks, quickLinks } from '../data/linksData.js';
import { siteConfig } from '../data/siteConfig.js';
import { departments } from '../data/departmentsData.js';
import { academicUnits, departmentalSocieties, partnerClubs } from '../data/societiesData.js';
import { leadership } from '../data/leadership.js';
import { committeeData } from '../data/committeeData.js';
import { resources, supportContacts } from '../data/resourcesData.js';
import { careerPathways } from '../data/careerPathwaysData.js';
import { timeline } from '../data/facultyData.js';
import { albums } from '../data/galleryData.js';

// Keep vowel signs in Sinhala and Tamil. Ignore punctuation, case and joiners.
function normalize(text) {
    return text.normalize('NFC').toLowerCase().replace(/['’\u200c\u200d]/gu, '')
        .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
}

const index = [];
function add(title, url, type, aliases, ...keywords) {
    const name = normalize(title);
    const text = normalize([title, type, aliases, ...keywords].flat(Infinity).join(' '));
    index.push({ title, url, type, name, text, aliases: aliases.map(normalize) });
}

const pageTerms = {
    '/': siteConfig.university,
    '/about': [siteConfig.name, siteConfig.shortName, siteConfig.union.description],
    '/support': 'student welfare counselling funding accommodation travel forms',
    '/academics': [siteConfig.faculty.description, 'BBSc degree programme departments'],
    '/societies': ['departmental clubs', partnerClubs.map(c => c.name)],
    '/resources': ['student handbooks timetables UGS student counsellors',
        [...supportContacts.counsellors, ...supportContacts.ugs].map(c => c.name)],
    '/gallery': ['photos photographs albums', albums.map(a => a.title)],
    '/10-years': [siteConfig.anniversary.heading, 'history timeline', timeline.map(t => [t.title, t.text])],
    '/contact': ['BFSU email phone feedback Facebook LinkedIn', siteConfig.contact.email,
        siteConfig.contact.faculty.name, siteConfig.contact.faculty.email],
};
for (const { name, to } of footerQuickLinks) add(name, to, 'Page', to === '/about' ? ['BFSU'] : [], pageTerms[to]);

if (committeeData.show) {
    add('BFSU committee', '/about#committee', 'Our Union', ['representatives'],
        committeeData.current.members.map(m => [m.english, m.name, m.role]));
}
for (const s of departmentalSocieties) {
    add(s.name + ' (' + s.shortName + ')', '/societies/' + s.id, 'Society', [s.shortName], s.description, s.flagshipInitiatives,
        'committee leadership', leadership[s.id]?.[0]?.members.map(m => [m.name, m.role]));
}
for (const unit of academicUnits) add(unit.name, '/societies#' + unit.id, 'Academic unit', [unit.shortName]);
for (const d of departments) {
    const course = d.specialization;
    add(course.name, '/academics/' + d.slug, d.name, [d.code, course.code, d.name.replace(/^Department of /, '')], course.focusAreas,
        d.head.name, d.minors.map(m => m.name), d.postgraduate.map(p => p.name));
}
for (const p of careerPathways) {
    add(p.name, '/careers?track=' + p.code, 'Career pathways', [p.code], p.roles, p.skills, p.sectors);
}

// Use the same publication gate and ordering as the news and event archives.
for (const [section, type, items] of [['news', 'News', getNews()], ['events', 'Event', getEvents()]]) {
    for (const item of items) {
        const label = [type, yearOf(item)].filter(Boolean).join(' · ');
        add(item.title, '/' + section + '/' + item.slug, label, [item.slug], item.category, item.society,
            item.department, item.location, item.summary, item.blocks?.map(b => [b.text, b.label, b.items]));
    }
}
for (const r of resources) {
    const quick = quickLinks.find(link => link.url === r.url);
    add(r.name, r.url, r.group === 'support' ? 'Support' : 'Resource', quick ? [quick.title] : [], r.note, quick?.description);
}
for (const link of quickLinks) {
    if (!resources.some(r => r.url === link.url)) add(link.title, link.url, 'Resource', [], link.description);
}

export function searchSite(query) {
    const phrase = normalize(query);
    if (!phrase) return [];
    const words = phrase.split(' ');
    const matches = index.filter(entry => words.every(word => (' ' + entry.text).includes(' ' + word)));
    function rank({ name, aliases, text }) {
        if (name === phrase || aliases.includes(phrase)) return 5;
        if (name.startsWith(phrase)) return 4;
        if (name.includes(phrase)) return 3;
        if (words.every(word => name.includes(word))) return 2;
        return aliases.some(alias => alias.startsWith(phrase)) || text.includes(' ' + phrase + ' ') ? 1 : 0;
    }
    return matches.sort((a, b) => rank(b) - rank(a));
}
