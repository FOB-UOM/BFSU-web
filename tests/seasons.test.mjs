import test from 'node:test';
import assert from 'node:assert/strict';
import { seasonAt } from '../src/utils/seasons.js';

for (const [id, month, start, end] of [
    ['christmas', 12, 1, 31], ['valentines', 2, 8, 14], ['new-year', 4, 1, 30],
    ['vesak', 5, 17, 23], ['poson', 6, 15, 21], ['halloween', 10, 29, 31],
]) {
    test(id + ' boundaries and recurrence in Colombo', () => {
        const first = Date.UTC(2027,month-1,start-1,18,30);
        const next = Date.UTC(2027,month-1,end,18,30);
        const at = ms => seasonAt(new Date(ms));
        assert.equal(at(first-1).scheduled, 'rain');
        assert.equal(at(first-1).remaining, 1);
        assert.equal(at(first).scheduled, id);
        assert.equal(at(first).remaining, 86400000);
        assert.equal(at(next-1).scheduled, id);
        assert.equal(at(next).scheduled, 'rain');
        assert.equal(at(first).active, id === 'christmas' ? id : 'rain');
        assert.equal(at(Date.UTC(2028,month-1,start)).scheduled,
            ['vesak','poson'].includes(id) ? 'rain' : id);
    });
}
test('an unimplemented festival uses rain', () => {
    assert.equal(seasonAt(new Date('2028-05-01T12:00:00Z'), [
        {id:'later', month:5, first:1, last:5}
    ]).active, 'rain');
});
