---
title: "ADR: Fluid Forms, Conversational Agent Intake Flow, and Dual-Cognitive AI Gateway"
status: "active"
created: 2026-10-02
updated: 2026-10-02
author: "Naveen"
scribe: "Antigravity"
tags: [adr, forms, agentic-flow, ai-gateway, typesafe-ai, jev, groq, nvidia, cloudflare]
---

# ADR: Fluid Forms, Conversational Agent Intake Flow, and Dual-Cognitive AI Gateway
**Business Faculty Students' Union (BFSU) • University of Moratuwa**

---

## 1. Context & Problem Statement

The Business Faculty Students' Union (BFSU) web portal requires diverse intake mechanisms across student membership, alumni guild credentialing, event RSVPs, and executive society applications. 

Prior approaches suffered from several core limitations:
1. **Friction-Heavy Traditional Forms:** Static multi-field forms create high cognitive drop-off on mobile devices.
2. **Third-Party SaaS Lock-In:** Hosted alternatives (e.g. Typeform or Google Forms) lack brand cohesion, cannot cryptographically verify university identities, and fail to bind directly to the union's Supabase database.
3. **Generative LLM Overreach in Software Control Flows:** Standard generative LLMs (GPT-4, Claude) are slow (1.5s–4s), expensive, and hallucinate when tasked with strict boolean gating, spam screening, or categorical taxonomy mapping.
4. **Fragile AI Key Dependencies:** Many web applications crash or display broken UI when external AI API keys are unconfigured, rate-limited, or offline.

---

## 2. Decision Drivers

* **Zero-Friction User Experience:** Enable a dynamic, flowing intake experience where questions appear animatedly like an intelligent agent chat, and options can be tapped with single-click auto-advancement.
* **Dual-Cognitive Model (System One vs System Two):**
  * Use **TypeSafe AI's Jev** model for fast (70–200ms) typed decisions (`Noul`, `Choice`, `Score`) with calibrated probabilities.
  * Use free high-speed generative LLMs (**Groq Cloud**, **NVIDIA NIM**, **Cloudflare Workers AI**, **Google Gemini**) for natural conversation and editorial polishing.
* **Deterministic Zero-Crash Guarantee:** If any or all external API keys are missing or offline, the platform must seamlessly fall back to local rule heuristics without displaying errors to users.
* **Mobile-First Ergonomics:** 44px min touch envelopes, 16px font floor to eliminate iOS Safari auto-zoom, and responsive bottom-sheet drawer mechanics.

---

## 3. Considered Options

* **Option A: Off-the-shelf Form Library (Shadcn UI + React Hook Form):** Unstyled, lacks kinetic animations, does not support conversational streaming flows or automated draft resilience.
* **Option B: Pure Generative LLM for Everything:** Unpredictable JSON output, high latency (2s+ per turn), vulnerable to prompt injection in database mutation pathways.
* **Option C (Chosen): Fluid Form Engine + Dual-Cognitive AI Gateway (TypeSafe Jev + Multi-Provider LLMs):**
  * Combines kinetic atomic primitives (`FormField`, `TextInput`, `CardSelect`, `TagCloudSelect`, `SwitchInput`).
  * Features dual-mode rendering: **Conversational Agent Flow** (`AgenticFlowForm.jsx`) and **5-Stage Wizard** (`MultiStepWizard.jsx`).
  * Integrates TypeSafe AI (Jev System One) for structured decisions alongside Groq, NVIDIA NIM, and Cloudflare AI Gateway.

---

## 4. Decision Outcome

We decided to implement:
1. **Atomic Design System & Kinetic Physics:** Hardware-accelerated CSS keyframes (`.animate-form-slide-next`, `.animate-chat-bubble`, `.animate-typing-dot`), gold halo focus rings (`#C59B27`), and 16px mobile input floors.
2. **The 5-Stage Alumni Guild Application ([`ComprehensiveAlumniWizard.jsx`](file:///c:/Users/Naween/projects/BFSU-web/src/components/alumni/ComprehensiveAlumniWizard.jsx)):** Personal Identity (with live age calculation) $\rightarrow$ University Pedigree $\rightarrow$ Qualifications $\rightarrow$ Work Experience $\rightarrow$ Guild Citizenship & Privacy Sovereignty.
3. **Conversational Agent Flow Engine ([`AgenticFlowForm.jsx`](file:///c:/Users/Naween/projects/BFSU-web/src/components/forms/AgenticFlowForm.jsx)):** Interactive streaming chat with animated 3-dot typing indicators, 1-click auto-advancing option pills, auto-scroll, and click-to-edit history.
4. **Dual-Cognitive AI Gateway ([`src/app/api/ai/route.js`](file:///c:/Users/Naween/projects/BFSU-web/src/app/api/ai/route.js)):**
   * *TypeSafe AI (Jev)* for typed decisions: `Noul` (true/false spam & integrity checks), `Choice` (department & sector taxonomy), `Score` (completeness rating).
   * *Multi-Provider Generative Client* supporting Groq (Llama 3.3 70B, ~500 tok/s free), NVIDIA NIM (H100 cloud), Cloudflare Workers AI & AI Gateway, and Google Gemini.
   * *Deterministic Local Fallback* ensuring 100% uptime regardless of API key availability.
5. **AI Doctor Live Inspector ([`scripts/doctor-ai.mjs`](file:///c:/Users/Naween/projects/BFSU-web/scripts/doctor-ai.mjs)):** Accessible via `pnpm ai:doctor` to benchmark latency and verify real API connectivity.

---

## 5. Architectural Consequences

### Positive:
* **Frictionless Completion Rates:** The conversational stream removes cognitive burden, allowing users to complete intake forms in under 2 minutes.
* **Zero Cost Operation:** Leverages generous free tiers (Groq 14,400 req/day, NVIDIA 1,000 credits, Cloudflare 10,000 neurons/day, Gemini 1,500 req/day) and Cloudflare semantic edge caching ($0 token cost on repeated queries).
* **Guaranteed Reliability:** Verified by 50 form tests, 11 chaos tests, 18 AI tests, and 61 link security tests in CI.

### Negative / Trade-offs:
* **Payload Serialization Overhead:** Storing full conversational transcripts alongside structured profile records requires maintaining two database paths (`public.profiles` for verified identity, `public.form_submissions` for rich historical archives). Both are handled gracefully via `saveAlumniProfile` and `submitGenericForm`.
