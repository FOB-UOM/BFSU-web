import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import axe from 'axe-core';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const EXECUTABLE_PATH = fs.existsSync(CHROME_PATH) ? CHROME_PATH : EDGE_PATH;

async function testAxe() {
  console.log('Running Axe-Core 4.13.0 baseline audit on http://localhost:3000/alumni/register...');
  const browser = await puppeteer.launch({ executablePath: EXECUTABLE_PATH, headless: 'new' });
  const page = await browser.newPage();
  await page.goto('http://localhost:3000/alumni/register', { waitUntil: 'networkidle2' });

  await page.evaluate(axe.source);
  const results = await page.evaluate(async () => {
    return await window.axe.run();
  });

  console.log('Axe Core Run Results:');
  console.log(`  Violations Count: ${results.violations.length}`);
  console.log(`  Passes Count: ${results.passes.length}`);
  results.violations.forEach(v => {
    console.log(`  - [${v.impact}] ${v.id}: ${v.description} (${v.nodes.length} nodes)`);
  });

  await browser.close();
}

testAxe().catch(console.error);
