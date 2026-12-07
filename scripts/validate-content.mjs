// Run: npm run validate  — checks news/events/links data before you commit.
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = async (p) => import(pathToFileURL(path.join(root, p)).href);
const errors = [];
const err = (m) => errors.push(m);
const { ICON_KEYS } = await load('src/utils/iconKeys.js');
const { newsData } = await load('src/data/newsData.js');
const { eventsData } = await load('src/data/eventsData.js');
const slugRe = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const imgOk = (p) => !p || fs.existsSync(path.join(root, 'public', p));
for (const [name, list] of [['news', newsData], ['events', eventsData]]) {
  const seen = new Set();
  for (const it of list) {
    const id = `${name}:${it.slug}`;
    if (!slugRe.test(it.slug || '')) err(`${id} bad slug`);
    if (seen.has(it.slug)) err(`${id} duplicate slug`);
    seen.add(it.slug);
    if (!it.title) err(`${id} missing title`);
    if (it.isoDate != null && !/^\d{4}-\d{2}-\d{2}$/.test(it.isoDate)) err(`${id} isoDate must be YYYY-MM-DD or null`);
    if (it.icon && !ICON_KEYS.includes(it.icon)) err(`${id} unknown icon "${it.icon}"`);
    if (typeof it.reviewed !== 'boolean') err(`${id} reviewed must be true/false`);
    if (!imgOk(it.cover)) err(`${id} cover image not found: ${it.cover}`);
    for (const g of it.gallery || []) if (!imgOk(g)) err(`${id} gallery image not found: ${g}`);
    for (const b of it.blocks || []) if (b.type === 'link' && !/^https?:\/\//.test(b.href || b.url || '')) err(`${id} link block needs http(s) URL`);
  }
}
if (errors.length) { console.error('\n✗ Content problems:\n - ' + errors.join('\n - ')); process.exit(1); }
console.log(`✓ Content OK (${newsData.length} news, ${eventsData.length} events)`);
