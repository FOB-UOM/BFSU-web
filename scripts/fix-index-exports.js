import fs from 'node:fs';

const indexPath = 'C:\\projects\\packages\\a11y-gate\\src\\index.ts';

const indexCleanSrc = `/**
 * @intuitui-labs/a11y-gate
 * Mathematical accessibility, APCA contrast, Color Vision Deficiency (CVD) simulation,
 * spatial harmony, tactile motion architecture, mobile visual audits, WCAG 3 candidate models,
 * multi-scale convolutional layout, cognitive saliency, and platform-specific validation.
 */

export * from './token-types.js';
export * from './contrast-math.js';
export * from './cvd-simulator.js';
export * from './spatial-math.js';
export * from './motion-tactile.js';
export * from './mobile-audit.js';
export * from './platform-audit.js';
export * from './test-runner.js';
export * from './wcag3.js';
export * from './mobile/index.js';

export * from './swiss-silk.js';
export * from './axe-baseline.js';
export * from './convolutional-spatial.js';
export * from './standards-matrix.js';
export * from './cognitive-saliency.js';

// Creative cognition additions
export {
  auditCvdDualEncoding,
  evaluateCognitiveEntropy,
  type CvdStateSpec,
  type CvdDualEncodingResult,
  type ViewportEntropySpec,
  type CognitiveEntropyResult,
} from './creative-cognition.js';
`;

fs.writeFileSync(indexPath, indexCleanSrc, 'utf8');
console.log('Updated index.ts with clean explicit exports.');
