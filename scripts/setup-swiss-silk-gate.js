import fs from 'node:fs';
import path from 'node:path';

const targetPkgRoot = 'C:\\projects\\packages\\a11y-gate';

// 1. Content for test/swiss-silk-doctrine.test.ts
const testContent = `import { describe, it, expect } from 'vitest';
import {
  evaluateTypographicPurity,
  evaluateVisualNoise,
  evaluateSurfaceCurvature,
  evaluateErgonomicPosture,
  evaluateOpticalLegibility,
  evaluateContainerHierarchy,
  auditSwissSilkDoctrine,
  type TypographicPurityConfig,
  type VisualNoiseConfig,
  type SurfaceCurvatureConfig,
  type ErgonomicPostureConfig,
  type OpticalLegibilityConfig,
  type ContainerHierarchyConfig,
  type SwissSilkAuditSpec,
} from '../src/swiss-silk';

describe('Swiss-Silk Doctrine: Typographic Purity Gate', () => {
  it('rejects interface with > 2 font families (AI font soup)', () => {
    const config: TypographicPurityConfig = {
      fontFamilies: ['Plus Jakarta Sans', 'Fraunces', 'Space Mono', 'Inter'],
      controlFontFamilies: { buttons: 'Space Mono', badges: 'Fraunces' },
      inputFontSizesPx: [16, 16],
      viewportWidthPx: 390,
    };
    const result = evaluateTypographicPurity(config);
    expect(result.passes).toBe(false);
    expect(result.violations).toContain('Font family diversity exceeded: max allowed is 2, found 4.');
  });

  it('accepts interface with single sans or sans + code mono', () => {
    const config: TypographicPurityConfig = {
      fontFamilies: ['Plus Jakarta Sans', 'JetBrains Mono'],
      monoUsage: 'code-only',
      controlFontFamilies: { buttons: 'Plus Jakarta Sans', badges: 'Plus Jakarta Sans' },
      inputFontSizesPx: [16, 16],
      viewportWidthPx: 390,
    };
    const result = evaluateTypographicPurity(config);
    expect(result.passes).toBe(true);
    expect(result.violations.length).toBe(0);
  });

  it('rejects monospace applied to interactive controls (buttons, badges)', () => {
    const config: TypographicPurityConfig = {
      fontFamilies: ['Plus Jakarta Sans', 'JetBrains Mono'],
      controlFontFamilies: { buttons: 'JetBrains Mono' },
      inputFontSizesPx: [16],
      viewportWidthPx: 1024,
    };
    const result = evaluateTypographicPurity(config);
    expect(result.passes).toBe(false);
    expect(result.violations).toContain('Monospace font cannot be used on interactive controls (button).');
  });

  it('enforces 16px mobile input font floor to eliminate iOS Safari auto-zoom', () => {
    const failingConfig: TypographicPurityConfig = {
      fontFamilies: ['Plus Jakarta Sans'],
      controlFontFamilies: { buttons: 'Plus Jakarta Sans' },
      inputFontSizesPx: [13, 14, 16],
      viewportWidthPx: 390,
    };
    const failingResult = evaluateTypographicPurity(failingConfig);
    expect(failingResult.passes).toBe(false);
    expect(failingResult.violations.some(v => v.includes('16px floor'))).toBe(true);

    const passingConfig: TypographicPurityConfig = {
      fontFamilies: ['Plus Jakarta Sans'],
      controlFontFamilies: { buttons: 'Plus Jakarta Sans' },
      inputFontSizesPx: [16, 18],
      viewportWidthPx: 390,
    };
    const passingResult = evaluateTypographicPurity(passingConfig);
    expect(passingResult.passesFloor).toBe(true);
  });

  it('validates modular typographic scale conformance', () => {
    const validSizes = [13, 16, 20, 25, 31];
    const invalidSizes = [11, 13, 17, 23, 29];

    const configValid: TypographicPurityConfig = {
      fontFamilies: ['Plus Jakarta Sans'],
      controlFontFamilies: {},
      fontSizesPx: validSizes,
      inputFontSizesPx: [16],
      viewportWidthPx: 1280,
    };
    expect(evaluateTypographicPurity(configValid).scaleConformant).toBe(true);

    const configInvalid: TypographicPurityConfig = {
      fontFamilies: ['Plus Jakarta Sans'],
      controlFontFamilies: {},
      fontSizesPx: invalidSizes,
      inputFontSizesPx: [16],
      viewportWidthPx: 1280,
    };
    expect(evaluateTypographicPurity(configInvalid).scaleConformant).toBe(false);
  });
});

describe('Swiss-Silk Doctrine: Optical Weight & Anti-Ghost-Text Gate', () => {
  it('rejects thin/light weights (< 400) on body copy', () => {
    const config: OpticalLegibilityConfig = {
      elements: [
        { role: 'body', fontSizePx: 16, fontWeight: 300, absLc: 85, textSnippet: 'Light body copy' },
      ],
    };
    const result = evaluateOpticalLegibility(config);
    expect(result.passes).toBe(false);
    expect(result.violations).toContain('Body text cannot use thin/light weight (< 400): found 300.');
  });

  it('rejects anemic weights (< 500) on interactive buttons and labels', () => {
    const config: OpticalLegibilityConfig = {
      elements: [
        { role: 'button', fontSizePx: 16, fontWeight: 400, absLc: 75, textSnippet: 'Submit' },
      ],
    };
    const result = evaluateOpticalLegibility(config);
    expect(result.passes).toBe(false);
    expect(result.violations).toContain('Interactive controls and labels require medium weight (>= 500) to maintain visual affordance: found 400.');
  });

  it('rejects washed-out muted grey ghost text on body and guidance', () => {
    const config: OpticalLegibilityConfig = {
      elements: [
        { role: 'body', fontSizePx: 16, fontWeight: 400, absLc: 50, textSnippet: 'Washed out gray text' }, // Lc 50 is too low for body
      ],
    };
    const result = evaluateOpticalLegibility(config);
    expect(result.passes).toBe(false);
    expect(result.violations.some(v => v.includes('Body text contrast is too washed out'))).toBe(true);
  });

  it('enforces optical thickness on sub-14px micro copy (requires weight >= 500)', () => {
    const weakMicro: OpticalLegibilityConfig = {
      elements: [
        { role: 'caption', fontSizePx: 12, fontWeight: 400, absLc: 70, textSnippet: 'Tiny thin caption' },
      ],
    };
    expect(evaluateOpticalLegibility(weakMicro).passes).toBe(false);

    const solidMicro: OpticalLegibilityConfig = {
      elements: [
        { role: 'caption', fontSizePx: 13, fontWeight: 500, absLc: 70, textSnippet: 'Solid micro text' },
      ],
    };
    expect(evaluateOpticalLegibility(solidMicro).passes).toBe(true);
  });
});

describe('Swiss-Silk Doctrine: Container-Relative Spatial & IA Hierarchy Gate', () => {
  it('enforces Gestalt enclosure: container padding must be >= internal child gap', () => {
    const leakingContainer: ContainerHierarchyConfig = {
      containers: [
        {
          id: 'card-1',
          type: 'card',
          paddingPx: { top: 8, right: 8, bottom: 8, left: 8 }, // 8px padding
          innerGapPx: 20, // 20px gap causes children to visually escape
        },
      ],
    };
    const resLeaking = evaluateContainerHierarchy(leakingContainer);
    expect(resLeaking.passes).toBe(false);
    expect(resLeaking.violations).toContain('Container card-1: inner padding (8px) is smaller than child gap (20px), violating Gestalt enclosure.');

    const enclosedContainer: ContainerHierarchyConfig = {
      containers: [
        {
          id: 'card-1',
          type: 'card',
          paddingPx: { top: 24, right: 24, bottom: 24, left: 24 },
          innerGapPx: 16,
        },
      ],
    };
    expect(evaluateContainerHierarchy(enclosedContainer).passes).toBe(true);
  });

  it('enforces the Law of Proximity for headings: marginBottom must be < marginTop', () => {
    const disconnectedHeading: ContainerHierarchyConfig = {
      containers: [
        {
          id: 'form-group',
          type: 'form-group',
          paddingPx: { top: 16, right: 16, bottom: 16, left: 16 },
          innerGapPx: 12,
          headingTopMarginPx: 8,
          headingBottomMarginPx: 24, // Heading is further from its content than previous section!
        },
      ],
    };
    const res = evaluateContainerHierarchy(disconnectedHeading);
    expect(res.passes).toBe(false);
    expect(res.violations).toContain('Container form-group: heading bottom margin (24px) must be smaller than top margin (8px) to satisfy the Law of Proximity.');
  });

  it('enforces Information Architecture: title optical mass must exceed body optical mass', () => {
    const invertedIA: ContainerHierarchyConfig = {
      containers: [
        {
          id: 'card-ia',
          type: 'card',
          paddingPx: { top: 24, right: 24, bottom: 24, left: 24 },
          innerGapPx: 16,
          titleOpticalMass: 14, // Title is smaller/lighter than body!
          bodyOpticalMass: 18,
        },
      ],
    };
    const res = evaluateContainerHierarchy(invertedIA);
    expect(res.passes).toBe(false);
    expect(res.violations).toContain('Container card-ia: title optical mass (14) must be greater than body optical mass (18) to maintain Information Architecture.');
  });
});

describe('Swiss-Silk Doctrine: Visual Noise & Anti-Clutter Gate', () => {
  it('rejects literal background wallpaper grids and technical crosshairs', () => {
    const noisyConfig: VisualNoiseConfig = {
      backgroundStyles: [
        'linear-gradient(to right, #1f2937 1px, transparent 1px), linear-gradient(to bottom, #1f2937 1px, transparent 1px)',
        'svg-grid-pattern',
      ],
      hasCrosshairs: true,
      stackedHeadersCount: 1,
      spacingsPx: [16, 24, 32],
    };
    const result = evaluateVisualNoise(noisyConfig);
    expect(result.passes).toBe(false);
    expect(result.hasLiteralGridWallpaper).toBe(true);
    expect(result.violations).toContain('Literal wallpaper grid lines detected. Swiss grids must remain invisible.');
    expect(result.violations).toContain('Decorative technical crosshairs or HUD markers detected.');
  });

  it('accepts clean surfaces with ambient radial blur or solid canvas', () => {
    const cleanConfig: VisualNoiseConfig = {
      backgroundStyles: [
        'radial-gradient(350px circle at 50% 50%, rgba(56, 189, 248, 0.05) 0%, transparent 80%)',
        '#0C1017',
      ],
      hasCrosshairs: false,
      stackedHeadersCount: 1,
      spacingsPx: [16, 24, 32],
    };
    const result = evaluateVisualNoise(cleanConfig);
    expect(result.passes).toBe(true);
    expect(result.hasLiteralGridWallpaper).toBe(false);
  });

  it('rejects triple-stacked redundant titles (AI title sprawl)', () => {
    const clutteredConfig: VisualNoiseConfig = {
      backgroundStyles: ['#0C1017'],
      hasCrosshairs: false,
      stackedHeadersCount: 3,
      spacingsPx: [16, 24],
    };
    const result = evaluateVisualNoise(clutteredConfig);
    expect(result.passes).toBe(false);
    expect(result.violations).toContain('Redundant title stacking detected: 3 consecutive headers without intervening content.');
  });

  it('verifies 4px/8px spatial interval quantum compliance', () => {
    const validConfig: VisualNoiseConfig = {
      backgroundStyles: ['#0C1017'],
      hasCrosshairs: false,
      stackedHeadersCount: 1,
      spacingsPx: [8, 16, 24, 32, 48],
    };
    expect(evaluateVisualNoise(validConfig).passesSpatialQuantum).toBe(true);

    const invalidConfig: VisualNoiseConfig = {
      backgroundStyles: ['#0C1017'],
      hasCrosshairs: false,
      stackedHeadersCount: 1,
      spacingsPx: [8, 15, 23, 32],
    };
    const res = evaluateVisualNoise(invalidConfig);
    expect(res.passesSpatialQuantum).toBe(false);
    expect(res.violations.some(v => v.includes('Spatial quantum violation'))).toBe(true);
  });
});

describe('Swiss-Silk Doctrine: Tactile Surface & Continuous Curvature Gate', () => {
  it('enforces continuous squircle curvature (>= 16px) on primary cards', () => {
    const harshCard: SurfaceCurvatureConfig = {
      containerBorderRadiusPx: 2,
      isElevatedSurface: true,
      borderAlpha: 0.08,
      transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
    };
    const resHarsh = evaluateSurfaceCurvature(harshCard);
    expect(resHarsh.passes).toBe(false);
    expect(resHarsh.violations).toContain('Surface curvature too harsh: expected squircle >= 16px for elevated container, found 2px.');

    const squircleCard: SurfaceCurvatureConfig = {
      containerBorderRadiusPx: 24,
      isElevatedSurface: true,
      borderAlpha: 0.08,
      transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
    };
    const resSquircle = evaluateSurfaceCurvature(squircleCard);
    expect(resSquircle.passes).toBe(true);
    expect(resSquircle.isSquircleConformant).toBe(true);
  });

  it('rejects harsh 1px solid opaque borders on elevated surfaces', () => {
    const harshBorder: SurfaceCurvatureConfig = {
      containerBorderRadiusPx: 20,
      isElevatedSurface: true,
      borderAlpha: 1.0,
      transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
    };
    const res = evaluateSurfaceCurvature(harshBorder);
    expect(res.passes).toBe(false);
    expect(res.violations).toContain('Harsh opaque border detected (alpha 1): elevated surfaces require soft luminance boundaries (alpha <= 0.15).');
  });

  it('validates spring bezier curve against calibrated presets', () => {
    const validCurve: SurfaceCurvatureConfig = {
      containerBorderRadiusPx: 20,
      isElevatedSurface: true,
      borderAlpha: 0.08,
      transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
    };
    expect(evaluateSurfaceCurvature(validCurve).isSpringConformant).toBe(true);

    const harshLinear: SurfaceCurvatureConfig = {
      containerBorderRadiusPx: 20,
      isElevatedSurface: true,
      borderAlpha: 0.08,
      transitionTimingFunction: 'linear',
    };
    const resLinear = evaluateSurfaceCurvature(harshLinear);
    expect(resLinear.isSpringConformant).toBe(false);
    expect(resLinear.violations).toContain('Linear transition violates organic spring physics.');
  });
});

describe('Swiss-Silk Doctrine: Web vs. Mobile Ergonomic Posture Gate', () => {
  it('enforces mobile bottom thumb-zone dock for primary actions on < 768px viewports', () => {
    const mobileMisplaced: ErgonomicPostureConfig = {
      viewportWidthPx: 390,
      primaryActionDock: 'top-nav',
      minTouchTargetPx: 48,
      readingMeasureCh: 50,
      isSingleColumnFlow: true,
    };
    const resMisplaced = evaluateErgonomicPosture(mobileMisplaced);
    expect(resMisplaced.passes).toBe(false);
    expect(resMisplaced.violations).toContain('Mobile primary action must be bottom-anchored within thumb reach zone.');

    const mobileDocked: ErgonomicPostureConfig = {
      viewportWidthPx: 390,
      primaryActionDock: 'bottom-dock',
      minTouchTargetPx: 48,
      readingMeasureCh: 50,
      isSingleColumnFlow: true,
    };
    expect(evaluateErgonomicPosture(mobileDocked).passes).toBe(true);
  });

  it('enforces minimum touch envelope >= 44px on mobile', () => {
    const smallTouch: ErgonomicPostureConfig = {
      viewportWidthPx: 390,
      primaryActionDock: 'bottom-dock',
      minTouchTargetPx: 36,
      readingMeasureCh: 50,
      isSingleColumnFlow: true,
    };
    const res = evaluateErgonomicPosture(smallTouch);
    expect(res.passes).toBe(false);
    expect(res.violations).toContain('Touch target size 36px fails Apple HIG / WCAG 2.2 AAA minimum envelope of 44px.');
  });

  it('enforces reading measure <= 65ch on desktop', () => {
    const wideDesktop: ErgonomicPostureConfig = {
      viewportWidthPx: 1280,
      primaryActionDock: 'inline',
      minTouchTargetPx: 44,
      readingMeasureCh: 95,
      isSingleColumnFlow: false,
    };
    const resWide = evaluateErgonomicPosture(wideDesktop);
    expect(resWide.passes).toBe(false);
    expect(resWide.violations.some(v => v.includes('Reading measure 95ch exceeds optimal'))).toBe(true);

    const optimalDesktop: ErgonomicPostureConfig = {
      viewportWidthPx: 1280,
      primaryActionDock: 'inline',
      minTouchTargetPx: 44,
      readingMeasureCh: 62,
      isSingleColumnFlow: false,
    };
    expect(evaluateErgonomicPosture(optimalDesktop).passes).toBe(true);
  });
});

describe('Swiss-Silk Doctrine: Unified Orchestrator (auditSwissSilkDoctrine)', () => {
  it('passes a fully compliant Swiss-Silk implementation', () => {
    const spec: SwissSilkAuditSpec = {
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
        backgroundStyles: ['#0C1017', 'radial-gradient(circle at 50% 50%, rgba(212,175,55,0.06) 0%, transparent 70%)'],
        hasCrosshairs: false,
        stackedHeadersCount: 1,
        spacingsPx: [8, 16, 24, 32, 48],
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
        readingMeasureCh: 58,
        isSingleColumnFlow: true,
      },
      opticalLegibility: {
        elements: [
          { role: 'h1', fontSizePx: 28, fontWeight: 700, absLc: 95 },
          { role: 'body', fontSizePx: 16, fontWeight: 400, absLc: 85 },
          { role: 'button', fontSizePx: 16, fontWeight: 600, absLc: 75 },
        ],
      },
      containers: {
        containers: [
          {
            id: 'wizard-card',
            type: 'card',
            paddingPx: { top: 24, right: 24, bottom: 24, left: 24 },
            innerGapPx: 16,
            headingTopMarginPx: 24,
            headingBottomMarginPx: 8,
            titleOpticalMass: 35,
            bodyOpticalMass: 16,
          },
        ],
      },
    };

    const audit = auditSwissSilkDoctrine(spec);
    expect(audit.isCompliant).toBe(true);
    expect(audit.score).toBe(100);
    expect(audit.violations.length).toBe(0);
    expect(audit.grade).toBe('AAA');
  });
});
`;

// 2. Content for src/swiss-silk.ts
const srcContent = `/**
 * @intuitui-labs/a11y-gate - Swiss-Silk Unified Architectural Gate
 *
 * Implements:
 * 1. Typographic Purity (Font diversity limits, no monospace controls, 16px mobile input floor, modular scale)
 * 2. Optical Weight & Anti-Ghost-Text (Minimum weights for body/controls, APCA contrast thresholds, anti-washout)
 * 3. Container-Relative Spatial & IA Hierarchy (Gestalt enclosure, heading proximity, optical hierarchy)
 * 4. Visual Noise & Anti-Clutter (Anti-wallpaper, no stacked title clutter, 4px/8px spatial quantum)
 * 5. Tactile Surface & Curvature (Continuous squircle >=16px, soft luminance borders, spring kinetics)
 * 6. Web vs Mobile Ergonomics (Mobile bottom dock, touch envelope >=44px, desktop reading measure <=65ch)
 * 7. Composite Doctrine Orchestrator (auditSwissSilkDoctrine)
 */

import { isValidSpatialQuantum, evaluateReadingMeasure, evaluateTargetSize } from './spatial-math.js';
import { calculateApca } from './contrast-math.js';

export interface TypographicPurityConfig {
  fontFamilies: string[];
  monoUsage?: 'code-only' | 'unrestricted';
  controlFontFamilies?: Record<string, string>;
  inputFontSizesPx?: number[];
  fontSizesPx?: number[];
  viewportWidthPx?: number;
}

export interface TypographicPurityResult {
  passes: boolean;
  passesFloor: boolean;
  scaleConformant: boolean;
  violations: string[];
}

export function evaluateTypographicPurity(config: TypographicPurityConfig): TypographicPurityResult {
  const violations: string[] = [];
  const families = config.fontFamilies ?? [];
  const isMobile = (config.viewportWidthPx ?? 1024) < 768;

  // 1. Max font family diversity: <= 2 families
  if (families.length > 2) {
    violations.push(\`Font family diversity exceeded: max allowed is 2, found \${families.length}.\`);
  }

  // 2. Monospace on interactive controls prohibited
  if (config.controlFontFamilies) {
    const monoRegex = /mono|code|consolas|courier/i;
    for (const [control, font] of Object.entries(config.controlFontFamilies)) {
      if (monoRegex.test(font)) {
        const singular = control.endsWith('s') ? control.slice(0, -1) : control;
        violations.push(\`Monospace font cannot be used on interactive controls (\${singular}).\`);
      }
    }
  }

  // 3. Mobile input font floor >= 16px to prevent iOS auto-zoom
  let passesFloor = true;
  if (isMobile && config.inputFontSizesPx && config.inputFontSizesPx.length > 0) {
    const sub16 = config.inputFontSizesPx.filter(sz => sz < 16);
    if (sub16.length > 0) {
      passesFloor = false;
      violations.push(\`Mobile input font size \${Math.min(...sub16)}px violates 16px floor (triggers iOS Safari viewport zoom).\`);
    }
  }

  // 4. Modular typographic scale check
  let scaleConformant = true;
  if (config.fontSizesPx && config.fontSizesPx.length >= 3) {
    const sorted = [...new Set(config.fontSizesPx)].sort((a, b) => a - b);
    const validModularRatios = [1.2, 1.25, 1.333];
    
    const matchesAnyRatio = validModularRatios.some(ratio => {
      for (let i = 0; i < sorted.length - 1; i++) {
        const stepRatio = sorted[i + 1] / sorted[i];
        if (Math.abs(stepRatio - ratio) > 0.06) {
          return false;
        }
      }
      return true;
    });

    if (!matchesAnyRatio) {
      scaleConformant = false;
      violations.push(\`Font sizes [\${sorted.join(', ')}px] do not conform to a recognized geometric modular scale (1.20, 1.25, 1.333).\`);
    }
  }

  return {
    passes: violations.length === 0,
    passesFloor,
    scaleConformant,
    violations,
  };
}

export interface TextElementSpec {
  role: 'h1' | 'h2' | 'h3' | 'label' | 'body' | 'caption' | 'button' | 'badge';
  fontSizePx: number;
  fontWeight: number; // 100 - 900
  colorHex?: string;
  bgHex?: string;
  absLc?: number;
  textSnippet?: string;
}

export interface OpticalLegibilityConfig {
  elements: TextElementSpec[];
  defaultBgHex?: string;
}

export interface OpticalLegibilityResult {
  passes: boolean;
  violations: string[];
}

export function evaluateOpticalLegibility(config: OpticalLegibilityConfig): OpticalLegibilityResult {
  const violations: string[] = [];
  const defaultBg = config.defaultBgHex ?? '#0C1017';

  for (const el of config.elements) {
    let lc = el.absLc;
    if (lc === undefined && el.colorHex) {
      lc = Math.abs(calculateApca(el.colorHex, el.bgHex ?? defaultBg));
    }
    const absLc = lc ?? 80;

    // Optical mass: size * (weight / 400)^0.75
    const opticalMass = el.fontSizePx * Math.pow(el.fontWeight / 400, 0.75);

    // 1. Role-specific weight and contrast gates
    if (el.role === 'body') {
      if (el.fontWeight < 400) {
        violations.push(\`Body text cannot use thin/light weight (< 400): found \${el.fontWeight}.\`);
      }
      if (el.fontSizePx < 14) {
        violations.push(\`Body text cannot be sub-14px: found \${el.fontSizePx}px.\`);
      }
      if (absLc < 75) {
        violations.push(\`Body text contrast is too washed out (Lc \${absLc.toFixed(1)} < 75).\`);
      }
    } else if (el.role === 'label' || el.role === 'button') {
      if (el.fontWeight < 500) {
        violations.push(\`Interactive controls and labels require medium weight (>= 500) to maintain visual affordance: found \${el.fontWeight}.\`);
      }
      if (el.fontSizePx < 14) {
        violations.push(\`Interactive controls cannot be sub-14px: found \${el.fontSizePx}px.\`);
      }
      if (absLc < 65) {
        violations.push(\`Interactive control text is too washed out (Lc \${absLc.toFixed(1)} < 65).\`);
      }
    } else if (el.role === 'h1' || el.role === 'h2' || el.role === 'h3') {
      if (el.fontWeight < 600) {
        violations.push(\`Headings require bold/semibold weight (>= 600) for clear IA: found \${el.fontWeight}.\`);
      }
      if (absLc < 80) {
        violations.push(\`Heading text lacks optical punch (Lc \${absLc.toFixed(1)} < 80).\`);
      }
    } else if (el.role === 'caption') {
      if (el.fontSizePx < 12) {
        violations.push(\`Caption font size cannot be under 12px: found \${el.fontSizePx}px.\`);
      }
      if (el.fontSizePx < 14 && el.fontWeight < 500) {
        violations.push(\`Sub-14px caption text requires medium weight (>= 500) to avoid optical stroke collapse.\`);
      }
      if (absLc < 60) {
        violations.push(\`Caption text is too low contrast (Lc \${absLc.toFixed(1)} < 60).\`);
      }
    }
  }

  return {
    passes: violations.length === 0,
    violations,
  };
}

export interface ContainerSpec {
  id: string;
  type: 'card' | 'form-group' | 'modal' | 'section' | 'pill-badge';
  paddingPx: { top: number; right: number; bottom: number; left: number };
  innerGapPx: number;
  headingTopMarginPx?: number;
  headingBottomMarginPx?: number;
  titleOpticalMass?: number;
  bodyOpticalMass?: number;
}

export interface ContainerHierarchyConfig {
  containers: ContainerSpec[];
}

export interface ContainerHierarchyResult {
  passes: boolean;
  violations: string[];
}

export function evaluateContainerHierarchy(config: ContainerHierarchyConfig): ContainerHierarchyResult {
  const violations: string[] = [];

  for (const c of config.containers) {
    // 1. Gestalt enclosure: Padding >= Gap
    const minPadding = Math.min(c.paddingPx.top, c.paddingPx.right, c.paddingPx.bottom, c.paddingPx.left);
    if (minPadding < c.innerGapPx) {
      violations.push(\`Container \${c.id}: inner padding (\${minPadding}px) is smaller than child gap (\${c.innerGapPx}px), violating Gestalt enclosure.\`);
    }

    // 2. Law of proximity for headings: bottom margin < top margin
    if (c.headingTopMarginPx !== undefined && c.headingBottomMarginPx !== undefined) {
      if (c.headingBottomMarginPx >= c.headingTopMarginPx) {
        violations.push(\`Container \${c.id}: heading bottom margin (\${c.headingBottomMarginPx}px) must be smaller than top margin (\${c.headingTopMarginPx}px) to satisfy the Law of Proximity.\`);
      }
    }

    // 3. Information architecture: title mass > body mass
    if (c.titleOpticalMass !== undefined && c.bodyOpticalMass !== undefined) {
      if (c.titleOpticalMass <= c.bodyOpticalMass) {
        violations.push(\`Container \${c.id}: title optical mass (\${c.titleOpticalMass}) must be greater than body optical mass (\${c.bodyOpticalMass}) to maintain Information Architecture.\`);
      }
    }
  }

  return {
    passes: violations.length === 0,
    violations,
  };
}

export interface VisualNoiseConfig {
  backgroundStyles: string[];
  hasCrosshairs?: boolean;
  stackedHeadersCount?: number;
  spacingsPx?: number[];
}

export interface VisualNoiseResult {
  passes: boolean;
  hasLiteralGridWallpaper: boolean;
  passesSpatialQuantum: boolean;
  violations: string[];
}

export function evaluateVisualNoise(config: VisualNoiseConfig): VisualNoiseResult {
  const violations: string[] = [];

  // 1. Literal grid wallpaper detection
  let hasLiteralGridWallpaper = false;
  const gridPatternRegex = /(linear-gradient\([^)]*(1px|2px)[^)]*\)|svg-grid|tech-grid|blueprint-grid)/i;
  for (const bg of config.backgroundStyles) {
    if (gridPatternRegex.test(bg)) {
      hasLiteralGridWallpaper = true;
      violations.push('Literal wallpaper grid lines detected. Swiss grids must remain invisible.');
      break;
    }
  }

  // 2. Technical crosshairs detection
  if (config.hasCrosshairs) {
    violations.push('Decorative technical crosshairs or HUD markers detected.');
  }

  // 3. Redundant title stacking
  if ((config.stackedHeadersCount ?? 0) >= 3) {
    violations.push(\`Redundant title stacking detected: \${config.stackedHeadersCount} consecutive headers without intervening content.\`);
  }

  // 4. Spatial quantum verification
  let passesSpatialQuantum = true;
  if (config.spacingsPx && config.spacingsPx.length > 0) {
    const invalid = config.spacingsPx.filter(px => !isValidSpatialQuantum(px));
    if (invalid.length > 0) {
      passesSpatialQuantum = false;
      violations.push(\`Spatial quantum violation: spacing values [\${invalid.join(', ')}px] are not multiples of 4px.\`);
    }
  }

  return {
    passes: violations.length === 0,
    hasLiteralGridWallpaper,
    passesSpatialQuantum,
    violations,
  };
}

export interface SurfaceCurvatureConfig {
  containerBorderRadiusPx: number;
  isElevatedSurface: boolean;
  borderAlpha: number; // 0.0 to 1.0
  transitionTimingFunction: string;
}

export interface SurfaceCurvatureResult {
  passes: boolean;
  isSquircleConformant: boolean;
  isSpringConformant: boolean;
  violations: string[];
}

export function evaluateSurfaceCurvature(config: SurfaceCurvatureConfig): SurfaceCurvatureResult {
  const violations: string[] = [];

  // 1. Continuous squircle curvature (>= 16px) on elevated surfaces
  let isSquircleConformant = true;
  if (config.isElevatedSurface && config.containerBorderRadiusPx < 16) {
    isSquircleConformant = false;
    violations.push(\`Surface curvature too harsh: expected squircle >= 16px for elevated container, found \${config.containerBorderRadiusPx}px.\`);
  }

  // 2. Soft luminance boundary (borderAlpha <= 0.15) over harsh opaque border
  if (config.isElevatedSurface && config.borderAlpha > 0.15) {
    violations.push(\`Harsh opaque border detected (alpha \${config.borderAlpha}): elevated surfaces require soft luminance boundaries (alpha <= 0.15).\`);
  }

  // 3. Spring physics timing function
  let isSpringConformant = true;
  const timing = config.transitionTimingFunction.toLowerCase();
  if (timing === 'linear' || timing.includes('steps(')) {
    isSpringConformant = false;
    violations.push('Linear transition violates organic spring physics.');
  }

  return {
    passes: violations.length === 0,
    isSquircleConformant,
    isSpringConformant,
    violations,
  };
}

export interface ErgonomicPostureConfig {
  viewportWidthPx: number;
  primaryActionDock: 'bottom-dock' | 'top-nav' | 'inline' | 'floating';
  minTouchTargetPx: number;
  readingMeasureCh: number;
  isSingleColumnFlow: boolean;
}

export interface ErgonomicPostureResult {
  passes: boolean;
  violations: string[];
}

export function evaluateErgonomicPosture(config: ErgonomicPostureConfig): ErgonomicPostureResult {
  const violations: string[] = [];
  const isMobile = config.viewportWidthPx < 768;

  if (isMobile) {
    // 1. Bottom thumb-zone dock on mobile
    if (config.primaryActionDock !== 'bottom-dock') {
      violations.push('Mobile primary action must be bottom-anchored within thumb reach zone.');
    }

    // 2. Minimum touch envelope >= 44px (Apple HIG / WCAG 2.2 AAA)
    const targetEval = evaluateTargetSize(config.minTouchTargetPx, config.minTouchTargetPx);
    if (!targetEval.passesAaa) {
      violations.push(\`Touch target size \${config.minTouchTargetPx}px fails Apple HIG / WCAG 2.2 AAA minimum envelope of 44px.\`);
    }

    // 3. Single-column flow
    if (!config.isSingleColumnFlow) {
      violations.push('Mobile viewport must enforce single-column vertical flow.');
    }
  } else {
    // Desktop:
    const measure = evaluateReadingMeasure(config.readingMeasureCh);
    if (measure.isTooWide || config.readingMeasureCh > 65) {
      violations.push(\`Reading measure \${config.readingMeasureCh}ch exceeds optimal Swiss reading bounds (max 65ch).\`);
    }
  }

  return {
    passes: violations.length === 0,
    violations,
  };
}

export interface SwissSilkAuditSpec {
  name: string;
  viewportWidthPx: number;
  typography: TypographicPurityConfig;
  visualNoise: VisualNoiseConfig;
  surface: SurfaceCurvatureConfig;
  ergonomics: ErgonomicPostureConfig;
  opticalLegibility?: OpticalLegibilityConfig;
  containers?: ContainerHierarchyConfig;
}

export interface SwissSilkAuditResult {
  name: string;
  isCompliant: boolean;
  score: number;
  grade: 'AAA' | 'AA' | 'A' | 'F';
  violations: string[];
  subsystemResults: {
    typography: TypographicPurityResult;
    visualNoise: VisualNoiseResult;
    surface: SurfaceCurvatureResult;
    ergonomics: ErgonomicPostureResult;
    opticalLegibility?: OpticalLegibilityResult;
    containers?: ContainerHierarchyResult;
  };
}

export function auditSwissSilkDoctrine(spec: SwissSilkAuditSpec): SwissSilkAuditResult {
  const typo = evaluateTypographicPurity(spec.typography);
  const noise = evaluateVisualNoise(spec.visualNoise);
  const surface = evaluateSurfaceCurvature(spec.surface);
  const ergo = evaluateErgonomicPosture(spec.ergonomics);
  const optical = spec.opticalLegibility ? evaluateOpticalLegibility(spec.opticalLegibility) : undefined;
  const container = spec.containers ? evaluateContainerHierarchy(spec.containers) : undefined;

  const allViolations = [
    ...typo.violations,
    ...noise.violations,
    ...surface.violations,
    ...ergo.violations,
    ...(optical?.violations ?? []),
    ...(container?.violations ?? []),
  ];

  // Scoring: 100 points, each violation subtracts 10 points
  const rawScore = Math.max(0, 100 - allViolations.length * 10);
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
      typography: typo,
      visualNoise: noise,
      surface,
      ergonomics: ergo,
      opticalLegibility: optical,
      containers: container,
    },
  };
}
`;

// Write test file
const testFilePath = path.join(targetPkgRoot, 'test', 'swiss-silk-doctrine.test.ts');
fs.writeFileSync(testFilePath, testContent, 'utf8');
console.log('Successfully written:', testFilePath);

// Write src file
const srcFilePath = path.join(targetPkgRoot, 'src', 'swiss-silk.ts');
fs.writeFileSync(srcFilePath, srcContent, 'utf8');
console.log('Successfully written:', srcFilePath);
