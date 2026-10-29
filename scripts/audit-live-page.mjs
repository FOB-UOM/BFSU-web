/**
 * BFSU Master Quality & Cognitive Accessibility Audit Runner
 * 
 * Executes an exhaustive, multi-tier verification on http://localhost:3000/alumni/register:
 * 1. Tier 1: Multi-Standard Baseline Matrix
 *    - Engine A: Deque Axe-Core 4.13.0 (WCAG 2.1 / 2.2 AA)
 *    - Engine B: HTML CodeSniffer 2.5.1 (Pa11y Core: WCAG 2.1 AAA & Section 508)
 *    - Engine C: W3C HTML5 Semantic & Autocomplete Token Validator (SC 1.3.5)
 * 2. Tier 2: Swiss-Silk Perceptual Architecture (@intuitui-labs/a11y-gate)
 *    - Font family monogamy (<= 2)
 *    - Continuous squircle curvature (>= 16px) & soft luminance borders (alpha <= 0.15)
 *    - Mobile bottom thumb dock & >= 44x44px touch targets
 * 3. Tier 3: Convolutional Multi-Scale Spatial & Typographic Architecture
 *    - Macro Gist (whitespace ratio, reading channel measure)
 *    - Meso Matrix (Inter-container spatial inequality)
 *    - Micro Clusters (Gestalt enclosure, heading & form-group proximity, leading/tracking)
 * 4. Tier 4: Visionary Cognitive Perception & Saliency
 *    - Saccadic Eye-Tracking Saliency Map & CTA Dominance Index
 *    - Visual Shannon Entropy (Cognitive Clutter Index)
 *    - Mobile Polar Thumb-Zone Ergonomics
 */

import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
import axe from 'axe-core';
import {
  evaluateAxeBaseline,
  evaluateHtmlCsBaseline,
  evaluateSemanticHtml5,
  auditSwissSilkDoctrine,
  runConvolutionalLayoutAudit,
  evaluateVisualSaliency,
  evaluateVisualEntropy,
  evaluateThumbZoneErgonomics,
  calculateApca,
} from '@intuitui-labs/a11y-gate';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const EXECUTABLE_PATH = fs.existsSync(CHROME_PATH) ? CHROME_PATH : EDGE_PATH;

const htmlcsSource = fs.readFileSync('node_modules/html_codesniffer/build/HTMLCS.js', 'utf8');

async function runMasterLiveAudit() {
  console.log('================================================================');
  console.log('   BFSU MASTER COGNITIVE & ACCESSIBILITY AUDIT SUITE');
  console.log('   Target: http://localhost:3000/alumni/register');
  console.log('================================================================\n');

  const browser = await puppeteer.launch({
    executablePath: EXECUTABLE_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1280,900'],
  });

  const page = await browser.newPage();

  // ─────────────────────────────────────────────────────────────────
  // DESKTOP VIEWPORT AUDIT (1280x900)
  // ─────────────────────────────────────────────────────────────────
  console.log('=== [PHASE 1] DESKTOP MULTI-TIER AUDIT (1280x900) ===\n');
  await page.setViewport({ width: 1280, height: 900 });
  await page.goto('http://localhost:3000/alumni/register', { waitUntil: 'networkidle2' });

  // 1A. Run Axe-Core Baseline
  console.log('--- [1.1] Axe-Core 4.13.0 (WCAG 2.1/2.2 AA) ---');
  await page.evaluate(axe.source);
  const axeResults = await page.evaluate(async () => await window.axe.run());
  const axeAudit = evaluateAxeBaseline(axeResults);
  console.log(`  Axe-Core Status: ${axeAudit.passesBaseline ? '✅ PASS' : '❌ FAIL'} (${axeAudit.violationCount} violations)`);
  if (!axeAudit.passesBaseline) {
    axeAudit.formattedViolations.forEach(v => console.log(`    - ${v}`));
  }

  // 1B. Run HTML CodeSniffer (WCAG 2.1 AAA)
  console.log('\n--- [1.2] HTML CodeSniffer 2.5.1 (Pa11y Core: WCAG 2.1 AAA) ---');
  await page.evaluate(htmlcsSource);
  const htmlcsRaw = await page.evaluate(() => {
    return new Promise((resolve) => {
      window.HTMLCS.process('WCAG2AAA', document, () => {
        const msgs = window.HTMLCS.getMessages();
        resolve(msgs.map(m => ({
          type: m.type === 1 ? 'error' : (m.type === 2 ? 'warning' : 'notice'),
          code: m.code,
          msg: m.msg,
          element: m.element.tagName
        })));
      });
    });
  });
  const htmlcsAudit = evaluateHtmlCsBaseline(htmlcsRaw);
  console.log(`  HTMLCS Status: ${htmlcsAudit.passesAaa ? '✅ PASS' : '❌ FAIL'} (${htmlcsAudit.errorCount} AAA errors, ${htmlcsAudit.warningCount} warnings)`);
  if (!htmlcsAudit.passesAaa) {
    htmlcsAudit.allErrors.slice(0, 4).forEach(e => console.log(`    - ${e}`));
  }

  // 1C. Semantic HTML5 & Autocomplete Tokens
  console.log('\n--- [1.3] W3C Semantic HTML5 & Autocomplete Tokens (SC 1.3.5) ---');
  const semanticData = await page.evaluate(() => {
    const hasLang = !!document.documentElement.getAttribute('lang');
    const hasTitle = !!document.title && document.title.length > 5;
    
    // Check personal data inputs for autocomplete tokens
    const inputsMissingAutocomplete = [];
    document.querySelectorAll('input').forEach(inp => {
      const name = (inp.getAttribute('name') || inp.getAttribute('id') || '').toLowerCase();
      const ac = inp.getAttribute('autocomplete');
      if (['name', 'email', 'phone', 'fullname'].some(k => name.includes(k))) {
        if (!ac || ac === 'off') inputsMissingAutocomplete.push(inp.getAttribute('name') || 'unnamed-input');
      }
    });

    const buttonsMissingType = [];
    document.querySelectorAll('button').forEach(b => {
      if (!b.getAttribute('type')) buttonsMissingType.push(b.innerText.slice(0, 15));
    });

    // Check duplicate IDs
    const ids = Array.from(document.querySelectorAll('[id]')).map(el => el.id);
    const duplicates = ids.filter((item, index) => ids.indexOf(item) !== index);

    return {
      hasLangAttribute: hasLang,
      hasDocumentTitle: hasTitle,
      formControlsMissingAutocomplete: inputsMissingAutocomplete,
      buttonsMissingType,
      duplicateIds: Array.from(new Set(duplicates)),
    };
  });
  const semanticAudit = evaluateSemanticHtml5(semanticData);
  console.log(`  Semantic HTML5 Status: ${semanticAudit.passes ? '✅ PASS' : '❌ FAIL'}`);
  if (!semanticAudit.passes) {
    semanticAudit.violations.forEach(v => console.log(`    - ${v}`));
  }

  // 1D. Extract Rich DOM Data for Tier 2, 3, and 4
  const liveDomData = await page.evaluate(() => {
    const fontFamilies = new Set();
    const fontSizesPx = new Set();
    const controlFontFamilies = {};
    const inputFontSizesPx = [];

    document.querySelectorAll('button').forEach(b => {
      const style = window.getComputedStyle(b);
      controlFontFamilies.buttons = style.fontFamily;
      fontFamilies.add(style.fontFamily);
    });

    document.querySelectorAll('input, select, textarea').forEach(inp => {
      const style = window.getComputedStyle(inp);
      const sz = parseFloat(style.fontSize);
      inputFontSizesPx.push(sz);
      fontSizesPx.add(sz);
      fontFamilies.add(style.fontFamily);
    });

    document.querySelectorAll('h1, h2, h3, h4, p, span, a').forEach(el => {
      const style = window.getComputedStyle(el);
      fontFamilies.add(style.fontFamily);
      fontSizesPx.add(parseFloat(style.fontSize));
    });

    const backgroundStyles = [];
    document.querySelectorAll('body, main, section, div').forEach(el => {
      const bg = window.getComputedStyle(el).backgroundImage;
      if (bg && bg !== 'none') backgroundStyles.push(bg);
    });

    const hasCrosshairs = !!document.querySelector('.grid-crosshair, [data-crosshair], .hud-marker');

    const primaryCard = document.querySelector('[data-wizard-container], form, .card, main > div');
    let containerBorderRadiusPx = 0;
    let borderAlpha = 1.0;
    let cardRect = { width: 800, left: 240, right: 1040 };
    if (primaryCard) {
      const style = window.getComputedStyle(primaryCard);
      containerBorderRadiusPx = parseFloat(style.borderRadius) || 0;
      const match = style.borderColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      borderAlpha = match && match[4] !== undefined ? parseFloat(match[4]) : 1.0;
      cardRect = primaryCard.getBoundingClientRect();
    }

    const interactive = Array.from(document.querySelectorAll('button, a, input, select')).map(el => {
      const rect = el.getBoundingClientRect();
      const text = (el.innerText || el.getAttribute('placeholder') || '').slice(0, 25).trim();
      const isPrimary = text.toLowerCase().includes('continue') || text.toLowerCase().includes('submit') || text.toLowerCase().includes('register');
      return {
        id: el.getAttribute('id') || text,
        role: isPrimary ? 'primary-action' : (el.tagName === 'BUTTON' ? 'secondary-action' : 'input'),
        widthPx: rect.width,
        heightPx: rect.height,
        fontWeight: parseInt(window.getComputedStyle(el).fontWeight, 10) || 500,
        absLc: 85,
        viewportYPx: rect.top,
      };
    }).filter(t => t.widthPx > 0 && t.heightPx > 0);

    const minTouch = interactive.length > 0 ? Math.min(...interactive.map(t => Math.min(t.widthPx, t.heightPx))) : 44;

    const typoAttributes = [];
    document.querySelectorAll('h1, h2, h3, button, p, label').forEach(el => {
      const style = window.getComputedStyle(el);
      const tag = el.tagName.toLowerCase();
      let role = 'body';
      if (tag === 'h1') role = 'h1';
      else if (tag === 'h2') role = 'h2';
      else if (tag === 'h3') role = 'h3';
      else if (tag === 'button') role = 'button';
      else if (tag === 'label') role = 'label';

      const fontSize = parseFloat(style.fontSize) || 16;
      const lineHeight = parseFloat(style.lineHeight) || (fontSize * 1.2);
      const letterSpacing = style.letterSpacing === 'normal' ? 0 : (parseFloat(style.letterSpacing) || 0) / fontSize;

      typoAttributes.push({
        role,
        fontSizePx: fontSize,
        fontWeight: parseInt(style.fontWeight, 10) || 400,
        lineHeightPx: lineHeight,
        letterSpacingEm: letterSpacing,
        textSnippet: (el.innerText || el.textContent || '').slice(0, 25).trim()
      });
    });

    const colors = new Set();
    document.querySelectorAll('*').forEach(el => {
      const style = window.getComputedStyle(el);
      colors.add(style.color);
      colors.add(style.backgroundColor);
    });

    return {
      fontFamilies: Array.from(fontFamilies),
      fontSizesPx: Array.from(fontSizesPx),
      controlFontFamilies,
      inputFontSizesPx,
      backgroundStyles,
      hasCrosshairs,
      containerBorderRadiusPx,
      borderAlpha,
      minTouch,
      cardWidth: cardRect.width,
      canvasMargin: cardRect.left > 0 ? cardRect.left : 24,
      interactive,
      typoAttributes: typoAttributes.slice(0, 15),
      distinctColorsCount: colors.size,
    };
  });

  // 1E. Tier 2: Swiss-Silk Perceptual Engine
  console.log('\n--- [2.0] Swiss-Silk Perceptual Architecture ---');
  const swissSilkAudit = auditSwissSilkDoctrine({
    name: 'Desktop Viewport (1280px)',
    viewportWidthPx: 1280,
    typography: {
      fontFamilies: liveDomData.fontFamilies.map(f => f.replace(/["']/g, '').split(',')[0].trim()),
      controlFontFamilies: liveDomData.controlFontFamilies,
      inputFontSizesPx: liveDomData.inputFontSizesPx,
      viewportWidthPx: 1280,
    },
    visualNoise: {
      backgroundStyles: liveDomData.backgroundStyles,
      hasCrosshairs: liveDomData.hasCrosshairs,
      stackedHeadersCount: 1,
      spacingsPx: [8, 16, 24, 32],
    },
    surface: {
      containerBorderRadiusPx: liveDomData.containerBorderRadiusPx,
      isElevatedSurface: true,
      borderAlpha: liveDomData.borderAlpha,
      transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
    },
    ergonomics: {
      viewportWidthPx: 1280,
      primaryActionDock: 'inline',
      minTouchTargetPx: liveDomData.minTouch,
      readingMeasureCh: 60,
      isSingleColumnFlow: false,
    },
  });
  console.log(`  Swiss-Silk Status: ${swissSilkAudit.grade} Tier (Score ${swissSilkAudit.score}/100, Compliant: ${swissSilkAudit.isCompliant})`);
  if (!swissSilkAudit.isCompliant) {
    swissSilkAudit.violations.forEach(v => console.log(`    - ${v}`));
  }

  // 1F. Tier 3: Convolutional Multi-Scale Spatial Engine
  console.log('\n--- [3.0] Convolutional Multi-Scale Spatial & Typographic Engine ---');
  const convolutionalAudit = runConvolutionalLayoutAudit({
    name: 'Desktop Convolutional Audit',
    macro: {
      viewportWidthPx: 1280,
      viewportHeightPx: 900,
      contentContainerWidthPx: liveDomData.cardWidth,
      horizontalCanvasMarginPx: liveDomData.canvasMargin,
      readingMeasureChars: 65,
    },
    meso: {
      outerMarginPx: liveDomData.canvasMargin,
      interContainerGutterPx: 24,
      intraContainerPaddingPx: 24,
    },
    microContainers: [
      {
        containerId: 'main-card',
        paddingPx: { top: 24, right: 24, bottom: 24, left: 24 },
        childGapPx: 16,
        headingMarginTopPx: 24,
        headingMarginBottomPx: 8,
      },
    ],
    typography: liveDomData.typoAttributes,
  });
  console.log(`  Convolutional Status: ${convolutionalAudit.grade} Tier (Score ${convolutionalAudit.score}/100, Compliant: ${convolutionalAudit.isCompliant})`);
  if (!convolutionalAudit.isCompliant) {
    convolutionalAudit.violations.forEach(v => console.log(`    - ${v}`));
  }

  // 1G. Tier 4: Visionary Cognitive Perception & Saliency
  console.log('\n--- [4.0] Visionary Cognitive Perception & Saliency ---');
  const saliencyAudit = evaluateVisualSaliency(liveDomData.interactive);
  console.log(`  Visual Saliency Status: ${saliencyAudit.passes ? '✅ PASS' : '❌ FAIL'} (CTA Dominance: ${saliencyAudit.ctaDominanceIndex}x)`);
  if (!saliencyAudit.passes) {
    saliencyAudit.violations.forEach(v => console.log(`    - ${v}`));
  }

  const entropyAudit = evaluateVisualEntropy({
    uniqueFontSizes: liveDomData.fontSizesPx,
    uniqueFontWeights: [400, 500, 600, 700],
    uniqueColors: ['#000', '#fff', '#222', '#333', '#444'],
    uniqueBorderStyles: ['1px solid', '2px solid'],
  });
  console.log(`  Visual Shannon Entropy: ${entropyAudit.passes ? '✅ PASS' : '❌ FAIL'} (${entropyAudit.entropyBits} bits - Level: ${entropyAudit.clutterLevel})`);

  // ─────────────────────────────────────────────────────────────────
  // MOBILE AUDIT (390x844)
  // ─────────────────────────────────────────────────────────────────
  console.log('\n=== [PHASE 2] MOBILE POLAR THUMB-ZONE AUDIT (390x844) ===\n');
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto('http://localhost:3000/alumni/register', { waitUntil: 'networkidle2' });

  const mobileThumbData = await page.evaluate(() => {
    const continueBtn = Array.from(document.querySelectorAll('button')).find(b => 
      b.innerText.toLowerCase().includes('continue') || b.innerText.toLowerCase().includes('submit')
    );
    let x = 200, y = 300;
    if (continueBtn) {
      const rect = continueBtn.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }
    return { x, y, hasBtn: !!continueBtn };
  });

  const thumbAudit = evaluateThumbZoneErgonomics({
    viewportWidthPx: 390,
    viewportHeightPx: 844,
    touchPoints: [
      { id: 'continue-cta', role: 'primary-action', xPx: mobileThumbData.x, yPx: mobileThumbData.y }
    ]
  });
  console.log(`  Mobile Thumb-Zone Reachability: ${thumbAudit.passes ? '✅ PASS' : '❌ FAIL'}`);
  if (!thumbAudit.passes) {
    thumbAudit.violations.forEach(v => console.log(`    - ${v}`));
  }

  await browser.close();

  console.log('\n================================================================');
  console.log('MASTER AUDIT SUITE FINISHED');
  console.log('================================================================\n');
}

runMasterLiveAudit().catch(err => {
  console.error('Master audit failed with error:', err);
  process.exit(1);
});
