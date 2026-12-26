import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { lifeFrames } from '../src/data/life.js';
import { societies } from '../src/data/societiesData.js';
import { leadership } from '../src/data/leadership.js';
import { getEvents, getEventBySlug } from '../src/utils/content.js';

test('the twelve reserved prints stay within the composition and reference published events', () => {
    assert.equal(lifeFrames.length, 12);
    assert.equal(new Set(lifeFrames.map(item => item.label)).size, lifeFrames.length);
    for (const { box: [x,y,w,h], photo } of lifeFrames) {
        assert.ok(x >= 0 && y >= 0 && w > 0 && h > 0 && x+w <= 300 && y+h <= 38);
        if (!photo) continue;
        assert.ok(photo.alt?.trim());
        assert.ok(photo.src.startsWith('/images/') && existsSync('public' + photo.src));
        if (photo.event) assert.ok(getEventBySlug(photo.event));
        if (photo.href) assert.ok(/^https:\/\//.test(photo.href));
        if (photo.date) assert.ok(Number.isFinite(Date.parse(photo.date)));
    }
});

test('each society has its own identity, activities and dated officers', () => {
    for (const society of societies) {
        assert.ok(society.description && society.logo && existsSync('public' + society.logo));
        assert.ok(getEvents().some(event => event.society === society.shortName));
        if (society.id === 'bfsu') continue; // Existing Union roster has a dedicated suite.
        const records = leadership[society.id];
        assert.ok(records.length);
        for (const record of records) {
            assert.ok(record.members.length && record.label && record.source.startsWith('https://'));
            for (const member of record.members) {
                assert.ok(member.name && member.role);
                if (member.portrait) assert.ok(existsSync('public' + member.portrait));
            }
        }
    }
});

test('Abhimanthra keeps the original slug and the supplied external viewing link', () => {
    const event = getEventBySlug('abhimantra-2026');
    assert.equal(event.society, 'BPMSS');
    assert.equal(event.aftermovie, 'https://drive.google.com/file/d/1KxsYzYqMDcMbpw8Tqw0nTifkP2F2PUtc/view?usp=sharing');
});
