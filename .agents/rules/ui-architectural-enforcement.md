# UI Architectural & Perceptual Gate Invariants

1. **Never Validate UI on Static Tokens Alone:**
   - Static design token checks and specification objects do not prove a UI passes.
   - Any claim of visual or accessibility compliance MUST be verified by querying the live running application DOM via Puppeteer/browser automation to extract computed styles (`window.getComputedStyle`).

2. **The Three-Tier Verification Invariant:**
   All production interfaces must pass three distinct verification tiers:
   - **Tier 1 (Technical Baseline):** Industry-standard Axe-Core (W3C WCAG 2.1/2.2 AA).
   - **Tier 2 (Perceptual Elegance):** Typographic monogamy (≤ 2 font families), continuous squircle curvature (≥ 16px), soft luminance boundaries (alpha ≤ 0.15), and mobile bottom-docked thumb zones.
   - **Tier 3 (Convolutional Multi-Scale Spatial):** Macro canvas gist, Inter-container spatial inequality, Intra-container Gestalt enclosure (Padding ≥ Child Gap), and form-group proximity.

3. **Anti-Ghost-Text & Optical Weight Floors:**
   - Body copy MUST have font-weight ≥ 400 and APCA Lc ≥ 75.
   - Interactive controls (buttons, inputs, labels) MUST have font-weight ≥ 500 and APCA Lc ≥ 65.
   - Headings MUST have font-weight ≥ 600 and compact leading (1.10–1.30).
   - Text < 14px MUST have font-weight ≥ 500 to prevent optical stroke collapse.

4. **Enforce-First Execution Sequence:**
   - Do NOT edit UI code immediately when addressing visual or design issues.
   - Formulate the mathematical constraints, implement/update the unit test suite in `@intuitui-labs/a11y-gate`, build and link the package, prove live failure against the running app, and only then refactor UI components.
