import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import {
    THEME_STORAGE_KEY,
    DEFAULT_THEME,
    THEMES,
    normalizeTheme,
    readAndMigrateTheme,
} from '../src/utils/theme.js';
import {
    WELCOME_SESSION_KEY,
    WELCOME_TIMING,
    shouldShowWelcome,
    markWelcomeShown,
} from '../src/utils/welcome.js';
import { getCountdownParts, pad2 } from '../src/utils/time.js';
import { siteConfig } from '../src/data/siteConfig.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const makeMemoryStorage = (initial = {}) => {
    const map = new Map(Object.entries(initial));
    return {
        getItem: (k) => (map.has(k) ? map.get(k) : null),
        setItem: (k, v) => map.set(k, String(v)),
        removeItem: (k) => map.delete(k),
    };
};

// ── 1. Theme persistence, migration, and flash-prevention script ─────────────

test('theme defaults to dark and only exposes light and dark', () => {
    assert.equal(DEFAULT_THEME, 'dark');
    assert.deepEqual(THEMES, ['light', 'dark']);
    assert.equal(normalizeTheme(null), 'dark');
    assert.equal(normalizeTheme('system'), 'light');
    assert.equal(normalizeTheme('light'), 'light');
    assert.equal(normalizeTheme('dark'), 'dark');
    assert.equal(normalizeTheme('unexpected'), 'dark');
});

test('readAndMigrateTheme migrates legacy system preference to light in storage', () => {
    const storage = makeMemoryStorage({ [THEME_STORAGE_KEY]: 'system' });
    assert.equal(readAndMigrateTheme(storage), 'light');
    assert.equal(storage.getItem(THEME_STORAGE_KEY), 'light');
});

test('readAndMigrateTheme preserves explicit dark and light preferences', () => {
    const darkStorage = makeMemoryStorage({ [THEME_STORAGE_KEY]: 'dark' });
    assert.equal(readAndMigrateTheme(darkStorage), 'dark');
    assert.equal(darkStorage.getItem(THEME_STORAGE_KEY), 'dark');

    const lightStorage = makeMemoryStorage({ [THEME_STORAGE_KEY]: 'light' });
    assert.equal(readAndMigrateTheme(lightStorage), 'light');
    assert.equal(lightStorage.getItem(THEME_STORAGE_KEY), 'light');
});

test('public/theme-init.js applies correct theme before first paint and migrates system -> light', () => {
    const script = fs.readFileSync(path.join(root, 'public/theme-init.js'), 'utf8');

    const runInit = (initialStored) => {
        const storage = makeMemoryStorage(initialStored ? { [THEME_STORAGE_KEY]: initialStored } : {});
        const classes = new Set();
        const attrs = {};
        let metaContent = '#FAF9F6';
        const sandbox = {
            localStorage: storage,
            document: {
                documentElement: {
                    classList: {
                        add: (c) => classes.add(c),
                        remove: (c) => classes.delete(c),
                    },
                    setAttribute: (k, v) => {
                        attrs[k] = v;
                    },
                },
                querySelector: () => ({
                    setAttribute: (_k, v) => {
                        metaContent = v;
                    },
                }),
            },
        };
        vm.runInNewContext(script, sandbox);
        return {
            isDark: classes.has('dark'),
            dataTheme: attrs['data-theme'],
            metaContent,
            stored: storage.getItem(THEME_STORAGE_KEY),
        };
    };

    // New visitor -> Dark
    assert.deepEqual(runInit(null), {
        isDark: true,
        dataTheme: 'dark',
        metaContent: '#0A0A0A',
        stored: null,
    });

    // Legacy 'system' -> migrated to 'light'
    assert.deepEqual(runInit('system'), {
        isDark: false,
        dataTheme: 'light',
        metaContent: '#FAF9F6',
        stored: 'light',
    });

    assert.equal(runInit('light').dataTheme, 'light');

    // Explicit 'dark' -> stays 'dark'
    assert.deepEqual(runInit('dark'), {
        isDark: true,
        dataTheme: 'dark',
        metaContent: '#0A0A0A',
        stored: 'dark',
    });
});

// ── 2. Welcome animation session gating & choreography timing ────────────────

test('welcome animation shows once per session and skips when reduced motion is enabled', () => {
    const session = makeMemoryStorage();
    assert.equal(shouldShowWelcome({ storage: session, reducedMotion: false }), true);
    assert.equal(shouldShowWelcome({ storage: session, reducedMotion: true }), false);

    markWelcomeShown(session);
    assert.equal(session.getItem(WELCOME_SESSION_KEY), '1');
    assert.equal(shouldShowWelcome({ storage: session, reducedMotion: false }), false);
});

test('welcome animation choreography completes at 1400ms', () => {
    assert.equal(WELCOME_TIMING.exitStartMs, 1000);
    assert.equal(WELCOME_TIMING.unmountMs, 1400);
});

// ── 3. Live anniversary countdown & centralized config ───────────────────────

test('siteConfig centralizes the hypothetical celebration date separately from statutory date', () => {
    const { anniversary } = siteConfig;
    assert.equal(anniversary.establishedDate, '2017-02-08');
    assert.equal(anniversary.statutoryDate, '2027-02-08');
    assert.equal(anniversary.celebrationDateIso, '2027-09-10T10:00:00+05:30');
    assert.equal(anniversary.celebrationTimeZone, 'Asia/Colombo');
    assert.equal(anniversary.celebrationIsHypothetical, true);
    assert.equal(
        anniversary.celebrationNotice,
        'Hypothetical date for demonstration purposes. Official celebration date to be announced.'
    );
});

test('getCountdownParts computes exact days, hours, minutes, seconds in Asia/Colombo', () => {
    const target = siteConfig.anniversary.celebrationDateIso; // 2027-09-10T10:00:00+05:30 (04:30:00Z)

    // Exactly 1 day, 2 hours, 3 minutes, 4 seconds before target
    const before = new Date('2027-09-09T07:56:56+05:30');
    assert.deepEqual(getCountdownParts(target, before), {
        days: 1,
        hours: 2,
        minutes: 3,
        seconds: 4,
        totalMs: (86400 + 2 * 3600 + 3 * 60 + 4) * 1000,
        isComplete: false,
    });

    // Same instant written in UTC yields identical countdown
    const beforeUtc = new Date('2027-09-09T02:26:56Z');
    assert.deepEqual(getCountdownParts(target, beforeUtc), getCountdownParts(target, before));

    // At and after target instant clamps cleanly to zero
    const exact = new Date('2027-09-10T10:00:00+05:30');
    assert.deepEqual(getCountdownParts(target, exact), {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        totalMs: 0,
        isComplete: true,
    });

    const after = new Date('2027-09-11T10:00:00+05:30');
    assert.equal(getCountdownParts(target, after).isComplete, true);
    assert.equal(pad2(4), '04');
    assert.equal(pad2(12), '12');
});
