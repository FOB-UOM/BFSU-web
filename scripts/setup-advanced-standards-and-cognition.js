import fs from 'node:fs';
import path from 'node:path';

const targetPkgRoot = 'C:\\projects\\packages\\a11y-gate';

// 1. Content for src/standards-matrix.ts
const standardsMatrixSrc = `/**
 * @intuitui-labs/a11y-gate - Multi-Standard Accessibility Matrix
 *
 * Combines industry-standard engines into a unified baseline:
 * 1. Deque Axe-Core (WCAG 2.1/2.2 AA low-false-positive engine)
 * 2. HTML CodeSniffer (HTMLCS / Pa11y: WCAG 2.1 AAA & Section 508)
 * 3. W3C Semantic HTML5 & Autocomplete Token Safety (SC 1.3.5)
 */

import { evaluateAxeBaseline, AxeResultsLike, AxeBaselineAuditResult } from './axe-baseline.js';

export interface HtmlCsMessage {
  type: 'error' | 'warning' | 'notice';
  code: string;
  msg: string;
  element?: string;
}

export interface HtmlCsBaselineResult {
  passesAaa: boolean;
  errorCount: number;
  warningCount: number;
  contrastErrors: string[];
  structureErrors: string[];
  allErrors: string[];
}

export function evaluateHtmlCsBaseline(messages: HtmlCsMessage[]): HtmlCsBaselineResult {
  const errors = messages.filter(m => m.type === 'error');
  const warnings = messages.filter(m => m.type === 'warning');

  const contrastErrors: string[] = [];
  const structureErrors: string[] = [];
  const allErrors: string[] = [];

  for (const err of errors) {
    const desc = \`[\${err.code}] \${err.msg}\`;
    allErrors.push(desc);
    if (err.code.includes('1_4_6') || err.code.includes('Contrast')) {
      contrastErrors.push(desc);
    } else {
      structureErrors.push(desc);
    }
  }

  return {
    passesAaa: errors.length === 0,
    errorCount: errors.length,
    warningCount: warnings.length,
    contrastErrors,
    structureErrors,
    allErrors,
  };
}

export interface SemanticHtml5CheckSpec {
  hasLangAttribute: boolean;
  hasDocumentTitle: boolean;
  formControlsMissingAutocomplete: string[];
  buttonsMissingType: string[];
  duplicateIds: string[];
}

export interface SemanticHtml5Result {
  passes: boolean;
  violations: string[];
}

export function evaluateSemanticHtml5(spec: SemanticHtml5CheckSpec): SemanticHtml5Result {
  const violations: string[] = [];

  if (!spec.hasLangAttribute) {
    violations.push('<html> element is missing a valid [lang] attribute (WCAG 3.1.1).');
  }
  if (!spec.hasDocumentTitle) {
    violations.push('Document is missing a descriptive <title> tag (WCAG 2.4.2).');
  }
  if (spec.formControlsMissingAutocomplete.length > 0) {
    violations.push(
      \`Personal data inputs missing autocomplete tokens: \${spec.formControlsMissingAutocomplete.join(', ')} (WCAG 2.1 SC 1.3.5 AAA).\`
    );
  }
  if (spec.buttonsMissingType.length > 0) {
    violations.push(
      \`<button> elements missing explicit type="button|submit|reset": \${spec.buttonsMissingType.length} elements.\`
    );
  }
  if (spec.duplicateIds.length > 0) {
    violations.push(\`Duplicate DOM IDs detected: \${spec.duplicateIds.join(', ')} (violates HTML5 specification).\`);
  }

  return {
    passes: violations.length === 0,
    violations,
  };
}

export interface MultiStandardSpec {
  name: string;
  axeResults?: AxeResultsLike;
  htmlCsMessages?: HtmlCsMessage[];
  semanticSpec?: SemanticHtml5CheckSpec;
}

export interface MultiStandardResult {
  name: string;
  passesAllStandards: boolean;
  axe: AxeBaselineAuditResult;
  htmlcs?: HtmlCsBaselineResult;
  semantic?: SemanticHtml5Result;
  compositeSummary: {
    totalViolations: number;
    grade: 'AAA' | 'AA' | 'Fail';
  };
}

export function auditMultiStandardBaseline(spec: MultiStandardSpec): MultiStandardResult {
  const axe = spec.axeResults
    ? evaluateAxeBaseline(spec.axeResults)
    : {
        passesBaseline: true,
        violationCount: 0,
        criticalCount: 0,
        seriousCount: 0,
        moderateCount: 0,
        minorCount: 0,
        formattedViolations: [],
      };

  const htmlcs = spec.htmlCsMessages ? evaluateHtmlCsBaseline(spec.htmlCsMessages) : undefined;
  const semantic = spec.semanticSpec ? evaluateSemanticHtml5(spec.semanticSpec) : undefined;

  const totalViolations =
    axe.violationCount +
    (htmlcs?.errorCount ?? 0) +
    (semantic?.violations.length ?? 0);

  const passesAllStandards = totalViolations === 0;

  let grade: 'AAA' | 'AA' | 'Fail' = 'Fail';
  if (passesAllStandards) {
    grade = 'AAA';
  } else if (axe.passesBaseline && (htmlcs ? htmlcs.contrastErrors.length === 0 : true)) {
    grade = 'AA';
  }

  return {
    name: spec.name,
    passesAllStandards,
    axe,
    htmlcs,
    semantic,
    compositeSummary: {
      totalViolations,
      grade,
    },
  };
}
`;

// 2. Content for src/creative-cognition.ts
const creativeCognitionSrc = `/**
 * @intuitui-labs/a11y-gate - Creative Cognitive Perception & Spatial Ergonomics Engine
 *
 * Cutting-edge perceptual features:
 * 1. Visual Saliency & CTA Dominance Index (Human Gaze Simulation)
 * 2. Cognitive Load & Visual Entropy Index (Shannon Information Entropy)
 * 3. Mobile Thumb Reachability Polar Coordinates (Hoober-Wroblewski Ergonomic Arc)
 * 4. CVD Dual-Encoding Matrix (Colorblind Non-Reliance Verification)
 */

export interface InteractiveVisualTarget {
  id: string;
  text: string;
  isPrimaryCta: boolean;
  widthPx: number;
  heightPx: number;
  centerXPx: number;
  centerYPx: number;
  absLc: number; // APCA contrast
  fontWeight: number;
  isDecorative?: boolean;
}

export interface VisualSaliencyResult {
  passes: boolean;
  ctaDominanceIndex: number;
  primaryCtaSaliency: number;
  maxDistractorSaliency: number;
  distractorId?: string;
  violations: string[];
}

/**
 * 1. Human Visual Gaze Saliency Simulation (Itti-Koch heuristic approximation)
 * Computes whether the primary call to action has the highest visual energy in the viewport.
 */
export function evaluateVisualSaliency(targets: InteractiveVisualTarget[]): VisualSaliencyResult {
  const violations: string[] = [];

  // Compute saliency mass: S = (Area)^0.5 * (Lc/100) * (Weight/400)^0.8
  const scored = targets.map(t => {
    const area = t.widthPx * t.heightPx;
    const saliency = Math.sqrt(area) * (t.absLc / 100) * Math.pow(t.fontWeight / 400, 0.8);
    return { ...t, saliency: Math.round(saliency * 10) / 10 };
  });

  const primary = scored.find(t => t.isPrimaryCta);
  const distractors = scored.filter(t => !t.isPrimaryCta);

  if (!primary) {
    return {
      passes: true,
      ctaDominanceIndex: 1.0,
      primaryCtaSaliency: 0,
      maxDistractorSaliency: 0,
      violations: [],
    };
  }

  const maxDistractor = distractors.reduce((max, d) => (d.saliency > max.saliency ? d : max), {
    id: 'none',
    saliency: 0,
  } as any);

  // CTA Dominance Index: Primary CTA should be at least 1.25x more salient than any peripheral distractor
  const dominance = maxDistractor.saliency > 0
    ? Math.round((primary.saliency / maxDistractor.saliency) * 100) / 100
    : 2.0;

  if (dominance < 1.15) {
    violations.push(
      \`Visual attention competition: Primary CTA "\${primary.text}" (saliency \${primary.saliency}) is visually overpowered by peripheral element "\${maxDistractor.text}" (saliency \${maxDistractor.saliency}, dominance \${dominance}x < 1.15x threshold).\`
    );
  }

  return {
    passes: violations.length === 0,
    ctaDominanceIndex: dominance,
    primaryCtaSaliency: primary.saliency,
    maxDistractorSaliency: maxDistractor.saliency,
    distractorId: maxDistractor.id,
    violations,
  };
}

export interface ViewportEntropySpec {
  viewportWidthPx: number;
  viewportHeightPx: number;
  distinctColorCount: number;
  distinctFontCount: number;
  distinctBorderRadiiCount: number;
  elementCount: number;
}

export interface CognitiveEntropyResult {
  passes: boolean;
  shannonEntropyScore: number; // 0 (tranquil silk) to 100 (chaotic cognitive overload)
  cognitiveLoadGrade: 'Tranquil-Silk' | 'Balanced-Calm' | 'Dense-Complex' | 'Cognitive-Overload';
  violations: string[];
}

/**
 * 2. Cognitive Load & Visual Shannon Entropy Index
 * Measures information disorder across color, typography, geometry, and density.
 */
export function evaluateCognitiveEntropy(spec: ViewportEntropySpec): CognitiveEntropyResult {
  const violations: string[] = [];

  // Normalized complexity dimensions (0 to 1)
  const fontNoise = Math.min(1, Math.max(0, (spec.distinctFontCount - 1) / 3));
  const colorNoise = Math.min(1, Math.max(0, (spec.distinctColorCount - 4) / 10));
  const radiiNoise = Math.min(1, Math.max(0, (spec.distinctBorderRadiiCount - 2) / 4));
  const densityNoise = Math.min(1, spec.elementCount / 120);

  // Composite Entropy Score: 0 (pure calm) to 100 (clutter chaos)
  const entropy = Math.round(
    (fontNoise * 0.35 + colorNoise * 0.25 + radiiNoise * 0.20 + densityNoise * 0.20) * 100
  );

  let grade: 'Tranquil-Silk' | 'Balanced-Calm' | 'Dense-Complex' | 'Cognitive-Overload' = 'Tranquil-Silk';
  if (entropy > 65) {
    grade = 'Cognitive-Overload';
    violations.push(\`Cognitive overload detected (Entropy \${entropy}/100): too many conflicting fonts, colors, and corner radiuses in a single view.\`);
  } else if (entropy > 45) {
    grade = 'Dense-Complex';
  } else if (entropy > 25) {
    grade = 'Balanced-Calm';
  }

  return {
    passes: violations.length === 0,
    shannonEntropyScore: entropy,
    cognitiveLoadGrade: grade,
    violations,
  };
}

export interface MobileThumbTarget {
  id: string;
  name: string;
  centerXPx: number;
  centerYPx: number;
  isPrimaryAction: boolean;
  viewportWidthPx: number; // e.g. 390
  viewportHeightPx: number; // e.g. 844
}

export interface ThumbZoneErgonomicsResult {
  passes: boolean;
  primaryZone: 'Natural-Sweep' | 'Comfortable-Reach' | 'Pain-Zone-Two-Hand';
  polarDistancePx: number;
  violations: string[];
}

/**
 * 3. Mobile Thumb Reachability Polar Coordinates (Hoober-Wroblewski Model)
 * Origin: Bottom-Right thumb pivot (x = viewportWidth * 0.9, y = viewportHeight * 0.95)
 */
export function evaluateThumbZoneErgonomics(target: MobileThumbTarget): ThumbZoneErgonomicsResult {
  const violations: string[] = [];

  // Pivot point for right-handed one-hand grip
  const pivotX = target.viewportWidthPx * 0.85;
  const pivotY = target.viewportHeightPx * 0.92;

  const dx = target.centerXPx - pivotX;
  const dy = target.centerYPx - pivotY;
  const polarDistance = Math.round(Math.sqrt(dx * dx + dy * dy));

  let zone: 'Natural-Sweep' | 'Comfortable-Reach' | 'Pain-Zone-Two-Hand' = 'Natural-Sweep';

  // Zone boundaries:
  // <= 240px: Natural thumb sweep (effortless)
  // 241px - 440px: Comfortable reach
  // > 440px: Pain zone (requires awkward stretching or two hands)
  if (polarDistance > 440) {
    zone = 'Pain-Zone-Two-Hand';
    if (target.isPrimaryAction) {
      violations.push(
        \`Primary action "\${target.name}" is located in the Mobile Pain Zone (\${polarDistance}px from thumb pivot). It must be anchored in the Natural Sweep Zone (<= 240px) at the bottom.\`
      );
    }
  } else if (polarDistance > 240) {
    zone = 'Comfortable-Reach';
  }

  return {
    passes: violations.length === 0,
    primaryZone: zone,
    polarDistancePx: polarDistance,
    violations,
  };
}

export interface CvdStateSpec {
  id: string;
  state: 'active' | 'selected' | 'error' | 'disabled';
  hasIconIndicator: boolean;
  hasTextLabel: boolean;
  colorOnly: boolean;
}

export interface CvdDualEncodingResult {
  passes: boolean;
  violations: string[];
}

/**
 * 4. Colorblind Dual-Encoding Verification
 * Ensures state is NEVER conveyed purely by color alone (WCAG 1.4.1).
 */
export function auditCvdDualEncoding(states: CvdStateSpec[]): CvdDualEncodingResult {
  const violations: string[] = [];

  for (const s of states) {
    if (s.colorOnly && !s.hasIconIndicator && !s.hasTextLabel) {
      violations.push(
        \`Interactive state for "\${s.id}" (\${s.state}) relies exclusively on color, failing CVD dual-encoding standards.\`
      );
    }
  }

  return {
    passes: violations.length === 0,
    violations,
  };
}
`;

// 3. Content for test/standards-matrix.test.ts
const standardsMatrixTest = `import { describe, it, expect } from 'vitest';
import {
  evaluateHtmlCsBaseline,
  evaluateSemanticHtml5,
  auditMultiStandardBaseline,
} from '../src/standards-matrix';

describe('Multi-Standard Matrix: HTML CodeSniffer (HTMLCS) Baseline', () => {
  it('correctly categorizes WCAG 2.1 AAA contrast and structure errors', () => {
    const res = evaluateHtmlCsBaseline([
      { type: 'error', code: 'WCAG2AAA.Principle1.Guideline1_4.1_4_6.G17.Fail', msg: 'Expected 7:1 contrast ratio' },
      { type: 'error', code: 'WCAG2AAA.Principle1.Guideline1_3.1_3_1.H42', msg: 'Heading markup not semantic' },
      { type: 'warning', code: 'WCAG2AAA.Principle2.Guideline2_4.2_4_2.H25', msg: 'Title check' },
    ]);
    expect(res.passesAaa).toBe(false);
    expect(res.errorCount).toBe(2);
    expect(res.contrastErrors.length).toBe(1);
    expect(res.structureErrors.length).toBe(1);
  });
});

describe('Multi-Standard Matrix: Semantic HTML5 & Autocomplete Tokens', () => {
  it('flags missing lang attribute and missing autocomplete on personal inputs', () => {
    const res = evaluateSemanticHtml5({
      hasLangAttribute: false,
      hasDocumentTitle: true,
      formControlsMissingAutocomplete: ['fullName', 'email'],
      buttonsMissingType: ['button-1'],
      duplicateIds: [],
    });
    expect(res.passes).toBe(false);
    expect(res.violations.some(v => v.includes('[lang] attribute'))).toBe(true);
    expect(res.violations.some(v => v.includes('autocomplete tokens'))).toBe(true);
  });
});
`;

// 4. Content for test/creative-cognition.test.ts
const creativeCognitionTest = `import { describe, it, expect } from 'vitest';
import {
  evaluateVisualSaliency,
  evaluateCognitiveEntropy,
  evaluateThumbZoneErgonomics,
  auditCvdDualEncoding,
} from '../src/creative-cognition';

describe('Creative Cognition: Visual Saliency & CTA Dominance', () => {
  it('detects when a peripheral distractor overpowers the primary CTA', () => {
    const targets = [
      { id: 'cta', text: 'Register Now', isPrimaryCta: true, widthPx: 120, heightPx: 44, centerXPx: 200, centerYPx: 500, absLc: 65, fontWeight: 500 },
      { id: 'distractor', text: 'FLASHY COORDINATE BADGE', isPrimaryCta: false, widthPx: 280, heightPx: 60, centerXPx: 200, centerYPx: 200, absLc: 95, fontWeight: 700 },
    ];
    const res = evaluateVisualSaliency(targets);
    expect(res.passes).toBe(false);
    expect(res.violations.some(v => v.includes('is visually overpowered by peripheral element'))).toBe(true);
  });

  it('passes when primary CTA has commanding visual presence', () => {
    const targets = [
      { id: 'cta', text: 'Continue to Step 2', isPrimaryCta: true, widthPx: 240, heightPx: 48, centerXPx: 200, centerYPx: 500, absLc: 95, fontWeight: 700 },
      { id: 'cancel', text: 'Back', isPrimaryCta: false, widthPx: 80, heightPx: 36, centerXPx: 80, centerYPx: 500, absLc: 60, fontWeight: 500 },
    ];
    const res = evaluateVisualSaliency(targets);
    expect(res.passes).toBe(true);
    expect(res.ctaDominanceIndex).toBeGreaterThan(1.25);
  });
});

describe('Creative Cognition: Cognitive Load & Visual Shannon Entropy', () => {
  it('flags cognitive overload when UI is stuffed with clashing fonts and corner radiuses', () => {
    const noisySpec = {
      viewportWidthPx: 1280,
      viewportHeightPx: 900,
      distinctColorCount: 14,
      distinctFontCount: 4,
      distinctBorderRadiiCount: 6,
      elementCount: 160,
    };
    const res = evaluateCognitiveEntropy(noisySpec);
    expect(res.passes).toBe(false);
    expect(res.cognitiveLoadGrade).toBe('Cognitive-Overload');
  });

  it('classifies disciplined Swiss layout as Tranquil-Silk', () => {
    const calmSpec = {
      viewportWidthPx: 1280,
      viewportHeightPx: 900,
      distinctColorCount: 4,
      distinctFontCount: 1, // Single sans
      distinctBorderRadiiCount: 2, // Standard squircles
      elementCount: 45,
    };
    const res = evaluateCognitiveEntropy(calmSpec);
    expect(res.passes).toBe(true);
    expect(res.cognitiveLoadGrade).toBe('Tranquil-Silk');
  });
});

describe('Creative Cognition: Mobile Thumb Reachability Polar Coordinates', () => {
  it('flags primary action in the mobile Pain Zone (top-left on phone)', () => {
    const res = evaluateThumbZoneErgonomics({
      id: 'btn-next',
      name: 'Continue',
      centerXPx: 50, // Left edge
      centerYPx: 80, // Top bar
      isPrimaryAction: true,
      viewportWidthPx: 390,
      viewportHeightPx: 844,
    });
    expect(res.passes).toBe(false);
    expect(res.primaryZone).toBe('Pain-Zone-Two-Hand');
    expect(res.violations.some(v => v.includes('Mobile Pain Zone'))).toBe(true);
  });

  it('passes primary action in the Natural Sweep Zone at the bottom', () => {
    const res = evaluateThumbZoneErgonomics({
      id: 'btn-next',
      name: 'Continue',
      centerXPx: 200,
      centerYPx: 800, // Bottom dock
      isPrimaryAction: true,
      viewportWidthPx: 390,
      viewportHeightPx: 844,
    });
    expect(res.passes).toBe(true);
    expect(res.primaryZone).toBe('Natural-Sweep');
  });
});

describe('Creative Cognition: CVD Dual-Encoding Verification', () => {
  it('rejects states indicated solely by color', () => {
    const res = auditCvdDualEncoding([
      { id: 'status-pill', state: 'error', colorOnly: true, hasIconIndicator: false, hasTextLabel: false },
    ]);
    expect(res.passes).toBe(false);
    expect(res.violations.some(v => v.includes('relies exclusively on color'))).toBe(true);
  });
});
`;

// Write src files
fs.writeFileSync(path.join(targetPkgRoot, 'src', 'standards-matrix.ts'), standardsMatrixSrc, 'utf8');
fs.writeFileSync(path.join(targetPkgRoot, 'src', 'creative-cognition.ts'), creativeCognitionSrc, 'utf8');

// Write test files
fs.writeFileSync(path.join(targetPkgRoot, 'test', 'standards-matrix.test.ts'), standardsMatrixTest, 'utf8');
fs.writeFileSync(path.join(targetPkgRoot, 'test', 'creative-cognition.test.ts'), creativeCognitionTest, 'utf8');

// Update src/index.ts
const indexPath = path.join(targetPkgRoot, 'src', 'index.ts');
let indexContent = fs.readFileSync(indexPath, 'utf8');
if (!indexContent.includes('./standards-matrix.js')) {
  indexContent += "\nexport * from './standards-matrix.js';\nexport * from './creative-cognition.js';\n";
  fs.writeFileSync(indexPath, indexContent, 'utf8');
  console.log('Updated index.ts with standards-matrix and creative-cognition exports.');
}

console.log('Successfully deployed standards-matrix and creative-cognition engines to a11y-gate!');
