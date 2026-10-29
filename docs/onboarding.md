---
title: "Developer Onboarding & Contributor Handbook"
status: "active"
created: 2026-09-24
updated: 2026-10-02
author: "Naveen"
scribe: "Antigravity"
tags: [onboarding, getting-started, handbook, developer-experience]
---

# Developer Onboarding & Contributor Handbook

Welcome to the **BFSU-web** engineering ecosystem! This portal powers the official digital sovereign infrastructure for the **Business Faculty Students' Union (BFSU)**, Faculty of Business, University of Moratuwa.

This handbook will take you from a fresh `git clone` to a fully verified local development environment in under 5 minutes.

---

## 1. System Architecture at a Glance

The portal combines modern web engineering with resilient offline and edge capabilities:

```mermaid
graph LR
    Client[Next.js 16 Web App] --> Forms[Fluid Form Engine & Agentic Flows]
    Client --> AIGateway[Dual-Cognitive AI Gateway]
    Client --> Edge[Cloudflare DNS & Edge Caching]
    Client --> DB[Supabase PostgreSQL & GoTrue Auth]
    AIGateway --> Jev[TypeSafe AI / Jev System One]
    AIGateway --> LLMs[Groq / NVIDIA / Cloudflare / Gemini]
```

* **Frontend Framework**: Next.js 16 (App Router + Turbopack)
* **Styling & Theming**: Tailwind CSS with collegiate Gold (`#C59B27`) and dark Midnight Obsidian (`#0C1017`)
* **Forms Engine**: Custom Fluid Form Engine (`src/components/forms/`) with 16px iOS zoom-immune inputs and 44px touch targets
* **Database & Auth**: Supabase PostgreSQL with directory-scoped migrations
* **AI Intelligence**: TypeSafe AI (Jev System One) for sub-100ms decisions + multi-provider generative fallback cascade (Groq, NVIDIA NIM, Cloudflare Workers AI, Google Gemini)

---

## 2. Prerequisites & Quickstart (5 Minutes)

### Prerequisites
* **Node.js**: $\ge 20.x$ or $22.x$
* **pnpm**: $12.x$ (Install via `npm install -g pnpm` if needed)
* *(Optional)* [mise](https://mise.jdx.dev) for automated environment tool versions

### Step 1: Clone & Install Dependencies
```bash
git clone https://github.com/FOB-UOM/BFSU-web.git
cd BFSU-web
pnpm install
```

> [!WARNING]
> Always use `pnpm`. Do **NOT** use `npm install` or `yarn install`, as that will generate conflicting lockfiles.

### Step 2: Configure Local Environment
```bash
cp .env.example .env.local
```
The application comes pre-configured with robust deterministic local fallbacks. It will run locally out of the box even before remote database or AI API keys are populated.

### Step 3: Start the Development Server
```bash
pnpm dev
```
Open your browser at:
👉 **`http://localhost:3000`**

Fast Refresh is enabled. Changes saved in `src/` will instantly update in your browser.

---

## 3. Master Developer Commands

| Command | Purpose |
| :--- | :--- |
| `pnpm dev` | Start local development server with Turbopack |
| `pnpm build` | Compile the full production bundle (53 routes) |
| `pnpm start` | Run compiled production build locally |
| `pnpm typecheck` | Run TypeScript strict mode type checker (0 errors expected) |
| `pnpm ai:doctor` | Run live health inspector & benchmark for AI keys |

### Directory-Scoped Multi-Account Tools
To avoid clobbering personal workstation credentials in `AppData`, use our scoped helpers:
| Command | Purpose |
| :--- | :--- |
| `pnpm login:bfsu` | Interactive status dashboard & isolated login menu |
| `pnpm login:cf` | Authenticate Cloudflare isolated to `./.wrangler/` |
| `pnpm login:vercel` | Authenticate Vercel isolated to `./.vercel/` |
| `pnpm login:supabase` | Verify/link Supabase via `SUPABASE_ACCESS_TOKEN` |
| `pnpm git:profile` | Set local Git identity (`BFSU Admin <info@bfsu-uom.lk>`) |
| `pnpm dns:status` | Check live Cloudflare DNS status via scoped API |

---

## 4. Verification & Quality Gates

Before pushing code or submitting pull requests, run our automated verification suites:

```powershell
# PowerShell with UTF-8 encoding
powershell -NoProfile -Command "[Console]::OutputEncoding = [System.Text.Encoding]::UTF8; pnpm test"
```

### Individual Test Suites
* **`pnpm test:forms`**: 50 tests asserting 16px mobile input floors, dynamic step progression, and validation rules.
* **`pnpm test:chaos`**: 11 resilience tests covering corrupted `localStorage`, storage quota overflows, and offline network recovery.
* **`pnpm test:ai`**: 18 tests for Jev System One serialization, provider cascades, and bio polisher heuristics.
* **`pnpm test:links`**: 61 tests validating outbound security (`rel="noopener noreferrer"`) and internal routing anchors.
* **`pnpm test:a11y`**: `@intuitui-labs/a11y-gate` automated WCAG 2.2 AAA & APCA color contrast and 44x44px touch envelope validation.
* **`pnpm typecheck`**: TypeScript compiler verification.

---

## 5. Setting Up Free AI API Keys

The portal includes an optional AI-assisted experience (e.g. conversational form intake, "✨ Polish with AI" bio enhancer, and departmental intake classification).

1. Obtain free developer keys:
   * **Groq Cloud** (~500 tok/s free): [console.groq.com/keys](https://console.groq.com/keys)
   * **NVIDIA NIM** (1,000 free H100 credits): [build.nvidia.com](https://build.nvidia.com)
   * **Cloudflare Workers AI** (10,000 free neurons/day): [dash.cloudflare.com](https://dash.cloudflare.com)
   * **Google Gemini** (1,500 req/day free): [aistudio.google.com/apikey](https://aistudio.google.com/apikey)
   * **TypeSafe AI / Jev** (System One fast classifier): [typesafe.ai](https://typesafe.ai)
2. Add them to `.env.local`.
3. Benchmark and verify your keys:
   ```powershell
   powershell -NoProfile -Command "[Console]::OutputEncoding = [System.Text.Encoding]::UTF8; pnpm ai:doctor"
   ```
4. Read the detailed runbook at [`docs/infra/ai-gateway-runbook.md`](file:///c:/Users/Naween/projects/BFSU-web/docs/infra/ai-gateway-runbook.md).

---

## 6. Directory Structure

```text
BFSU-web/
├── .agents/skills/            # Agentic skills (Cloudflare, SEO, GEO schema)
├── docs/                      # Complete platform documentation & SOPs
│   ├── Core/                  # Engine guides & UI doctrine
│   ├── architecture/          # Architectural specifications & ERDs
│   ├── decisions/             # Architecture Decision Records (ADRs)
│   ├── infra/                 # AI runbooks, deployment guides, DNS zones
│   └── workflow/              # Verification suites, release gates
├── scripts/                   # CLI utilities (doctor-ai, login-bfsu, cf-dns-manager)
├── src/
│   ├── app/                   # Next.js 16 App Router pages & API routes
│   │   ├── api/ai/route.js    # AI Gateway endpoint
│   │   └── alumni/register/   # Dedicated Alumni Registration route
│   ├── components/
│   │   ├── alumni/            # 5-Stage Wizard & Conversational Agent Flow
│   │   └── forms/             # Kinetic form primitives & MultiStepWizard
│   ├── hooks/                 # React hooks (useFormDraft, useOfflineDraftSync)
│   └── lib/ai/                # AI clients (jevClient, llmClient, aiConfig)
└── supabase/migrations/       # Database SQL schema migrations
```

---

## 7. Contributor Doctrine & Coding Standards

1. **Mobile Ergonomics**: Every form input must have a base font size of $\ge 16\text{px}$ (`text-base sm:text-sm`) to prevent iOS Safari auto-zooming.
2. **Touch Targets**: All interactive elements must satisfy a minimum $44 \times 44\text{px}$ touch envelope.
3. **PowerShell UTF-8**: When executing shell commands on Windows, always ensure UTF-8 console output encoding.
4. **Zero-Breakage Guarantee**: Never write code that throws unhandled errors if external network or API keys fail; always supply deterministic local fallbacks.
5. **Documentation SOP**: Whenever you introduce a new feature or architectural pattern, update `docs/INDEX.md` and follow the guidelines in [`docs/docs-sop.md`](file:///c:/Users/Naween/projects/BFSU-web/docs/docs-sop.md).
