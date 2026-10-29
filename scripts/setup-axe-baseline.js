import fs from 'node:fs';
import path from 'node:path';

const targetPkgRoot = 'C:\\projects\\packages\\a11y-gate';

// 1. Content for src/axe-baseline.ts
const axeBaselineSrc = `/**
 * @intuitui-labs/a11y-gate - Axe-Core Baseline Bridge & Unified Quality Gate
 *
 * Integrates industry-standard Axe-Core (W3C WCAG 2.1 / 2.2 AA) with
 * our proprietary Swiss-Silk Perceptual, Optical & Spatial Hierarchy engine.
 *
 * Provides a two-tier compliance architecture:
 * Tier 1: Technical Standards Baseline (Axe-Core compliance: landmarks, aria, contrast ratios)
 * Tier 2: Perceptual & Structural Elegance (Swiss-Silk: optical mass, squircle curvature, container IA)
 */

import { auditSwissSilkDoctrine, SwissSilkAuditSpec, SwissSilkAuditResult } from './swiss-silk.js';

export interface AxeViolationNode {
  html: string;
  target: string[];
  failureSummary?: string;
}

export interface AxeViolation {
  id: string;
  impact?: 'minor' | 'moderate' | 'serious' | 'critical' | null;
  description: string;
  help: string;
  helpUrl: string;
  nodes: AxeViolationNode[];
}

export interface AxeResultsLike {
  violations: AxeViolation[];
  passes?: any[];
  incomplete?: any[];
}

export interface AxeBaselineAuditResult {
  passesBaseline: boolean;
  passed?: boolean;
  violationCount: number;
  criticalCount: number;
  seriousCount: number;
  moderateCount: number;
  minorCount: number;
  formattedViolations: string[];
}

export function evaluateAxeBaseline(results: AxeResultsLike): AxeBaselineAuditResult {
  const violations = results.violations ?? [];
  let criticalCount = 0;
  let seriousCount = 0;
  let moderateCount = 0;
  let minorCount = 0;

  const formattedViolations: string[] = [];

  for (const v of violations) {
    if (v.impact === 'critical') criticalCount++;
    else if (v.impact === 'serious') seriousCount++;
    else if (v.impact === 'moderate') moderateCount++;
    else minorCount++;

    const nodeCount = v.nodes ? v.nodes.length : 1;
    formattedViolations.push(
      \`[\${(v.impact ?? 'normal').toUpperCase()}] \${v.id}: \${v.description} (\${nodeCount} node\${nodeCount > 1 ? 's' : ''})\`
    );
  }

  return {
    passesBaseline: violations.length === 0,
    violationCount: violations.length,
    criticalCount,
    seriousCount,
    moderateCount,
    minorCount,
    formattedViolations,
  };
}

export interface UnifiedAuditSpec {
  name: string;
  axeResults?: AxeResultsLike;
  swissSilkSpec: SwissSilkAuditSpec;
}

export interface UnifiedAuditResult {
  name: string;
  isFullyCertified: boolean;
  baseline: AxeBaselineAuditResult;
  perceptual: SwissSilkAuditResult;
  compositeGrade: 'Certified-AAA' | 'Certified-AA' | 'Compliant-Baseline-Only' | 'Non-Compliant';
}

export function auditUnifiedPlatform(spec: UnifiedAuditSpec): UnifiedAuditResult {
  const perceptual = auditSwissSilkDoctrine(spec.swissSilkSpec);
  const baseline = spec.axeResults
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

  const isFullyCertified = baseline.passesBaseline && perceptual.isCompliant;

  let compositeGrade: 'Certified-AAA' | 'Certified-AA' | 'Compliant-Baseline-Only' | 'Non-Compliant' = 'Non-Compliant';
  if (baseline.passesBaseline && perceptual.grade === 'AAA') {
    compositeGrade = 'Certified-AAA';
  } else if (baseline.passesBaseline && (perceptual.grade === 'AA' || perceptual.grade === 'A')) {
    compositeGrade = 'Certified-AA';
  } else if (baseline.passesBaseline && !perceptual.isCompliant) {
    compositeGrade = 'Compliant-Baseline-Only';
  }

  return {
    name: spec.name,
    isFullyCertified,
    baseline: {
      ...baseline,
      passed: baseline.passesBaseline,
    },
    perceptual,
    compositeGrade,
  };
}
`;

// 2. Content for test/axe-baseline.test.ts
const axeBaselineTest = `import { describe, it, expect } from 'vitest';
import {
  evaluateAxeBaseline,
  auditUnifiedPlatform,
  type AxeResultsLike,
  type UnifiedAuditSpec,
} from '../src/axe-baseline';

describe('Axe-Core Baseline & Unified Platform Audit', () => {
  it('correctly processes and formats axe-core violations', () => {
    const mockAxe: AxeResultsLike = {
      violations: [
        {
          id: 'color-contrast',
          impact: 'serious',
          description: 'Contrast ratio does not meet minimum threshold',
          help: 'Elements must have sufficient color contrast',
          helpUrl: 'https://dequeuniversity.com/rules/axe/4.13/color-contrast',
          nodes: [{ html: '<button>Click</button>', target: ['button'] }],
        },
        {
          id: 'heading-order',
          impact: 'moderate',
          description: 'Heading levels should only increase by one',
          help: 'Heading order must be semantic',
          helpUrl: 'https://dequeuniversity.com/rules/axe/4.13/heading-order',
          nodes: [{ html: '<h3>Title</h3>', target: ['h3'] }],
        },
      ],
    };

    const result = evaluateAxeBaseline(mockAxe);
    expect(result.passesBaseline).toBe(false);
    expect(result.violationCount).toBe(2);
    expect(result.seriousCount).toBe(1);
    expect(result.moderateCount).toBe(1);
    expect(result.formattedViolations[0]).toContain('[SERIOUS] color-contrast');
  });

  it('passes baseline when axe-core reports zero violations', () => {
    const cleanAxe: AxeResultsLike = { violations: [] };
    const result = evaluateAxeBaseline(cleanAxe);
    expect(result.passesBaseline).toBe(true);
    expect(result.violationCount).toBe(0);
    expect(result.formattedViolations.length).toBe(0);
  });

  it('certifies as Certified-AAA when both Axe baseline and Swiss-Silk pass perfectly', () => {
    const cleanAxe: AxeResultsLike = { violations: [] };
    const spec: UnifiedAuditSpec = {
      name: 'Perfect Page',
      axeResults: cleanAxe,
      swissSilkSpec: {
        name: 'Compliant Form Wizard',
        viewportWidthPx: 390,
        typography: {
          fontFamilies: ['Plus Jakarta Sans'],
          controlFontFamilies: { buttons: 'Plus Jakarta Sans', badges: 'Plus Jakarta Sans' },
          inputFontSizesPx: [16, 16],
          fontSizesPx: [13, 16, 20, 25, 31],
          viewportWidthPx: 390,
        },
        visualNoise: {
          backgroundStyles: ['#0C1017'],
          hasCrosshairs: false,
          stackedHeadersCount: 1,
          spacingsPx: [8, 16, 24, 32],
        },
        surface: {
          containerBorderRadiusPx: 24,
          isElevatedSurface: true,
          borderAlpha: 0.08,
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        },
        ergonomics: {
          viewportWidthPx: 390,
          primaryActionDock: 'bottom-dock',
          minTouchTargetPx: 48,
          readingMeasureCh: 50,
          isSingleColumnFlow: true,
        },
      },
    };

    const unified = auditUnifiedPlatform(spec);
    expect(unified.isFullyCertified).toBe(true);
    expect(unified.compositeGrade).toBe('Certified-AAA');
    expect(unified.baseline.passed).toBe(true);
    expect(unified.perceptual.isCompliant).toBe(true);
  });

  it('grades as Compliant-Baseline-Only when Axe passes but Swiss-Silk fails on aesthetic clutter', () => {
    const cleanAxe: AxeResultsLike = { violations: [] };
    const spec: UnifiedAuditSpec = {
      name: 'Cluttered UI',
      axeResults: cleanAxe,
      swissSilkSpec: {
        name: 'Cluttered UI',
        viewportWidthPx: 390,
        typography: {
          fontFamilies: ['Plus Jakarta Sans', 'Space Mono', 'Fraunces'], // AI font soup
          viewportWidthPx: 390,
        },
        visualNoise: {
          backgroundStyles: ['#0C1017'],
          hasCrosshairs: false,
        },
        surface: {
          containerBorderRadiusPx: 0,
          isElevatedSurface: true,
          borderAlpha: 1.0,
          transitionTimingFunction: 'linear',
        },
        ergonomics: {
          viewportWidthPx: 390,
          primaryActionDock: 'top-nav',
          minTouchTargetPx: 30,
          readingMeasureCh: 50,
          isSingleColumnFlow: true,
        },
      },
    };

    const unified = auditUnifiedPlatform(spec);
    expect(unified.isFullyCertified).toBe(false);
    expect(unified.compositeGrade).toBe('Compliant-Baseline-Only');
    expect(unified.baseline.passed).toBe(true);
    expect(unified.perceptual.isCompliant).toBe(false);
  });
});
`;

// Write src file
const srcFilePath = path.join(targetPkgRoot, 'src', 'axe-baseline.ts');
fs.writeFileSync(srcFilePath, axeBaselineSrc, 'utf8');
console.log('Successfully written:', srcFilePath);

// Write test file
const testFilePath = path.join(targetPkgRoot, 'test', 'axe-baseline.test.ts');
fs.writeFileSync(testFilePath, axeBaselineTest, 'utf8');
console.log('Successfully written:', testFilePath);

// Update src/index.ts
const indexPath = path.join(targetPkgRoot, 'src', 'index.ts');
let indexContent = fs.readFileSync(indexPath, 'utf8');
if (!indexContent.includes('./axe-baseline.js')) {
  indexContent += "\nexport * from './axe-baseline.js';\n";
  fs.writeFileSync(indexPath, indexContent, 'utf8');
  console.log('Updated index.ts with axe-baseline exports.');
}

// Update package.json exports if ./baseline not present
const pkgJsonPath = path.join(targetPkgRoot, 'package.json');
const pkgJson = JSON.parse(fs.readFileSync(pkgJsonPath, 'utf8'));
if (!pkgJson.exports['./baseline']) {
  pkgJson.exports['./baseline'] = {
    types: './dist/axe-baseline.d.ts',
    import: './dist/axe-baseline.js',
    default: './dist/axe-baseline.js',
  };
  fs.writeFileSync(pkgJsonPath, JSON.stringify(pkgJson, null, 2) + '\n', 'utf8');
  console.log('Updated package.json exports with ./baseline.');
}
