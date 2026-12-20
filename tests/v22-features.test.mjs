import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { clamp, computeParallaxFrame, lerp, normalizePointer } from '../src/utils/parallax.js';
import { siteConfig } from '../src/data/siteConfig.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const readJpegDimensions = (buf) => {
    assert.equal(buf[0], 0xff);
    assert.equal(buf[1], 0xd8);
    let offset = 2;
    while (offset < buf.length) {
        if (buf[offset] !== 0xff) {
            offset += 1;
            continue;
        }
        const marker = buf[offset + 1];
        // SOF0 (0xC0) or SOF2 (0xC2)
        if (marker === 0xc0 || marker === 0xc2) {
            const height = buf.readUInt16BE(offset + 5);
            const width = buf.readUInt16BE(offset + 7);
            return { width, height, progressive: marker === 0xc2 };
        }
        const segmentLength = buf.readUInt16BE(offset + 2);
        offset += 2 + segmentLength;
    }
    throw new Error('No JPEG SOF marker found');
};

// ── 1. Social sharing thumbnail & initial HTML metadata ──────────────────────

test('public/images/og-cover-v28.jpg is a baseline 1200x630 JPEG sized for WhatsApp/OG crawlers', () => {
    const filePath = path.join(root, 'public/images/og-cover-v28.jpg');
    assert.equal(fs.existsSync(filePath), true, 'og-cover-v28.jpg must exist');
    const buf = fs.readFileSync(filePath);
    const info = readJpegDimensions(buf);
    assert.equal(info.width, 1200);
    assert.equal(info.height, 630);
    assert.equal(info.progressive, false, 'baseline JPEG maximizes WhatsApp/crawler compatibility');
    assert.ok(buf.length > 50_000 && buf.length < 280_000, `expected 50KB..280KB, got ${buf.length}`);
});

test('index.html defines complete Open Graph, Twitter Card, and canonical metadata without JS', () => {
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    const requiredSnippets = [
        '<title>Business Faculty Students’ Union | University of Moratuwa</title>',
        '<link rel="canonical" href="https://bfsu-uom.lk/" />',
        '<meta property="og:type" content="website" />',
        '<meta property="og:url" content="https://bfsu-uom.lk/" />',
        '<meta property="og:title" content="Business Faculty Students’ Union | University of Moratuwa" />',
        'Meet your representatives, find student support and explore news, events and resources from the Business Faculty Students’ Union at the University of Moratuwa.',
        '<meta property="og:image" content="https://bfsu-uom.lk/images/og-cover-v28.jpg" />',
        '<meta property="og:image:secure_url" content="https://bfsu-uom.lk/images/og-cover-v28.jpg" />',
        '<meta property="og:image:type" content="image/jpeg" />',
        '<meta property="og:image:width" content="1200" />',
        '<meta property="og:image:height" content="630" />',
        '<meta property="og:image:alt"',
        '<meta name="twitter:card" content="summary_large_image" />',
        '<meta name="twitter:title" content="Business Faculty Students’ Union | University of Moratuwa" />',
        '<meta name="twitter:image" content="https://bfsu-uom.lk/images/og-cover-v28.jpg" />',
    ];
    for (const snippet of requiredSnippets) {
        assert.ok(html.includes(snippet), `index.html missing expected metadata: ${snippet}`);
    }
    assert.equal(siteConfig.share.title, 'Business Faculty Students’ Union | University of Moratuwa');
    for (const tag of ['og', 'twitter']) {
        assert.ok(html.includes(`${tag}:description" content="${siteConfig.share.description}"`));
        assert.ok(html.includes(`${tag}:image:alt" content="${siteConfig.share.imageAlt}"`));
    }
    assert.ok(!html.includes('og-cover-v2.jpg') && !html.includes('og-cover-v27.jpg'));
    assert.equal(siteConfig.share.imageUrl, 'https://bfsu-uom.lk/images/og-cover-v28.jpg');
});

// ── 2. Interactive 3D parallax math & independent depth separation ───────────

test('normalizePointer clamps coordinates and centers at (0, 0)', () => {
    const rect = { left: 100, top: 200, width: 400, height: 400 };
    assert.deepEqual(normalizePointer(300, 400, rect), { nx: 0, ny: 0, px: 50, py: 50 });
    assert.deepEqual(normalizePointer(500, 200, rect), { nx: 1, ny: -1, px: 100, py: 0 });
    // Out-of-bounds values clamp cleanly
    assert.deepEqual(normalizePointer(9999, -500, rect), { nx: 1, ny: -1, px: 100, py: 0 });
});

test('computeParallaxFrame returns zero motion at rest and distinct layer depths when tilted', () => {
    const rest = computeParallaxFrame(0, 0);
    assert.equal(rest.tiltX, 0);
    assert.equal(rest.tiltY, 0);
    assert.equal(rest.bgX, 0);
    assert.equal(rest.orbitX, 0);
    assert.equal(rest.fgX, 0);

    const active = computeParallaxFrame(1, -0.5);
    assert.ok(Math.abs(active.tiltX) <= 5.5 && Math.abs(active.tiltY) <= 5.5, 'tilt stays subtle');
    // Background counter-moves opposite to foreground for genuine 3D depth separation
    assert.ok(active.bgX < 0, 'background shifts opposite pointer');
    assert.ok(active.orbitX > 0 && active.fgX > active.orbitX, 'foreground moves further than orbit');
    assert.equal(clamp(10, -1, 1), 1);
    assert.equal(lerp(0, 10, 0.2), 2);
});
