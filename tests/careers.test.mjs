import test from 'node:test';
import assert from 'node:assert/strict';
import { sriLankaToday, daysBetween } from '../src/utils/time.js';
import { existsSync } from 'node:fs';
import { careerPathways } from '../src/data/careerPathwaysData.js';

// Sri Lanka is UTC+05:30. 23:59:59 on 10 Dec in Colombo = 18:29:59Z on 10 Dec.
const at = (iso) => new Date(iso);

test('Sri Lanka date rolls over at 18:30 UTC', () => {
    assert.equal(sriLankaToday(at('2026-12-10T18:29:59Z')), '2026-12-10');
    assert.equal(sriLankaToday(at('2026-12-10T18:30:00Z')), '2026-12-11');
});
test('career content provides guidance without employer applications', () => {
    assert.equal(existsSync('src/data/careerOpportunities.json'), false);
    assert.equal(existsSync('src/utils/careers.js'), false);
    for (const p of careerPathways) {
        assert.ok(p.skills && p.project && p.qualification && p.sectors.length);
        assert.doesNotMatch(JSON.stringify(p), /applicationUrl|closingDate|verifiedDate|employer|apply now/i);
    }
});
test('career pathways cover BA, BPM and FSM', () => {
    assert.deepEqual(careerPathways.map((p) => p.code), ['BA', 'BPM', 'FSM']);
    assert.ok(careerPathways.every((p) => p.roles.length >= 4 && p.deptSlug));
});
test('daysBetween is calendar-day based', () => {
    assert.equal(daysBetween('2026-12-07', '2027-02-08'), 63);
    assert.equal(daysBetween('2027-02-08', '2027-02-08'), 0);
});
