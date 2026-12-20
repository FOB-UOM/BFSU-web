import test from 'node:test';
import assert from 'node:assert/strict';
import { getNews, getEvents, yearOf } from '../src/utils/content.js';
import { eventsData } from '../src/data/eventsData.js';
import { newsData } from '../src/data/newsData.js';
import { formatDate, safeUrl } from '../src/utils/format.js';

const LEGACY_EVENTS = ['hanthana-trip-batch-24', 'sarasavi-panhida-2025', 'bfsu-cricket-match-2025', 'kodu-heena', 'wasath-hiru-mangalyaya-2025', 'iced-coffee-dansala-2025'];
const LEGACY_NEWS = ['colours-award-winners-2025', 'urgent-safety-alert', 'student-feedback-form'];

test('all original events and news are preserved', () => {
    for (const s of LEGACY_EVENTS) assert.ok(eventsData.some((e) => e.slug === s), s);
    for (const s of LEGACY_NEWS) assert.ok(newsData.some((n) => n.slug === s), s);
});

test('Sinhala and Tamil text survives intact', () => {
    const all = JSON.stringify([...eventsData, ...newsData]);
    assert.match(all, /[඀-෿]/);
    assert.match(all, /[஀-௿]/);
});

test('only reviewed items are published', () => {
    assert.ok(getNews().every((n) => n.reviewed === true));
    assert.ok(getEvents().every((e) => e.reviewed === true));
});

test('event date and published date are separate fields', () => {
    const cba = eventsData.find((e) => e.slug === 'cba-forum-2026');
    assert.equal(cba.isoDate, '2026-10-27');
    assert.equal(cba.publishedDate, null); // The Faculty report confirms the event day only.
    assert.equal(yearOf(cba), '2026');
});

test('formatting helpers never invent dates', () => {
    assert.equal(formatDate(null), '');
    assert.equal(formatDate('2027-02-08'), '8 February 2027');
    assert.equal(safeUrl('javascript:alert(1)'), null);
});
