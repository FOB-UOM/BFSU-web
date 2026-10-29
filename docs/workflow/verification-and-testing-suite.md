---
title: "Quality Engineering & Verification Testing Suite"
status: "active"
created: 2026-10-02
updated: 2026-10-02
author: "Naveen"
scribe: "Antigravity"
tags: [testing, quality-assurance, vitest, chaos-engineering, a11y, verification]
---

# Quality Engineering & Verification Testing Suite

The BFSU web platform enforces a **6-Tier Verification Pyramid** to ensure zero regressions, resilience under adverse conditions (offline, corrupted local storage, API rate limits), and strict compliance with WCAG 2.2 AAA accessibility standards.

---

## 1. The 6-Tier Verification Pyramid

```mermaid
graph TD
    Tier1["Tier 1: Type Safety & Compilation (pnpm typecheck, pnpm build)"]
    Tier2["Tier 2: Accessibility & Touch Gate (pnpm test:a11y)"]
    Tier3["Tier 3: Link Integrity & External Routing (pnpm test:links)"]
    Tier4["Tier 4: Form Engine & Primitives (pnpm test:forms)"]
    Tier5["Tier 5: Chaos & Storage Resilience (pnpm test:chaos)"]
    Tier6["Tier 6: AI Gateway & Provider Cascades (pnpm test:ai)"]

    Tier1 --> Tier2
    Tier2 --> Tier3
    Tier3 --> Tier4
    Tier4 --> Tier5
    Tier5 --> Tier6
```

---

## 2. Test Suites Overview

| Command | Tests | Target Scope | Critical Invariant Tested |
| :--- | :--- | :--- | :--- |
| `pnpm test:forms` | **50** | `src/components/forms/` | Inputs adhere to 16px iOS floor, validation triggers, card select shortcuts work |
| `pnpm test:chaos` | **11** | `src/hooks/useFormDraft.js` | Malformed JSON in localStorage, quota overflow, and offline sync do not crash app |
| `pnpm test:ai` | **18** | `src/lib/ai/`, `src/app/api/ai/` | Jev System One parsing, provider fallback cascade, local polisher synthesis |
| `pnpm test:links` | **61** | `src/`, `components/` | All external links have `rel="noopener noreferrer"` and target `_blank` |
| `pnpm test:a11y` | **8+** | Design Tokens & Envelopes | `@intuitui-labs/a11y-gate` enforces WCAG 2.2 AAA / APCA contrast & 44px targets |
| `pnpm typecheck` | — | TypeScript Compiler | Strict mode zero compilation errors across entire repo |
| `pnpm build` | 53 routes | Next.js Turbopack | Complete static and server rendering builds cleanly |

---

## 3. Detailed Test Suite Specifications

### A. Form Engine Suite (`pnpm test:forms`)
Tests all atomic form primitives in `src/components/forms/primitives/`:
* **`FormField.test.jsx`**: Validates required asterisks, helper text rendering, and aria-describedby linkage.
* **`TextInput.test.jsx`**: Asserts 16px font floor (`text-base sm:text-sm`), clear button functionality, and icon placement.
* **`CardSelect.test.jsx`**: Tests visual card selection, radio group semantics, and numeric hotkey triggers (`[1]`, `[2]`).
* **`TagCloudSelect.test.jsx`**: Tests chip toggling, max selection caps, and keyboard focus.
* **`DatePicker.test.jsx`**: Validates date parsing, age badge computation, and boundary constraints.
* **`MultiStepWizard.test.jsx`**: Tests step progression, directional slide classes, and draft serialization.

### B. Chaos & Resilience Suite (`pnpm test:chaos`)
Validates application stability under chaotic user and browser conditions:
* **Corrupted LocalStorage**: Injects random bytes or broken JSON strings into draft storage keys; verifies the engine logs a warning, falls back cleanly to empty state, and does not crash the page.
* **Quota Exceeded Error**: Simulates `DOMException: QuotaExceededError`; asserts that form continues functioning in memory with a soft notification.
* **Rapid Multi-Click Spam**: Simulates 100 rapid clicks on submission buttons within 10ms; verifies debouncing prevents duplicate API payloads.
* **Offline Network Race Conditions**: Simulates sudden loss of network connectivity during draft sync.

### C. AI Gateway & Provider Suite (`pnpm test:ai`)
Validates the AI orchestration and deterministic failover engines:
* **TypeSafe AI (Jev)**: Tests `noul`, `choice`, and `score` serialization; verifies that if the API key is missing, `jevClient.js` falls back to the deterministic local classifier.
* **Multi-Provider Fallback Cascade**: Simulates failure of Groq Cloud $\rightarrow$ NVIDIA NIM $\rightarrow$ Cloudflare Workers AI $\rightarrow$ Gemini $\rightarrow$ Local fallback. Verifies that the client never throws unhandled rejections to the frontend.
* **Bio Polisher Engine**: Verifies prompt formatting, academic tone alignment, and output length constraints.

### D. Link Integrity & Security Gate (`pnpm test:links`)
Scans all JSX/HTML anchors across the codebase:
* Verifies all external outbound links (e.g. `https://uom.lk`, social links, LinkedIn) include `rel="noopener noreferrer"`.
* Flags any unencrypted HTTP links pointing to sensitive domains.
* Validates that all internal routing links resolve to recognized Next.js app routes.

### E. Accessibility & Touch Gate (`pnpm test:a11y`)
Executes the Intuit UI Labs A11y Gate (`@intuitui-labs/a11y-gate`):
* Audits all active color pairs against APCA (Accessible Perceptual Contrast Algorithm) and WCAG 2.2 AAA thresholds.
* Verifies interactive button envelopes satisfy minimum $44 \times 44\text{px}$ touch targets.
* Validates screen reader attributes (`aria-expanded`, `aria-controls`, `aria-live`).

---

## 4. Execution Guidelines (PowerShell & CI)

### User Rule: PowerShell Encoding
Always run test and build commands in PowerShell with UTF-8 encoding configured:

```powershell
# Run entire test suite
powershell -NoProfile -Command "[Console]::OutputEncoding = [System.Text.Encoding]::UTF8; pnpm test"

# Run individual verification suites
powershell -NoProfile -Command "[Console]::OutputEncoding = [System.Text.Encoding]::UTF8; pnpm test:forms"
powershell -NoProfile -Command "[Console]::OutputEncoding = [System.Text.Encoding]::UTF8; pnpm test:chaos"
powershell -NoProfile -Command "[Console]::OutputEncoding = [System.Text.Encoding]::UTF8; pnpm test:ai"
powershell -NoProfile -Command "[Console]::OutputEncoding = [System.Text.Encoding]::UTF8; pnpm test:a11y"
powershell -NoProfile -Command "[Console]::OutputEncoding = [System.Text.Encoding]::UTF8; pnpm test:links"

# Run Typecheck & Diagnostics
powershell -NoProfile -Command "[Console]::OutputEncoding = [System.Text.Encoding]::UTF8; pnpm typecheck"
powershell -NoProfile -Command "[Console]::OutputEncoding = [System.Text.Encoding]::UTF8; pnpm ai:doctor"
```

---

## 5. Pre-Release Quality Gate Checklist

Before pushing any PR or deploying to production, run this one-liner verification gate:

```powershell
powershell -NoProfile -Command "[Console]::OutputEncoding = [System.Text.Encoding]::UTF8; pnpm test && pnpm typecheck && pnpm build"
```

All 6 test tiers, TypeScript compilation, and 53 route builds must pass cleanly.
