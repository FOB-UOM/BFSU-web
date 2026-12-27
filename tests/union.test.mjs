import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { eventsData } from '../src/data/eventsData.js';
import { newsData } from '../src/data/newsData.js';
import { visibleInEdition } from '../src/utils/content.js';
import { albums, photos } from '../src/data/galleryData.js';
import { committeeData } from '../src/data/committeeData.js';
import { navLinks, moreLinks, contactLink } from '../src/data/linksData.js';
import { timeline } from '../src/data/facultyData.js';

const items = [...eventsData, ...newsData];
const find = slug => items.find(x => x.slug === slug);

test('union navigation retains supporting destinations', () => {
    assert.deepEqual(navLinks.map(x => x.name), ['Our Union', 'News', 'Events', 'Support', 'Societies']);
    assert.deepEqual(moreLinks.map(x => x.name), ['Academics', 'Careers', 'Resources', 'Gallery', '10 Years']);
    assert.equal(contactLink.to, '/contact');
});

test('legacy articles resolve and only explicitly selected drafts enter review mode', () => {
    const paths = new Set([...eventsData.map(x => '/events/' + x.slug), ...newsData.map(x => '/news/' + x.slug)]);
    for (const path of [
        "/events/batch-26-inauguration-2026",
        "/events/hanthana-trip-batch-24",
        "/events/sarasavi-panhida-2025",
        "/events/wasath-hiru-mangalyaya-2025",
        "/events/iced-coffee-dansala-2025",
        "/events/bfsu-cricket-match-2025",
        "/events/kodu-heena",
        "/news/inter-university-championship-2026",
        "/news/colours-award-winners-2025",
        "/news/urgent-safety-alert",
        "/news/student-feedback-form",
        "/news/ugs-exam-timetables-dec-2026",
        "/news/insurechamp-2026-second-runner-up",
        "/events/icbr-2026",
        "/news/uom-research-week-2026-icbr",
        "/events/cba-forum-2026",
        "/events/finnovate-summit-and-finchron-2026",
        "/events/abhimantra-2026",
        "/events/nedp-phase-3-2026",
        "/events/sobha-26",
        "/news/prof-gayithri-kuruppu-appointed-4th-dean",
        "/events/capital-market-video-series-2026",
        "/news/first-fsm-cohort-batch-20-graduates",
        "/events/icbr-2025",
        "/events/are-you-ready-2025",
        "/events/cba-forum-2024",
        "/events/cfa-affiliation-2024",
        "/events/fob-code-slam-2021",
        "/events/adcon-2021-champions",
        "/news/slfjbe-2019-champions",
        "/events/sahas-roo-2017"
]) assert.ok(paths.has(path), path);
    const preview = items.filter(x => x.preview);
    assert.ok(preview.length);
    for (const item of preview) {
        assert.ok(item.sources.length);
        assert.ok(visibleInEdition(item, 'review'));
        assert.equal(visibleInEdition(item, 'production'), false);
    }
    assert.equal(visibleInEdition({ reviewed: false }, 'review'), false);
});

test('committee, Faculty and Union milestones stay distinct', () => {
    assert.ok(timeline.some(x => x.date === '2017-02-08' && x.title.includes('Faculty')));
    assert.ok(timeline.some(x => x.date === '2018-06-12' && x.title.includes('Union')));
    assert.match(committeeData.current.artwork, /1525222412742261/);
    assert.notEqual(committeeData.current.poster, committeeData.archive[0].poster);
    assert.notEqual(committeeData.current.announcement, committeeData.current.outgoing);
});

test('publication days, awards and school sessions preserve evidence boundaries', () => {
    assert.equal(find('sarasavi-panhida-2025').isoEndDate, null);
    assert.match(find('sarasavi-panhida-2025').dateLabel, /8, 9 & 11/);
    assert.equal(find('first-fsm-cohort-batch-20-graduates').eventDate, '2025-12-18');
    assert.equal(find('abhimantra-2026').isoDate, '2026-10-12');
    assert.equal(find('hanthana-trip-batch-24').publishedDate, '2026-01-28');
    assert.equal(find('business-gold-medals-2026').eventDate, null);
    assert.doesNotMatch(JSON.stringify(find('insurechamp-2026-second-runner-up')), /Elegant Team|TikTok/);
    assert.equal(find('bfsu-cricket-match-2025').status, 'archive');
});

test('only local, credited files enter the gallery and article media', () => {
    assert.equal(new Set(albums.map(x => x.url)).size, albums.length);
    for (const album of albums) assert.ok(album.credit && album.url.startsWith('https://'));
    for (const item of items) {
        for (const file of [item.cover, ...item.gallery || []].filter(Boolean)) {
            assert.ok(photos[file]?.alt && photos[file].credit, file);
            assert.ok(existsSync('public' + photos[file].thumb));
        }
    }
});

test('the July quiz remains separate from InsureChamp and links to the host gallery', () => {
    const quiz = find('financial-literacy-quiz-2026');
    assert.equal(quiz.eventDate, '2026-07-07');
    assert.equal(quiz.publishedDate, null);
    assert.equal(find('insurechamp-2026-second-runner-up').eventDate, '2026-11-25');
    assert.ok(albums.some(album => album.url === quiz.sources[0].url));
    assert.equal(find('cfa-career-fest-2026').isoDate, '2026-03-27');
});

test('the October roster identifies eleven elected representatives in the original script', () => {
    const { members, announced, poster } = committeeData.current;
    assert.equal(announced, '6 October 2026');
    assert.equal(poster, '/committee/incoming.jpg');
    assert.ok(existsSync('public' + poster));
    assert.ok(existsSync('public' + committeeData.current.thumbnail));
    assert.equal(new Set(members.map(m => m.portrait)).size, 11);
    for (const { portrait } of members) assert.ok(existsSync('public/committee/' + portrait + '.webp'), portrait);
    assert.equal(members.find(m => m.portrait === 'treasurer').role, 'Junior Treasurer');
    assert.equal(new Set(members.map(m => m.name)).size, 11);
    assert.equal(members.filter(m => m.role === 'Committee member').length, 4);
    assert.ok(members.every(m => /\p{Script=Sinhala}/u.test(m.name) && m.role));
    assert.equal(new Set(members.map(m => m.english)).size, 11);
    assert.ok(members.every(m => m.english && !/\p{Script=Sinhala}/u.test(m.english)));
});
