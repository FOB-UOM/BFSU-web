---
title: "Architecture: AI Gateway, TypeSafe AI (Jev), and LLM Orchestration"
status: "active"
created: 2026-10-02
updated: 2026-10-02
author: "Naveen"
scribe: "Antigravity"
tags: [ai, typesafe-ai, jev, llm, groq, nvidia, cloudflare, gateway]
---

# Architecture: AI Gateway, TypeSafe AI (Jev), and LLM Orchestration
**Business Faculty Students' Union (BFSU) • University of Moratuwa**

---

## 1. Executive Summary

The **BFSU AI Gateway** is a resilient, multi-provider inference and classification architecture designed to power the next generation of university student union web portals. 

Rather than treating AI as a monolithic chat interface, the platform enforces a **Dual-Cognitive Model**:
1. **System One (Structured Decisions & Guardrails):** Powered by **TypeSafe AI's Jev** model, returning calibrated, type-safe classifications (`Noul`, `Choice`, `Score`) with sub-100ms latency.
2. **System Two (Generative Dialogue & Editorial Synthesis):** Powered by ultra-fast, zero-cost generative LLMs (**Groq Cloud**, **NVIDIA NIM**, **Cloudflare Workers AI**, **Google Gemini**, and **OpenRouter**), complete with prompt sanitization, edge semantic caching, and a 100% deterministic local fallback guarantee.

---

## 2. System Blueprint

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                APPLICATION LAYER                                      │
│               (AgenticFlowForm • ComprehensiveAlumniWizard • useAiAssistant)           │
└─────────────────────────────────────────┬──────────────────────────────────────────────┘
                                          │
                         POST /api/ai Gateway (Next.js Server)
                         ├─ Sanitization & Anti-XSS Excision
                         ├─ Action Router: [classify | chat | polish_bio]
                         └─ Rate Limiting & Safe Error Boundaries
                                          │
          ┌───────────────────────────────┴───────────────────────────────┐
          │                                                               │
┌─────────▼───────────────────────────┐         ┌─────────────────────────▼───────────────────────────┐
│       SYSTEM ONE: STRUCTURED        │         │              SYSTEM TWO: GENERATIVE                 │
│      DECISION ENGINE (Jev)          │         │             MULTI-PROVIDER CLIENT                   │
│  ├─ Noul (Boolean gates / Spam)     │         │  ├─ Groq Cloud (Llama 3.3 70B, ~500 tok/s free)     │
│  ├─ Choice (Dept / Sector taxonomy) │         │  ├─ NVIDIA NIM (H100 Cloud, 1,000 free credits)     │
│  ├─ Score (Profile completeness)    │         │  ├─ Cloudflare Workers AI (10,000 free neurons/day) │
│  └─ Calibrated Probability Values   │         │  ├─ Google Gemini (2.0 Flash, 15 RPM free)          │
│                                     │         │  ├─ OpenRouter (Free open-source models)            │
│  Fallback: Local Heuristic Engine   │         │  └─ Fallback: Deterministic Rule Synthesizer        │
└─────────────────────────────────────┘         └─────────────────────────┬───────────────────────────┘
                                                                          │
                                                        ┌─────────────────▼─────────────────┐
                                                        │      CLOUDFLARE AI GATEWAY        │
                                                        │   (Free Semantic Edge Caching)    │
                                                        │   Cache Hits: <10ms latency, $0   │
                                                        └───────────────────────────────────┘
```

---

## 3. System One: TypeSafe AI (Jev Model)

Founded by OpenAI RLHF co-inventor Diogo Almeida, **TypeSafe AI** created **Jev**, a model built specifically for software control flows rather than conversational text generation.

### Why Jev Over Standard Generative LLMs?
* **Zero Hallucination:** Jev does not generate free prose. It evaluates an input context and selects exclusively from pre-defined, typed schemas.
* **Calibrated Confidence:** Every decision includes a numerical confidence value (`0.00` to `1.00`), allowing application logic to enforce strict risk thresholds (e.g. reject submissions if confidence `< 0.70`).
* **Ultra-Low Latency:** Typical decision latency is **70ms–200ms**, compared to 1,500ms–4,000ms for traditional multi-turn generative models.

### API Contract (`POST https://api.typesafe.ai/v1/systemone`)

```json
{
  "model": "jev-latest",
  "state": "Senior Quantitative Analyst at London Stock Exchange Group. BSc Hons in Decision Sciences, Batch '20.",
  "questions": {
    "is_alumni_verified": {
      "type": "noul",
      "instructions": "Is this a verified alumni profile?"
    },
    "faculty_department": {
      "type": "choice",
      "instructions": "Which faculty department is most relevant?",
      "criteria": {
        "decision_sciences": "Quantitative Finance, Econometrics, Analytics, Decision Sciences",
        "industrial_management": "Supply Chain, Operations, Manufacturing, ERP",
        "information_technology": "Software Engineering, Computing, Cloud Architecture"
      }
    },
    "seniority_rating": {
      "type": "score",
      "instructions": "Rate career seniority from 1 to 5"
    }
  }
}
```

### Supported Jev Question Types

| Type | Return Value | Usage in BFSU Portal |
| :--- | :--- | :--- |
| **`noul`** | `boolean` (`true` \| `false`) | Form integrity verification, anti-spam gate, mentorship eligibility. |
| **`choice`** | `string` (key from `criteria`) | Automatically categorizes free-form job titles into official departments and industry sectors. |
| **`score`** | `number` (calibrated scale) | Alumni profile completeness score (1–5) for directory badge ranking. |

---

## 4. System Two: Multi-Provider Generative LLM Engine

Implemented in [`src/lib/ai/llmClient.js`](file:///c:/Users/Naween/projects/BFSU-web/src/lib/ai/llmClient.js), the generative client provides dynamic prompt personalization and editorial bio polishing.

### Provider Matrix & Free Quotas

| Provider | Free Quota | Primary Model | Hardware / Platform | Key Strengths |
| :--- | :--- | :--- | :--- | :--- |
| **Groq Cloud** | **14,400 req/day free** (30 RPM) | `llama-3.3-70b-versatile` | Custom LPU (Language Processing Unit) | **~500 tokens/sec**. Instant response ideal for conversational chat forms. |
| **NVIDIA NIM** | **1,000 free credits** on sign-up | `meta/llama-3.3-70b-instruct` | NVIDIA H100 / DGX Cloud | Heavy reasoning and massive model capability. |
| **Cloudflare Workers AI** | **10,000 neurons/day free** | `@cf/meta/llama-3.3-70b-instruct` | Cloudflare Global Edge GPUs | Direct binding to the union's Cloudflare infrastructure. |
| **Google Gemini** | **1,500 req/day free** (15 RPM) | `gemini-2.0-flash` | Google TPU v5e | 1M token context, high reasoning quality. |
| **OpenRouter** | Free on all `:free` models | `meta-llama/llama-3.3-70b-instruct:free` | Aggregated Multi-Cloud | Universal open-source fallback. |

### Automatic Failover Resolution Order
[`src/lib/ai/aiConfig.js`](file:///c:/Users/Naween/projects/BFSU-web/src/lib/ai/aiConfig.js) selects the active provider dynamically:
```text
Groq Cloud ──> NVIDIA NIM ──> Cloudflare Workers AI ──> Google Gemini ──> OpenRouter ──> Local Deterministic Fallback
```

---

## 5. Cloudflare AI Gateway & Semantic Edge Caching

When `CLOUDFLARE_AI_GATEWAY` is configured, all requests to upstream providers (e.g. Groq) are routed through Cloudflare's universal proxy:
`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_slug}/{provider}`

### Key Advantages:
1. **Semantic Response Caching:** Cloudflare caches identical or semantically similar prompts at the edge. Cache hits return in **<10ms at $0 cost**, consuming zero upstream API quota.
2. **Unified Observability:** Real-time visibility into token usage, latency distributions, and cost per request.
3. **Automatic Retries:** Seamlessly retries on upstream 5xx errors or transient network dropouts.

---

## 6. Security & Prompt Injection Defense

All user inputs entering the AI gateway pass through `sanitizePromptInput`:
* **Script & Style Block Excision:** Removes `<script>` and `<style>` blocks and their interior contents.
* **Tag Stripping:** Strips all raw HTML tags (`<...>` vectors).
* **Role Boundary Enforcement:** Explicit system prompts isolate user text within clear delimitation markers, preventing unauthorized instruction hijacking.

---

## 7. Operator Runbook: Setting Up Keys & Live Diagnostics

### Step 1: Add Free API Keys to `.env.local`
Obtain zero-cost keys from any of the following providers:
* **Groq Cloud:** [console.groq.com/keys](https://console.groq.com/keys)
* **NVIDIA NIM:** [build.nvidia.com](https://build.nvidia.com)
* **Google Gemini:** [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
* **TypeSafe AI:** [typesafe.ai](https://typesafe.ai)

### Step 2: Run the AI Doctor Inspector
Execute the built-in diagnostic tool to benchmark latency and verify live connectivity:

```powershell
pnpm ai:doctor
```

### Sample Output:
```text
================================================================
   BFSU AI GATEWAY - LIVE HEALTH & LATENCY INSPECTOR
================================================================

Active Primary Generative Provider: [ GROQ ]
TypeSafe AI (Jev) Configured:       [ YES (Live Key) ]
Cloudflare AI Gateway Active:       [ YES (Semantic Edge Cache) ]

--- PROVIDER DETAILED STATUS ---
⚡ Testing Groq Cloud (~500 tokens/s)... ✅ LIVE (142ms) [Model: llama-3.3-70b-versatile]
🟢 Testing NVIDIA NIM (H100 Cloud)...   ⚪ Not configured
🔷 Testing Google Gemini 2.0 Flash...   ⚪ Not configured
🛡️ Testing TypeSafe AI (Jev)...         ✅ LIVE (88ms) [Model: jev-latest]

--- LIVE PIPELINE DRILL (BIO POLISHER) ---
Running bio polish pipeline... Completed in 195ms!
```
