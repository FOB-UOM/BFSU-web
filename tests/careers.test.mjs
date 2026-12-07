import test from 'node:test';
import assert from 'node:assert/strict';
import { sriLankaToday, daysBetween } from '../src/utils/time.js';
import { listingStatus, isVisible, splitListings, locationOptions, matchesFilters, urgencyLabel } from '../src/utils/careers.js';
import { careerPathways } from '../src/data/careerPathwaysData.js';

// Sri Lanka is UTC+05:30. 23:59:59 on 10 Dec in Colombo = 18:29:59Z on 10 Dec.
const at = (iso) => new Date(iso);

test('Sri Lanka date rolls over at 18:30 UTC', () => {
    assert.equal(sriLankaToday(at('2026-12-10T18:29:59Z')), '2026-12-10');
    assert.equal(sriLankaToday(at('2026-12-10T18:30:00Z')), '2026-12-11');
});
test('a listing is still open at 23:59:59 Sri Lanka time on its closing day', () => {
    const job = { closingDate: '2026-12-10', verifiedDate: '2026-12-07' };
    assert.equal(isVisible(job, at('2026-12-10T18:29:59Z')), true);
});
test('a listing disappears one second later', () => {
    const job = { closingDate: '2026-12-10', verifiedDate: '2026-12-07' };
    assert.equal(isVisible(job, at('2026-12-10T18:30:00Z')), false);
    assert.equal(listingStatus(job, at('2026-12-10T18:30:00Z')).state, 'expired');
});
test('visitor timezone does not matter: same instant, same answer', () => {
    const job = { closingDate: '2026-12-10', verifiedDate: '2026-12-07' };
    assert.equal(isVisible(job, new Date(Date.UTC(2026, 11, 10, 20, 0, 0))), false); // 01:30 on 11 Dec in Colombo
});
test('closing within 5 days is flagged "soon" with a label', () => {
    const job = { closingDate: '2026-12-10', verifiedDate: '2026-12-07' };
    const s = listingStatus(job, at('2026-12-07T05:00:00Z'));
    assert.equal(s.state, 'soon');
    assert.equal(s.daysLeft, 3);
    assert.equal(urgencyLabel(s), 'Closes in 3 days');
});
test('closing later than 5 days is plain "open"', () => {
    assert.equal(listingStatus({ closingDate: '2026-12-31', verifiedDate: '2026-12-07' }, at('2026-12-07T05:00:00Z')).state, 'open');
});
test('rolling listings go stale 14 days after verification and are hidden', () => {
    const roll = { closingDate: null, verifiedDate: '2026-12-07' };
    assert.equal(isVisible(roll, at('2026-12-21T05:00:00Z')), true); // day 14
    assert.equal(isVisible(roll, at('2026-12-22T05:00:00Z')), false); // day 15
});
test('splitListings sorts by closing date, rolling last, and counts hidden', () => {
    const items = [
        { id: 'a', closingDate: '2026-12-20', verifiedDate: '2026-12-07' },
        { id: 'b', closingDate: null, verifiedDate: '2026-12-07' },
        { id: 'c', closingDate: '2026-12-09', verifiedDate: '2026-12-07' },
        { id: 'd', closingDate: '2026-12-01', verifiedDate: '2026-11-20' },
    ];
    const { visible, hiddenCount } = splitListings(items, at('2026-12-08T05:00:00Z'));
    assert.deepEqual(visible.map((v) => v.id), ['c', 'a', 'b']);
    assert.equal(hiddenCount, 1);
});
test('track, type and location filters', () => {
    const o = { tracks: ['BA', 'BPM'], type: 'Internship', location: 'Colombo, Western Province' };
    assert.equal(matchesFilters(o, { track: 'BA', type: 'Internship', location: 'Colombo' }), true);
    assert.equal(matchesFilters(o, { location: 'Malabe' }), false);
    assert.equal(matchesFilters(o, { track: 'FSM' }), false);
    assert.equal(matchesFilters(o, { type: 'Management Trainee' }), false);
    assert.equal(matchesFilters(o, {}), true);
    assert.deepEqual(locationOptions([{ location: 'Malabe' }, { location: 'Colombo, WP' }, { location: 'Colombo' }]), ['Colombo', 'Malabe']);
});
test('career pathways cover BA, BPM and FSM', () => {
    assert.deepEqual(careerPathways.map((p) => p.code), ['BA', 'BPM', 'FSM']);
    assert.ok(careerPathways.every((p) => p.roles.length >= 4 && p.deptSlug));
});
test('daysBetween is calendar-day based', () => {
    assert.equal(daysBetween('2026-12-07', '2027-02-08'), 63);
    assert.equal(daysBetween('2027-02-08', '2027-02-08'), 0);
});
