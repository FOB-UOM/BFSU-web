import test from 'node:test';
import assert from 'node:assert/strict';
import { searchSite } from '../src/utils/siteSearch.js';
import { getEvents, getNews } from '../src/utils/content.js';
import { footerQuickLinks } from '../src/data/linksData.js';

const paths = query => searchSite(query).map(result => result.url);

test('site search finds all navigation pages and published articles by title', () => {
    for (const { name, to } of footerQuickLinks) assert.ok(paths(name).includes(to), name);
    for (const [section, articles] of [['events', getEvents()], ['news', getNews()]]) {
        for (const { title, slug } of articles) {
            assert.ok(paths(title).includes('/' + section + '/' + slug), title);
        }
    }
});

test('direct matches outrank incidental mentions in other pages', () => {
    assert.equal(paths('  soBA  ')[0], '/societies/soba');
    assert.equal(paths('BA')[0], '/academics/ds');
    assert.equal(paths('decision SCIENCES')[0], '/academics/ds');
    assert.equal(paths('data analyst')[0], '/careers?track=BA');
    assert.equal(paths('Lakshan Kosala')[0], '/about#committee');
    assert.equal(paths('වසත් හිරු')[0], '/events/wasath-hiru-mangalyaya-2025');
    assert.equal(paths('SOBHA ’26')[0], '/events/sobha-26');
});

test('student services resolve to unique links and empty searches return nothing', () => {
    assert.equal(paths('mahapola')[0], 'https://uom.lk/welfare');
    const links = paths('academic calendar');
    assert.equal(links[0], 'https://uom.lk/business/undergraduate-studies/academic-calendar');
    assert.equal(links.length, new Set(links).size);
    for (const query of ['  ', '?!', 'xyzzy12345']) assert.deepEqual(paths(query), []);
});
