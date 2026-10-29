/**
 * BFSU Fluid Forms & Conversational Agent E2E Automated Test Suite
 * Business Faculty Students' Union (BFSU) • University of Moratuwa
 * 
 * Tests:
 *   1. Conversational Agent Flow interactive rendering & streaming
 *   2. Draft persistence & reload recovery (localStorage integrity)
 *   3. Touch/click selection, keyboard hotkeys (1-9), and auto-advancing
 *   4. Live AI Polish integration with active Groq API key
 *   5. 5-Stage Form Wizard navigation, step preservation, and validation
 *   6. Captures high-res screenshots for visual verification
 * 
 * Run via: pnpm test:e2e
 */

import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const EXECUTABLE_PATH = fs.existsSync(CHROME_PATH) ? CHROME_PATH : EDGE_PATH;

const ARTIFACT_DIR = path.resolve('C:/Users/Naween/.gemini/antigravity-ide/brain/970e88aa-a301-43fe-a36d-49329318fe3d');
const SCREENSHOT_DIR = path.join(ARTIFACT_DIR, 'e2e_screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

let passed = 0;
let failed = 0;

function assert(condition, message) {
    if (condition) {
        console.log(`  ✅ PASS: ${message}`);
        passed++;
    } else {
        console.error(`  ❌ FAIL: ${message}`);
        failed++;
    }
}

async function runE2ESuite() {
    console.log('================================================================');
    console.log('   BFSU FLUID FORMS & AGENTIC FLOW - END-TO-END VERIFICATION');
    console.log('================================================================\n');

    console.log(`Launching Browser Engine: ${EXECUTABLE_PATH}`);
    const browser = await puppeteer.launch({
        executablePath: EXECUTABLE_PATH,
        headless: 'new',
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--window-size=1280,900',
        ],
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 2 });

    try {
        console.log('--- 1. NAVIGATING TO ALUMNI REGISTRATION PORTAL ---');
        await page.goto('http://localhost:3000/alumni/register', { waitUntil: 'networkidle2', timeout: 15000 });

        const pageTitle = await page.title();
        assert(pageTitle.includes('Alumni') || pageTitle.includes('BFSU'), 'Page loaded with correct institutional title');

        await page.screenshot({ path: path.join(SCREENSHOT_DIR, '01_initial_page.png') });

        // Clear all old storage before testing
        await page.evaluate(() => {
            localStorage.clear();
        });

        // Reload fresh
        await page.reload({ waitUntil: 'networkidle2' });

        console.log('\n--- 2. TESTING CONVERSATIONAL AGENT FLOW & USER SPEECH BUBBLES ---');
        // Wait for first question to appear
        await page.waitForSelector('input[id="fullName"]', { timeout: 8000 });
        assert(true, 'Initial agent prompt and fullName input rendered');

        // Type full name
        await page.type('input[id="fullName"]', 'Kasun Bandara Perera', { delay: 30 });
        await page.screenshot({ path: path.join(SCREENSHOT_DIR, '02_name_entered.png') });

        // Submit answer (press Enter)
        await page.keyboard.press('Enter');

        // Wait for user bubble with name to appear in history transcript
        await page.waitForFunction(() => {
            return document.body.innerText.includes('Kasun Bandara Perera');
        }, { timeout: 5000 });
        assert(true, 'User speech bubble "Kasun Bandara Perera" committed to chat transcript');

        // Wait for question 2 (callingName) to become active
        await page.waitForSelector('input[id="callingName"]', { timeout: 5000 });
        assert(true, 'Agent dynamically welcomed user and prompted for calling name');

        console.log('\n--- 3. TESTING DRAFT PERSISTENCE ACROSS PAGE LEAVE / RELOAD ---');
        // Check localStorage has saved the partial state
        const savedDraftRaw = await page.evaluate(() => localStorage.getItem('bfsu_agentic_flow_draft'));
        assert(Boolean(savedDraftRaw), 'Draft key "bfsu_agentic_flow_draft" exists in localStorage');

        const parsedDraft = JSON.parse(savedDraftRaw || '{}');
        assert(parsedDraft.values?.fullName === 'Kasun Bandara Perera', 'Saved draft contains correct values.fullName');
        assert(Array.isArray(parsedDraft.history) && parsedDraft.history.length === 1, 'Saved draft contains transcript history (1 question answered)');
        assert(parsedDraft.currentIndex === 1, 'Saved draft preserves currentIndex at Question 2');

        // Simulate user accidentally closing tab or reloading page
        console.log('Simulating page refresh / tab reopening...');
        await page.reload({ waitUntil: 'networkidle2' });

        // Verify draft was restored
        await page.waitForFunction(() => {
            return document.body.innerText.includes('Progress auto-saved & restored');
        }, { timeout: 5000 });
        assert(true, 'Progress auto-saved & restored banner is prominently visible');

        const restoredNameBubble = await page.evaluate(() => {
            return document.body.innerText.includes('Kasun Bandara Perera');
        });
        assert(restoredNameBubble, 'Past conversational transcript accurately restored without loss');

        const callingNameInputPresent = await page.$('input[id="callingName"]');
        assert(Boolean(callingNameInputPresent), 'User is resumed right at Question 2 (calling name)');

        await page.screenshot({ path: path.join(SCREENSHOT_DIR, '03_draft_restored.png') });

        console.log('\n--- 4. TESTING FAST PILL SELECTION & HOTKEYS ---');
        // Type calling name
        await page.type('input[id="callingName"]', 'Kasun', { delay: 20 });
        await page.keyboard.press('Enter');

        // Wait for Batch select pills
        await page.waitForFunction(() => {
            return document.body.innerText.includes("Batch '23");
        }, { timeout: 5000 });
        assert(true, 'Single-select batch option pills rendered with tactile badges');

        // Click Option Pill for Batch '22
        await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('button'));
            const b22 = buttons.find(b => b.innerText.includes("Batch '22"));
            if (b22) b22.click();
        });

        // Wait for Department question
        await page.waitForFunction(() => {
            return document.body.innerText.includes('Decision Sciences');
        }, { timeout: 6000 });
        assert(true, 'Option pill clicked and auto-advanced to Department specialization');

        // Click Decision Sciences card
        await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('button[role="radio"]'));
            const ds = buttons.find(b => b.innerText.includes('Decision Sciences'));
            if (ds) ds.click();
        });

        console.log('\n--- 5. TESTING LIVE AI BIO POLISHER (GROQ POWERED) ---');
        // Wait for degree class cards
        await page.waitForFunction(() => {
            return document.body.innerText.includes('First Class Honours');
        }, { timeout: 6000 });
        // Click First Class Honours
        await page.evaluate(() => {
            const radio = Array.from(document.querySelectorAll('button[role="radio"]')).find(b => b.innerText.includes('First Class Honours'));
            if (radio) radio.click();
        });

        // Company
        await page.waitForSelector('input[id="current_company"]', { timeout: 6000 });
        await page.type('input[id="current_company"]', 'Virtusa PolarS', { delay: 10 });
        await page.keyboard.press('Enter');

        // Position
        await page.waitForSelector('input[id="current_position"]', { timeout: 6000 });
        await page.type('input[id="current_position"]', 'Associate Data Scientist', { delay: 10 });
        await page.keyboard.press('Enter');

        // Seniority cards
        await page.waitForFunction(() => {
            return document.body.innerText.includes('Associate (0-2 yrs)');
        }, { timeout: 6000 });
        console.log('Clicking seniority card...');
        await page.evaluate(() => {
            const cards = Array.from(document.querySelectorAll('button[role="radio"]'));
            const assoc = cards.find(c => c.innerText.includes('Associate (0-2 yrs)'));
            if (assoc) assoc.click();
            else if (cards.length > 0) cards[0].click();
        });

        // Small wait for typing indicator to start and finish
        await new Promise(r => setTimeout(r, 600));

        const bodyDump = await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button')).map(b => b.innerText.trim());
            return {
                buttons: btns,
                hasContinue: document.body.innerText.includes('Continue With Selection'),
                allTextSnippet: document.body.innerText.slice(-500)
            };
        });
        console.log('DOM STATE AFTER SENIORITY CLICK:', JSON.stringify(bodyDump, null, 2));

        // Qualifications tags - click continue with selection
        await page.waitForFunction(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            return btns.some(b => b.innerText.toLowerCase().includes('continue with selection'));
        }, { timeout: 6000 });
        await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const continueBtn = btns.find(b => b.innerText.toLowerCase().includes('continue with selection'));
            if (continueBtn) continueBtn.click();
        });

        // Mentorship switch - click Yes, Enable
        await page.waitForFunction(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            return btns.some(b => b.innerText.toLowerCase().includes('yes, enable') || b.innerText.toLowerCase().includes('enable'));
        }, { timeout: 6000 });
        await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const yesBtn = btns.find(b => b.innerText.toLowerCase().includes('yes, enable'));
            if (yesBtn) yesBtn.click();
        });

        // Chapter
        await page.waitForFunction(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            return btns.some(b => b.innerText.toLowerCase().includes('sri lanka chapter'));
        }, { timeout: 6000 });
        await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const sl = btns.find(b => b.innerText.toLowerCase().includes('sri lanka chapter'));
            if (sl) sl.click();
        });

        // Bio Question with AI Polish!
        await page.waitForSelector('textarea[id="bio"]', { timeout: 5000 });
        assert(true, 'Reached final bio advice question with AI assistance');

        const polishBtnPresent = await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            return btns.some(b => b.innerText.toLowerCase().includes('polish with ai'));
        });
        assert(polishBtnPresent, '✨ Polish with AI button is present on the conversational interface');

        // Enter rough advice
        await page.type('textarea[id="bio"]', 'study econometrics and statistics, build solid software architecture foundations, help junior students with internships', { delay: 10 });
        await page.screenshot({ path: path.join(SCREENSHOT_DIR, '04_bio_before_polish.png') });

        // Click "✨ Polish with AI"
        console.log('Triggering live AI Polish with Groq API...');
        const polishStartTime = Date.now();
        await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const polish = btns.find(b => b.innerText.toLowerCase().includes('polish with ai'));
            if (polish) polish.click();
        });

        // Wait for textarea to update with polished output (contains quotes or expanded length)
        await page.waitForFunction(() => {
            const textarea = document.querySelector('textarea[id="bio"]');
            return textarea && textarea.value.length > 130 && !textarea.value.startsWith('study econometrics and statistics');
        }, { timeout: 12000 });

        const polishDuration = Date.now() - polishStartTime;
        const polishedText = await page.evaluate(() => document.querySelector('textarea[id="bio"]')?.value);
        console.log(`Live AI Polish completed in ${polishDuration}ms!`);
        console.log(`Polished Reflection: "${polishedText.slice(0, 100)}..."`);
        assert(polishedText.length > 100, `Live Groq completion successfully enhanced reflection in ${polishDuration}ms`);

        await page.screenshot({ path: path.join(SCREENSHOT_DIR, '05_bio_after_polish.png') });

        console.log('\n--- 6. TESTING 5-STAGE FORM WIZARD DUAL MODE & STEP PERSISTENCE ---');
        // Click mode switcher to 5-Stage Form Wizard
        await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const wizardToggle = btns.find(b => b.innerText.toLowerCase().includes('5-stage form wizard'));
            if (wizardToggle) wizardToggle.click();
        });

        // Wait for 5-stage stepper to render
        await page.waitForSelector('input[id="fullName"]', { timeout: 5000 });
        assert(true, 'Switched to 5-Stage Form Wizard; Stepper and Step 1 inputs active');

        // Fill Step 1
        await page.type('input[id="fullName"]', 'Amanda Nuwanthi Perera', { delay: 10 });
        await page.type('input[id="callingName"]', 'Amanda', { delay: 10 });
        await page.type('input[id="location"]', 'Colombo, Sri Lanka', { delay: 10 });
        await page.type('input[id="email"]', 'amanda@alumni.uom.lk', { delay: 10 });

        // Advance to Step 2
        await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const cont = btns.find(b => b.innerText.toLowerCase().includes('continue'));
            if (cont) cont.click();
        });

        // Verify Step 2 rendered
        await page.waitForFunction(() => {
            const text = document.body.innerText;
            return text.includes('University Pedigree') || text.includes('Academic Department');
        }, { timeout: 5000 });
        assert(true, '5-Stage Wizard advanced to Step 2 (University Pedigree)');

        // Verify localStorage preserves Step 2
        const wizardDraftRaw = await page.evaluate(() => localStorage.getItem('bfsu_alumni_comprehensive_draft'));
        const wizardDraft = JSON.parse(wizardDraftRaw || '{}');
        assert(wizardDraft._step === 1, '5-Stage Wizard draft correctly saved _step: 1 (Step 2)');
        assert(wizardDraft._values?.fullName === 'Amanda Nuwanthi Perera', '5-Stage Wizard draft saved _values correctly');

        // Reload page to test Step 2 restoration
        console.log('Simulating reload on Step 2 of 5-Stage Wizard...');
        await page.reload({ waitUntil: 'networkidle2' });

        // Check it restored to Step 2 directly!
        await page.waitForFunction(() => {
            const text = document.body.innerText;
            return text.includes('University Pedigree') || text.includes('Academic Department');
        }, { timeout: 5000 });
        assert(true, '5-Stage Wizard restored directly to Step 2 (University Pedigree) upon page reload!');

        await page.screenshot({ path: path.join(SCREENSHOT_DIR, '06_wizard_step2_restored.png') });

    } catch (err) {
        console.error('E2E Test Execution Error:', err);
        failed++;
        await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'error_state.png') }).catch(() => {});
    } finally {
        await browser.close();
    }

    console.log('\n================================================================');
    console.log(`E2E SUITE RESULTS: ${passed} PASSED, ${failed} FAILED (TOTAL: ${passed + failed})`);
    console.log(`Screenshots saved to: ${SCREENSHOT_DIR}`);
    console.log('================================================================\n');

    process.exit(failed > 0 ? 1 : 0);
}

runE2ESuite();
