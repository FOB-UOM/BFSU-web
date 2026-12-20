// Run: npm run validate. Checks every data file before you commit. Exit code 1 on errors;
// warnings (missing permissions, unverified items) are printed but do not fail the build.
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = (p) => import(pathToFileURL(path.join(root, p)).href);
const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

const slugRe = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const dayRe = /^\d{4}-\d{2}-\d{2}$/;
const isDay = (d) => dayRe.test(d) && !Number.isNaN(Date.parse(`${d}T00:00:00Z`)) && new Date(`${d}T00:00:00Z`).toISOString().startsWith(d);
const https = (u) => typeof u === 'string' && /^https:\/\/[^\s]+$/.test(u);
const fileOk = (p) => !p || fs.existsSync(path.join(root, 'public', p));

const { ICON_KEYS } = await load('src/utils/iconKeys.js');
const { newsData } = await load('src/data/newsData.js');
const { eventsData } = await load('src/data/eventsData.js');
const { departments } = await load('src/data/departmentsData.js');
const { societies, academicUnits } = await load('src/data/societiesData.js');
const { resources, intakeOptions, departmentOptions, groupLabels } = await load('src/data/resourcesData.js');
const { timeline, faculty } = await load('src/data/facultyData.js');
const { committeeData } = await load('src/data/committeeData.js');
const { siteConfig } = await load('src/data/siteConfig.js');
const careers = JSON.parse(fs.readFileSync(path.join(root, 'src/data/careerOpportunities.json'), 'utf8'));

const DEPTS = ['Faculty-wide', 'DS', 'IM', 'MOT'];
const slugs = { news: new Set(), events: new Set() };

// ── news + events ──
for (const [name, list] of [['news', newsData], ['events', eventsData]]) {
    for (const it of list) {
        const id = `${name}:${it.slug}`;
        if (!slugRe.test(it.slug || '')) err(`${id} bad slug`);
        if (slugs[name].has(it.slug)) err(`${id} duplicate slug`);
        slugs[name].add(it.slug);
        if (!it.title) err(`${id} missing title`);
        for (const f of ['isoDate', 'isoEndDate', 'publishedDate', 'eventDate']) if (it[f] != null && !isDay(it[f])) err(`${id} ${f} must be a real YYYY-MM-DD date or null`);
        if (!DEPTS.includes(it.department)) err(`${id} department must be one of ${DEPTS.join(', ')}`);
        if (!it.society) err(`${id} missing society`);
        if (!it.category) err(`${id} missing category`);
        if (it.icon && !ICON_KEYS.includes(it.icon)) err(`${id} unknown icon "${it.icon}"`);
        if (typeof it.reviewed !== 'boolean') err(`${id} reviewed must be true/false`);
        if (name === 'events' && !['upcoming', 'completed', 'archive'].includes(it.status)) err(`${id} invalid event status`);
        if (!fileOk(it.cover)) err(`${id} cover not found: ${it.cover}`);
        for (const g of it.gallery || []) if (!fileOk(g)) err(`${id} gallery image not found: ${g}`);
        for (const y of it.youtubeIds || []) if (!/^[A-Za-z0-9_-]{11}$/.test(y)) err(`${id} bad YouTube id ${y}`);
        for (const s of it.sources || []) if (!https(s.url) || !s.label) err(`${id} source needs label and https url`);
        for (const b of it.blocks || []) if (b.type === 'link' && !https(b.url)) err(`${id} link block needs an https URL`);
        if (it.cover && it.coverStatus === 'pending') warn(`${id}: image permission still pending (${it.coverCredit})`);
        if (it.cover && !it.coverStatus && it.cover.includes('/events/')) warn(`${id}: add coverStatus owned|pending`);
    }
}

// ── timeline links ──
for (const t of timeline) {
    if (t.to) {
        const [, kind, slug] = t.to.split('/');
        if (!slugs[kind]?.has(slug)) err(`timeline "${t.title}" links to missing ${t.to}`);
    }
    if (t.source && !https(t.source)) err(`timeline "${t.title}" source must be https`);
}

// ── departments / societies ──
const socIds = new Set(societies.map((s) => s.id));
for (const d of departments) {
    if (!socIds.has(d.society)) err(`department ${d.slug}: unknown society ${d.society}`);
    if (!fileOk(d.logo)) err(`department ${d.slug}: logo missing`);
    for (const u of Object.values(d.officialUrls)) if (!https(u)) err(`department ${d.slug}: non-https URL`);
    for (const p of d.postgraduate) if (!https(p.url)) err(`department ${d.slug}: postgraduate URL must be https`);
}
for (const s of [...societies, ...academicUnits]) {
    for (const [k, u] of Object.entries(s.socials || {})) if (u && !https(u)) err(`society ${s.id}: ${k} must be https`);
    if (s.website && !https(s.website)) err(`society ${s.id}: website must be https`);
    if (s.logo && !fileOk(s.logo)) err(`society ${s.id}: logo file missing`);
    if (!s.logo && s.id !== 'bru') warn(`society ${s.id}: no official logo yet (lettered mark shown)`);
    if (s.seniorAdvisor?.needsConfirmation) warn(`society ${s.id}: senior advisor needs confirmation (hidden on site)`);
    if (s.id !== 'bfsu' && s.id !== 'bru' && !Object.values(s.socials || {}).some(Boolean)) warn(`society ${s.id}: no verified social links yet`);
}

// ── resources ──
const intakeIds = new Set(intakeOptions.map((o) => o.id));
const deptIds = new Set(departmentOptions.map((o) => o.id));
for (const r of resources) {
    if (!https(r.url)) err(`resource "${r.name}": URL must be https`);
    if (!groupLabels[r.group]) err(`resource "${r.name}": unknown group ${r.group}`);
    for (const i of r.intakes) if (i !== 'all' && !intakeIds.has(i)) err(`resource "${r.name}": unknown intake ${i}`);
    for (const d of r.departments) if (d !== 'all' && !deptIds.has(d)) err(`resource "${r.name}": unknown department ${d}`);
}

// ── careers ──
const ids = new Set();
const trackCodes = new Set(careers.tracks.map((t) => t.code));
const TYPES = ['Internship', 'Management Trainee', 'Graduate / Entry-Level'];
for (const [list, label] of [[careers.fixedDeadlineOpportunities, 'fixed'], [careers.rollingOpportunities, 'rolling'], [careers.scholarshipsAndFellowships, 'scholarship']]) {
    for (const o of list) {
        const id = `career:${o.id}`;
        if (ids.has(o.id)) err(`${id} duplicate id`);
        ids.add(o.id);
        if (!o.title) err(`${id} missing title`);
        if (!https(o.applicationUrl)) err(`${id} applicationUrl must be https`);
        if (o.officialPortalUrl && !https(o.officialPortalUrl)) err(`${id} officialPortalUrl must be https`);
        if (!isDay(o.verifiedDate)) err(`${id} verifiedDate must be YYYY-MM-DD`);
        if (o.closingDate != null && !isDay(o.closingDate)) err(`${id} closingDate must be YYYY-MM-DD or null`);
        if (label === 'fixed' && !o.closingDate) err(`${id} fixed listing needs a closingDate`);
        for (const t of o.tracks || []) if (!trackCodes.has(t)) err(`${id} unknown track ${t}`);
        if (label !== 'scholarship' && !TYPES.includes(o.type)) err(`${id} type must be one of ${TYPES.join(' | ')}`);
        if (/lecturer|professor|academic staff|non-academic/i.test(o.title)) err(`${id} looks like university staff recruitment (not allowed in Career Hub)`);
        if (o.closingDate && o.verifiedDate && o.closingDate < o.verifiedDate) warn(`${id} already closed when verified`);
    }
}
for (const r of careers.permanentCareerResources) if (!https(r.url)) err(`career resource "${r.name}": URL must be https`);
if (!isDay(careers.lastVerifiedDate)) err('careers.lastVerifiedDate invalid');

// ── committee / config / prohibited assets ──
if (committeeData.current?.poster && !fileOk(committeeData.current.poster)) err('current committee poster file not found');
for (const { portrait } of committeeData.current?.members || []) {
    if (portrait && !fileOk('/committee/' + portrait + '.webp')) err('missing portrait for ' + portrait);
}
for (const a of committeeData.archive || []) if (!fileOk(a.poster)) err(`archived committee poster not found: ${a.poster}`);
if (committeeData.show && !committeeData.current?.poster) warn('committee: current poster not supplied yet (original announcement linked, previous poster in archive)');
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(siteConfig.contact.email)) err('siteConfig.contact.email invalid');
else warn(`contact email ${siteConfig.contact.email} must be confirmed by BFSU before launch`);
if (siteConfig.anniversary.statutoryDate !== faculty.tenthAnniversaryDate) err('anniversary.statutoryDate and faculty.tenthAnniversaryDate differ');
if (!siteConfig.anniversary.celebrationDate) warn('anniversary: celebration date not announced (banner says "coming soon")');
if (fs.existsSync(path.join(root, 'public/images/faculty.webp'))) err('public/images/faculty.webp (AI-generated building) must not ship');

if (warnings.length) console.warn('⚠ Items to confirm:\n - ' + warnings.join('\n - ') + '\n');
if (errors.length) { console.error('✗ Content problems:\n - ' + errors.join('\n - ')); process.exit(1); }
console.log(`✓ Content OK (${newsData.length} news, ${eventsData.length} events, ${departments.length} departments, ${societies.length} societies, ${resources.length} resources, ${careers.fixedDeadlineOpportunities.length + careers.rollingOpportunities.length} career listings)`);
