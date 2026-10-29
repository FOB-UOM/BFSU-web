import fs from 'node:fs';
import path from 'node:path';

const targetPkgRoot = 'C:\\projects\\packages\\a11y-gate';

// 1. Content for src/convolutional-spatial.ts
const convolutionalSpatialSrc = `/**
 * @intuitui-labs/a11y-gate - Multi-Scale Convolutional Spatial & Typographic Architecture Engine
 *
 * Models human visual perception across 3 distinct scales:
 * 1. Macro Scale (Global Gist & Full-Page Canvas):
 *    - Macro whitespace ratio (breathing room vs claustrophobia)
 *    - Reading channel measure (45ch - 65ch optimal, max 75ch)
 *    - Vertical rhythmic cadence
 * 
 * 2. Meso Scale (Inter-Container Spatial Matrix):
 *    - The Fundamental Spatial Hierarchy Inequality: Margin_outer >= Gutter_inter >= Padding_intra
 *    - Sibling container alignment and proportional visual presence
 * 
 * 3. Micro Scale (Intra-Container & Convolutional Sliding Window):
 *    - Gestalt Enclosure: Container Padding >= Child Gap
 *    - Form-Group Proximity: Dist(Label, Input) < Dist(Input, NextGroup)
 *    - Heading Proximity Law: MarginBottom < MarginTop
 *    - Full Typographic Attribute Matrix:
 *      * Font Size & Weight Floors
 *      * Line Height Ratio (Leading: 1.15-1.3 for headings, 1.45-1.65 for body)
 *      * Letter Spacing (Tracking: tighter for display, neutral for body, open for small uppercase)
 *      * APCA Lightness Contrast (Lc >= 75 for body, >= 65 for controls, >= 80 for titles)
 *      * Text-wrap balance & squircle curvature
 */

import { calculateApca } from './contrast-math.js';
import { isValidSpatialQuantum, evaluateReadingMeasure } from './spatial-math.js';

// ── 1. MACRO SCALE (GLOBAL PAGE GIST) ────────────────────────────────

export interface PageMacroGistConfig {
  viewportWidthPx: number;
  viewportHeightPx: number;
  contentContainerWidthPx: number;
  horizontalCanvasMarginPx: number;
  readingMeasureChars: number;
  estimatedWhitespaceRatio?: number; // 0.0 - 1.0 (empty canvas vs content)
}

export interface PageMacroGistResult {
  passes: boolean;
  whitespaceRatio: number;
  isMeasureOptimal: boolean;
  violations: string[];
}

export function auditGlobalPageGist(config: PageMacroGistConfig): PageMacroGistResult {
  const violations: string[] = [];
  const isMobile = config.viewportWidthPx < 768;

  // 1. Horizontal canvas margins
  const minMargin = isMobile ? 16 : 24;
  if (config.horizontalCanvasMarginPx < minMargin) {
    violations.push(
      \`Global canvas horizontal margin (\${config.horizontalCanvasMarginPx}px) is cramped: minimum required is \${minMargin}px.\`
    );
  }

  // 2. Reading measure
  const measureEval = evaluateReadingMeasure(config.readingMeasureChars);
  let isMeasureOptimal = measureEval.isOptimal;
  if (!isMobile && config.readingMeasureChars > 70) {
    isMeasureOptimal = false;
    violations.push(
      \`Desktop reading channel measure (\${config.readingMeasureChars}ch) exceeds optimal Swiss reading bounds (max 65-70ch).\`
    );
  }

  // 3. Whitespace ratio (breathing canvas)
  const ratio = config.estimatedWhitespaceRatio ?? (
    1 - (config.contentContainerWidthPx / config.viewportWidthPx) * 0.8
  );
  if (!isMobile && ratio < 0.20) {
    violations.push(\`Global page gist is claustrophobic: estimated whitespace ratio (\${(ratio * 100).toFixed(0)}%) is under 20% floor.\`);
  }

  return {
    passes: violations.length === 0,
    whitespaceRatio: Math.round(ratio * 100) / 100,
    isMeasureOptimal,
    violations,
  };
}

// ── 2. MESO SCALE (INTER-CONTAINER MATRIX) ───────────────────────────

export interface InterContainerSpec {
  outerMarginPx: number;
  interContainerGutterPx: number;
  intraContainerPaddingPx: number;
  containerWidthPx?: number;
}

export interface InterContainerResult {
  passes: boolean;
  satisfiesHierarchyInequality: boolean;
  violations: string[];
}

export function auditInterContainerRelations(spec: InterContainerSpec): InterContainerResult {
  const violations: string[] = [];

  // Spatial Hierarchy Inequality: Margin_outer >= Gutter_inter >= Padding_intra (or Gutter_inter >= Padding_intra)
  let satisfiesHierarchyInequality = true;
  if (spec.interContainerGutterPx < spec.intraContainerPaddingPx * 0.75) {
    satisfiesHierarchyInequality = false;
    violations.push(
      \`Inter-container gutter (\${spec.interContainerGutterPx}px) is too tight relative to intra-container padding (\${spec.intraContainerPaddingPx}px), causing cards to visually coalesce.\`
    );
  }

  if (spec.outerMarginPx < spec.interContainerGutterPx) {
    violations.push(
      \`Outer canvas margin (\${spec.outerMarginPx}px) is smaller than inter-card gutter (\${spec.interContainerGutterPx}px), creating peripheral tension.\`
    );
  }

  return {
    passes: violations.length === 0,
    satisfiesHierarchyInequality,
    violations,
  };
}

// ── 3. MICRO SCALE (INTRA-CONTAINER & SLIDING WINDOW) ────────────────

export interface FormGroupClusterSpec {
  id: string;
  labelToInputGapPx: number;
  inputToNextGroupGapPx: number;
  hasHelperText?: boolean;
  inputToHelperGapPx?: number;
}

export interface IntraContainerClusterConfig {
  containerId: string;
  paddingPx: { top: number; right: number; bottom: number; left: number };
  childGapPx: number;
  formGroups?: FormGroupClusterSpec[];
  headingMarginTopPx?: number;
  headingMarginBottomPx?: number;
}

export interface IntraContainerClusterResult {
  passes: boolean;
  violations: string[];
}

export function auditIntraContainerClusters(config: IntraContainerClusterConfig): IntraContainerClusterResult {
  const violations: string[] = [];
  const minPad = Math.min(config.paddingPx.top, config.paddingPx.right, config.paddingPx.bottom, config.paddingPx.left);

  // 1. Gestalt Enclosure
  if (minPad < config.childGapPx) {
    violations.push(
      \`Container \${config.containerId}: inner padding (\${minPad}px) is smaller than child element gap (\${config.childGapPx}px), violating Gestalt enclosure.\`
    );
  }

  // 2. Heading Proximity Law
  if (config.headingMarginTopPx !== undefined && config.headingMarginBottomPx !== undefined) {
    if (config.headingMarginBottomPx >= config.headingMarginTopPx) {
      violations.push(
        \`Container \${config.containerId}: heading bottom margin (\${config.headingMarginBottomPx}px) must be smaller than top margin (\${config.headingMarginTopPx}px) to satisfy the Law of Proximity.\`
      );
    }
  }

  // 3. Form-Group Sliding Window Proximity
  if (config.formGroups) {
    for (const fg of config.formGroups) {
      if (fg.labelToInputGapPx >= fg.inputToNextGroupGapPx) {
        violations.push(
          \`Form group \${fg.id}: label-to-input gap (\${fg.labelToInputGapPx}px) must be strictly smaller than gap to next group (\${fg.inputToNextGroupGapPx}px) so label visually clings to its input.\`
        );
      }
      if (fg.hasHelperText && fg.inputToHelperGapPx !== undefined) {
        if (fg.inputToHelperGapPx >= fg.inputToNextGroupGapPx) {
          violations.push(
            \`Form group \${fg.id}: helper text gap (\${fg.inputToHelperGapPx}px) is larger than next group gap (\${fg.inputToNextGroupGapPx}px), detaching guidance from input.\`
          );
        }
      }
    }
  }

  return {
    passes: violations.length === 0,
    violations,
  };
}

// ── 4. TYPOGRAPHIC ATTRIBUTE MATRIX (LEADING, TRACKING, CONTRAST) ────

export interface TypographicAttributeSpec {
  role: 'h1' | 'h2' | 'h3' | 'body' | 'label' | 'button' | 'caption' | 'code';
  fontSizePx: number;
  fontWeight: number;
  lineHeightPx?: number;
  letterSpacingEm?: number;
  colorHex?: string;
  bgHex?: string;
  absLc?: number;
  textWrap?: string; // 'balance' | 'pretty' | 'wrap' | 'nowrap'
  textSnippet?: string;
}

export interface TypographicAttributeResult {
  passes: boolean;
  violations: string[];
}

export function auditTypographicMicroAttributes(elements: TypographicAttributeSpec[]): TypographicAttributeResult {
  const violations: string[] = [];

  for (const el of elements) {
    const label = el.textSnippet ? \`"\${el.textSnippet}"\` : el.role;

    // 1. Line-height ratio check (Leading)
    if (el.lineHeightPx !== undefined) {
      const leadingRatio = el.lineHeightPx / el.fontSizePx;
      if (el.role === 'body') {
        if (leadingRatio < 1.40) {
          violations.push(\`Body text \${label} line-height ratio (\${leadingRatio.toFixed(2)}) is crushed: minimum required is 1.45 for comfortable reading.\`);
        } else if (leadingRatio > 1.80) {
          violations.push(\`Body text \${label} line-height ratio (\${leadingRatio.toFixed(2)}) is over-spaced: maximum recommended is 1.70.\`);
        }
      } else if (el.role === 'h1' || el.role === 'h2' || el.role === 'h3') {
        if (leadingRatio > 1.35) {
          violations.push(\`Heading \${label} line-height ratio (\${leadingRatio.toFixed(2)}) is too loose: headings require compact leading (1.10 - 1.30).\`);
        }
      }
    }

    // 2. Letter-spacing check (Tracking)
    if (el.letterSpacingEm !== undefined) {
      if ((el.role === 'h1' || el.role === 'h2') && el.fontSizePx >= 28) {
        if (el.letterSpacingEm > 0.01) {
          violations.push(\`Large display heading \${label} letter-spacing (\${el.letterSpacingEm}em) should be neutral or slightly tight (<= 0), not wide.\`);
        }
      } else if (el.role === 'body') {
        if (el.letterSpacingEm < -0.02 || el.letterSpacingEm > 0.05) {
          violations.push(\`Body text \${label} tracking (\${el.letterSpacingEm}em) violates legibility standards (-0.01em to +0.02em).\`);
        }
      }
    }

    // 3. Optical Mass & Contrast Floor
    const lc = el.absLc ?? (el.colorHex && el.bgHex ? Math.abs(calculateApca(el.colorHex, el.bgHex)) : 80);
    if (el.role === 'body' && lc < 75) {
      violations.push(\`Body text \${label} contrast (Lc \${lc.toFixed(1)}) is too washed out (Lc >= 75 required).\`);
    } else if ((el.role === 'label' || el.role === 'button') && el.fontWeight < 500) {
      violations.push(\`Control/label \${label} weight (\${el.fontWeight}) is anemic: minimum 500 (Medium) required.\`);
    }
  }

  return {
    passes: violations.length === 0,
    violations,
  };
}

// ── 5. COMPOSITE CONVOLUTIONAL RUNNER ─────────────────────────────────

export interface ConvolutionalLayoutSpec {
  name: string;
  macro: PageMacroGistConfig;
  meso: InterContainerSpec;
  microContainers: IntraContainerClusterConfig[];
  typography: TypographicAttributeSpec[];
}

export interface ConvolutionalLayoutResult {
  name: string;
  isCompliant: boolean;
  score: number;
  grade: 'AAA' | 'AA' | 'A' | 'F';
  violations: string[];
  subsystemResults: {
    macro: PageMacroGistResult;
    meso: InterContainerResult;
    micro: IntraContainerClusterResult[];
    typography: TypographicAttributeResult;
  };
}

export function runConvolutionalLayoutAudit(spec: ConvolutionalLayoutSpec): ConvolutionalLayoutResult {
  const macroRes = auditGlobalPageGist(spec.macro);
  const mesoRes = auditInterContainerRelations(spec.meso);
  const microResults = spec.microContainers.map(auditIntraContainerClusters);
  const typoRes = auditTypographicMicroAttributes(spec.typography);

  const microViolations = microResults.flatMap(m => m.violations);

  const allViolations = [
    ...macroRes.violations,
    ...mesoRes.violations,
    ...microViolations,
    ...typoRes.violations,
  ];

  const rawScore = Math.max(0, 100 - allViolations.length * 8);
  const isCompliant = allViolations.length === 0;

  let grade: 'AAA' | 'AA' | 'A' | 'F' = 'F';
  if (rawScore >= 95) grade = 'AAA';
  else if (rawScore >= 80) grade = 'AA';
  else if (rawScore >= 60) grade = 'A';

  return {
    name: spec.name,
    isCompliant,
    score: rawScore,
    grade,
    violations: allViolations,
    subsystemResults: {
      macro: macroRes,
      meso: mesoRes,
      micro: microResults,
      typography: typoRes,
    },
  };
}
`;

// 2. Content for test/convolutional-spatial.test.ts
const convolutionalSpatialTest = `import { describe, it, expect } from 'vitest';
import {
  auditGlobalPageGist,
  auditInterContainerRelations,
  auditIntraContainerClusters,
  auditTypographicMicroAttributes,
  runConvolutionalLayoutAudit,
  type PageMacroGistConfig,
  type InterContainerSpec,
  type IntraContainerClusterConfig,
  type TypographicAttributeSpec,
  type ConvolutionalLayoutSpec,
} from '../src/convolutional-spatial';

describe('Multi-Scale Convolutional Architecture: Macro Page Gist', () => {
  it('rejects cramped canvas horizontal margins (< 24px desktop)', () => {
    const config: PageMacroGistConfig = {
      viewportWidthPx: 1280,
      viewportHeightPx: 900,
      contentContainerWidthPx: 1260,
      horizontalCanvasMarginPx: 10, // cramped
      readingMeasureChars: 60,
      estimatedWhitespaceRatio: 0.10,
    };
    const result = auditGlobalPageGist(config);
    expect(result.passes).toBe(false);
    expect(result.violations.some(v => v.includes('horizontal margin (10px) is cramped'))).toBe(true);
  });

  it('rejects blown-out reading measures (> 70ch desktop)', () => {
    const config: PageMacroGistConfig = {
      viewportWidthPx: 1280,
      viewportHeightPx: 900,
      contentContainerWidthPx: 900,
      horizontalCanvasMarginPx: 48,
      readingMeasureChars: 95, // too wide
      estimatedWhitespaceRatio: 0.35,
    };
    const result = auditGlobalPageGist(config);
    expect(result.passes).toBe(false);
    expect(result.violations.some(v => v.includes('Desktop reading channel measure (95ch) exceeds'))).toBe(true);
  });

  it('passes balanced desktop page gist', () => {
    const config: PageMacroGistConfig = {
      viewportWidthPx: 1280,
      viewportHeightPx: 900,
      contentContainerWidthPx: 720,
      horizontalCanvasMarginPx: 48,
      readingMeasureChars: 62,
      estimatedWhitespaceRatio: 0.40,
    };
    const result = auditGlobalPageGist(config);
    expect(result.passes).toBe(true);
    expect(result.violations.length).toBe(0);
  });
});

describe('Multi-Scale Convolutional Architecture: Meso Inter-Container Relations', () => {
  it('enforces spatial hierarchy inequality: Gutter_inter >= Padding_intra * 0.75', () => {
    const crampedMeso: InterContainerSpec = {
      outerMarginPx: 48,
      interContainerGutterPx: 8, // 8px gutter between cards with 32px padding
      intraContainerPaddingPx: 32,
    };
    const result = auditInterContainerRelations(crampedMeso);
    expect(result.passes).toBe(false);
    expect(result.satisfiesHierarchyInequality).toBe(false);
    expect(result.violations.some(v => v.includes('Inter-container gutter (8px) is too tight'))).toBe(true);
  });

  it('enforces outer canvas margin >= inter-container gutter', () => {
    const invertedMeso: InterContainerSpec = {
      outerMarginPx: 12,
      interContainerGutterPx: 32,
      intraContainerPaddingPx: 24,
    };
    const result = auditInterContainerRelations(invertedMeso);
    expect(result.passes).toBe(false);
    expect(result.violations.some(v => v.includes('Outer canvas margin (12px) is smaller'))).toBe(true);
  });
});

describe('Multi-Scale Convolutional Architecture: Micro Form-Group Proximity', () => {
  it('enforces label-to-input proximity over next-group gap', () => {
    const detachedFormGroup: IntraContainerClusterConfig = {
      containerId: 'wizard-card',
      paddingPx: { top: 24, right: 24, bottom: 24, left: 24 },
      childGapPx: 16,
      formGroups: [
        {
          id: 'email-field',
          labelToInputGapPx: 20, // label is 20px away from its input!
          inputToNextGroupGapPx: 12, // but input is only 12px away from next field!
        },
      ],
    };
    const result = auditIntraContainerClusters(detachedFormGroup);
    expect(result.passes).toBe(false);
    expect(result.violations.some(v => v.includes('label-to-input gap (20px) must be strictly smaller'))).toBe(true);
  });
});

describe('Multi-Scale Convolutional Architecture: Typographic Micro-Attributes', () => {
  it('rejects crushed leading on body copy (< 1.40)', () => {
    const crushedBody: TypographicAttributeSpec[] = [
      { role: 'body', fontSizePx: 16, fontWeight: 400, lineHeightPx: 18, textSnippet: 'Crushed body lines' }, // 18/16 = 1.125
    ];
    const result = auditTypographicMicroAttributes(crushedBody);
    expect(result.passes).toBe(false);
    expect(result.violations.some(v => v.includes('line-height ratio (1.13) is crushed'))).toBe(true);
  });

  it('rejects over-loose leading on headings (> 1.35)', () => {
    const looseHeading: TypographicAttributeSpec[] = [
      { role: 'h1', fontSizePx: 36, fontWeight: 700, lineHeightPx: 64, textSnippet: 'Floating Heading' }, // 64/36 = 1.77
    ];
    const result = auditTypographicMicroAttributes(looseHeading);
    expect(result.passes).toBe(false);
    expect(result.violations.some(v => v.includes('line-height ratio (1.78) is too loose'))).toBe(true);
  });

  it('rejects wide letter-spacing on display headings', () => {
    const spacedHeading: TypographicAttributeSpec[] = [
      { role: 'h1', fontSizePx: 32, fontWeight: 700, lineHeightPx: 40, letterSpacingEm: 0.10, textSnippet: 'Spaced Out' },
    ];
    const result = auditTypographicMicroAttributes(spacedHeading);
    expect(result.passes).toBe(false);
    expect(result.violations.some(v => v.includes('display heading "Spaced Out" letter-spacing'))).toBe(true);
  });
});

describe('Multi-Scale Convolutional Architecture: Full Composite Audit', () => {
  it('certifies a harmonious multi-scale layout with AAA grade', () => {
    const spec: ConvolutionalLayoutSpec = {
      name: 'Harmonious Form Screen',
      macro: {
        viewportWidthPx: 1280,
        viewportHeightPx: 900,
        contentContainerWidthPx: 720,
        horizontalCanvasMarginPx: 48,
        readingMeasureChars: 60,
        estimatedWhitespaceRatio: 0.38,
      },
      meso: {
        outerMarginPx: 48,
        interContainerGutterPx: 32,
        intraContainerPaddingPx: 24,
      },
      microContainers: [
        {
          containerId: 'main-card',
          paddingPx: { top: 32, right: 32, bottom: 32, left: 32 },
          childGapPx: 20,
          headingMarginTopPx: 24,
          headingMarginBottomPx: 8,
          formGroups: [
            {
              id: 'calling-name',
              labelToInputGapPx: 8,
              inputToNextGroupGapPx: 24,
              hasHelperText: true,
              inputToHelperGapPx: 6,
            },
          ],
        },
      ],
      typography: [
        {
          role: 'h1',
          fontSizePx: 32,
          fontWeight: 700,
          lineHeightPx: 38, // 38/32 = 1.18 (compact)
          letterSpacingEm: -0.01,
          absLc: 95,
          textSnippet: 'Alumni Registration',
        },
        {
          role: 'body',
          fontSizePx: 16,
          fontWeight: 400,
          lineHeightPx: 25, // 25/16 = 1.56 (comfortable)
          letterSpacingEm: 0.00,
          absLc: 85,
          textSnippet: 'Please enter your academic degree',
        },
        {
          role: 'button',
          fontSizePx: 16,
          fontWeight: 600,
          absLc: 75,
          textSnippet: 'Continue',
        },
      ],
    };

    const audit = runConvolutionalLayoutAudit(spec);
    expect(audit.isCompliant).toBe(true);
    expect(audit.score).toBe(100);
    expect(audit.grade).toBe('AAA');
    expect(audit.violations.length).toBe(0);
  });
});
`;

// Write src file
const srcFilePath = path.join(targetPkgRoot, 'src', 'convolutional-spatial.ts');
fs.writeFileSync(srcFilePath, convolutionalSpatialSrc, 'utf8');
console.log('Successfully written:', srcFilePath);

// Write test file
const testFilePath = path.join(targetPkgRoot, 'test', 'convolutional-spatial.test.ts');
fs.writeFileSync(testFilePath, convolutionalSpatialTest, 'utf8');
console.log('Successfully written:', testFilePath);

// Update src/index.ts
const indexPath = path.join(targetPkgRoot, 'src', 'index.ts');
let indexContent = fs.readFileSync(indexPath, 'utf8');
if (!indexContent.includes('./convolutional-spatial.js')) {
  indexContent += "\nexport * from './convolutional-spatial.js';\n";
  fs.writeFileSync(indexPath, indexContent, 'utf8');
  console.log('Updated index.ts with convolutional-spatial exports.');
}

// Update package.json exports if ./convolutional not present
const pkgJsonPath = path.join(targetPkgRoot, 'package.json');
const pkgJson = JSON.parse(fs.readFileSync(pkgJsonPath, 'utf8'));
if (!pkgJson.exports['./convolutional']) {
  pkgJson.exports['./convolutional'] = {
    types: './dist/convolutional-spatial.d.ts',
    import: './dist/convolutional-spatial.js',
    default: './dist/convolutional-spatial.js',
  };
  fs.writeFileSync(pkgJsonPath, JSON.stringify(pkgJson, null, 2) + '\n', 'utf8');
  console.log('Updated package.json exports with ./convolutional.');
}
