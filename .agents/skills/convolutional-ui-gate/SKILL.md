---
name: convolutional-ui-gate
description: Multi-scale spatial, container-hierarchy, and optical-mass audit playbook using @intuitui-labs/a11y-gate and Axe-Core for live browser verification.
---

# Convolutional UI Gate Playbook

## 1. Overview
Automates three-tier visual, spatial, and technical compliance testing directly against the running web server (`http://localhost:3000` or production URL).

## 2. Architecture & Tiers
* **Tier 1 (Axe-Core Baseline):** W3C WCAG 2.1 / 2.2 AA technical compliance (landmarks, aria roles, label associations, contrast ratios).
* **Tier 2 (Swiss-Silk Perceptual Gate):** Typographic monogamy (≤ 2 font families), continuous squircle curvature (≥ 16px), soft luminance boundaries (alpha ≤ 0.15), mobile bottom thumb dock, ≥ 44x44px touch targets.
* **Tier 3 (Convolutional Multi-Scale Spatial Engine):**
  * **Macro Gist:** Canvas whitespace ratio (≥ 20%), Swiss reading bounds (55–65ch).
  * **Meso Matrix:** Spatial hierarchy inequality (`Margin_outer >= Gutter_inter >= Padding_intra`).
  * **Micro Clusters:** Gestalt enclosure (`Padding >= ChildGap`), form-group proximity (`Dist(Label, Input) < Dist(Input, Next)`), heading proximity law (`MarginBottom < MarginTop`).
  * **Typographic Micro-Attributes:** Compact heading leading (1.10–1.30), comfortable body leading (1.45–1.65), tracking, and optical mass.

## 3. Execution Commands
To audit live running interfaces:
```bash
# Run the live two-tier / three-tier browser audit
node scripts/audit-live-page.mjs

# Run canonical unit tests in a11y-gate
pnpm --dir C:\projects\packages\a11y-gate test
```

## 4. Remediation Workflow
When an audit fails:
1. **Font soup:** Eliminate auxiliary fonts (e.g. `Space Mono`, `Fraunces`) and standardize on a single neutral sans (`Plus Jakarta Sans`).
2. **Ghost text:** Upgrade font weights from 300/400 to ≥ 500 for labels, buttons, and captions.
3. **Harsh boxes:** Apply `rounded-2xl` / `rounded-3xl` (≥ 16px squircle) and translucent borders (`border-white/10`).
4. **Mobile friction:** Anchor primary progression actions to `fixed bottom-0` within the thumb zone.
