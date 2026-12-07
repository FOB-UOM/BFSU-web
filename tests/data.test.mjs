import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

test('content validation passes (npm run validate)', () => {
    const out = execFileSync('node', ['scripts/validate-content.mjs'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    assert.match(out, /Content OK/);
});
