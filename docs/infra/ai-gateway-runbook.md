---
title: "AI Gateway & Multi-Provider Runbook"
status: "active"
created: 2026-10-02
updated: 2026-10-02
author: "Naveen"
scribe: "Antigravity"
tags: [ai-gateway, typesafe-ai, jev, groq, nvidia-nim, cloudflare, gemini, runbook]
---

# AI Gateway & Multi-Provider Runbook

This runbook is the definitive operational and engineering guide for the BFSU AI Gateway. It explains how to obtain free API keys, configure environment variables, execute live diagnostic benchmarks with `pnpm ai:doctor`, and consume AI services across the platform with zero cost and 100% uptime resilience.

---

## 1. Dual-Cognitive Architecture

The BFSU web portal separates intelligence into two distinct cognitive layers:

```mermaid
graph TD
    User[User / Alumni Form] --> Gateway[Unified API Gateway: POST /api/ai]
    
    subgraph "System One: Fast & Deterministic (70-200ms)"
        Gateway -->|Structured Decisions / Spam Gate| Jev[TypeSafe AI / Jev Client]
        Jev -->|Live API| JevAPI[api.typesafe.ai/v1/systemone]
        Jev -->|Fallback| JevLocal[Deterministic Local Rule Classifier]
    end
    
    subgraph "System Two: Generative & Reasoning (300-1500ms)"
        Gateway -->|Bio Polish / Conversational Chat| LLM[Multi-Provider LLM Client]
        LLM --> Provider1[Groq Cloud: Llama 3.3 70B]
        LLM --> Provider2[NVIDIA NIM: Llama 3.1 70B Instruct]
        LLM --> Provider3[Cloudflare Workers AI: Llama 3.1 8B]
        LLM --> Provider4[Google Gemini: 2.0 Flash]
        LLM --> Provider5[OpenRouter: Unified Aggregator]
        LLM -->|All Down / No Keys| LLMLocal[Local Academic Bio Polisher Engine]
    end
```

---

## 2. Free API Key Acquisition Guide

All supported providers offer robust, zero-cost developer tiers. Follow these direct steps to obtain your keys:

### A. Groq Cloud (Recommended Primary Generative Provider)
* **Website**: [console.groq.com/keys](https://console.groq.com/keys)
* **Hardware**: Groq LPUs (Tensor Streaming Processors) running at ~500 tokens/second.
* **Default Model**: `openai/gpt-oss-120b` (or `qwen/qwen3.8-27b`)
* **Free Quota**: 14,400 requests/day, 30 requests/minute, zero credit card required.
* **Steps**:
  1. Sign in with GitHub or Google.
  2. Navigate to **API Keys** > **Create API Key**.
  3. Name it `bfsu-web-dev` and copy the key (starts with `gsk_...`).
  4. Paste into `.env.local`: `GROQ_API_KEY="gsk_..."` and `GROQ_MODEL="openai/gpt-oss-120b"`.

### B. NVIDIA NIM (Enterprise H100 Inference)
* **Website**: [build.nvidia.com](https://build.nvidia.com)
* **Hardware**: Dedicated NVIDIA Hopper H100 GPU clusters with TensorRT-LLM acceleration.
* **Default Model**: `meta/llama-3.1-70b-instruct`
* **Free Quota**: 1,000 free API inference credits upon registration.
* **Steps**:
  1. Sign up at [build.nvidia.com](https://build.nvidia.com) and verify your email.
  2. Select **Llama 3.1 70B Instruct** from the catalog.
  3. Click **Get API Key** > **Generate Key** (starts with `nvapi-...`).
  4. Paste into `.env.local`: `NVIDIA_API_KEY="nvapi-..."`.

### C. Cloudflare AI Gateway & Workers AI (Edge Intelligence & Caching)
* **Website**: [dash.cloudflare.com](https://dash.cloudflare.com)
* **Hardware**: Cloudflare global edge network across 330+ cities.
* **Default Model**: `@cf/meta/llama-3.1-8b-instruct`
* **Free Quota**: 10,000 neurons/day completely free + free semantic response caching.
* **Steps**:
  1. Go to **AI** > **Workers AI** in the Cloudflare dashboard.
  2. Create an API token with `Workers AI Read` permissions.
  3. (Optional) Go to **AI** > **AI Gateway** to create an edge caching gateway endpoint.
  4. Paste into `.env.local`:
     ```env
     CLOUDFLARE_AI_TOKEN="your_token"
     CLOUDFLARE_ACCOUNT_ID="your_account_id"
     CLOUDFLARE_AI_GATEWAY_URL="https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_slug}"
     ```

### D. Google Gemini API
* **Website**: [aistudio.google.com/apikey](https://aistudio.google.com/apikey)
* **Default Model**: `gemini-2.0-flash`
* **Free Quota**: 1,500 requests/day free tier.
* **Steps**:
  1. Sign in to Google AI Studio with your Google account.
  2. Click **Get API Key** > **Create API Key**.
  3. Paste into `.env.local`: `GEMINI_API_KEY="AIzaSy..."`.

### E. TypeSafe AI / Jev (System One Deterministic Classifier)
* **Website**: [typesafe.ai](https://typesafe.ai)
* **Purpose**: Ultra-low-latency (70–200ms) typed JSON output (`noul` boolean gates, `choice` categorical labels, `score` calibrated ratings) without prompt engineering or hallucinations.
* **Steps**:
  1. Sign up at [typesafe.ai](https://typesafe.ai).
  2. Generate your API token from the dashboard.
  3. Paste into `.env.local`: `TYPESAFE_API_KEY="ts_..."`.

### F. OpenRouter (Unified Aggregator Fallback)
* **Website**: [openrouter.ai/keys](https://openrouter.ai/keys)
* **Default Model**: `meta-llama/llama-3.3-70b-instruct:free`
* **Steps**:
  1. Sign in to OpenRouter with Google/GitHub.
  2. Click **Keys** > **Create Key**.
  3. Paste into `.env.local`: `OPENROUTER_API_KEY="sk-or-v1-..."`.

---

## 3. Environment Configuration (`.env.local`)

Copy `.env.example` to `.env.local` and add your keys:

```bash
cp .env.example .env.local
```

Example `.env.local` block:

```env
# ==============================================================================
# AI PROVIDERS & INTELLIGENCE GATEWAY CONFIGURATION
# ==============================================================================

# Preferred active provider: 'groq' | 'nvidia' | 'cloudflare' | 'gemini' | 'openrouter' | 'local'
AI_DEFAULT_PROVIDER="groq"

# TypeSafe AI (Jev System One)
TYPESAFE_API_KEY="ts_your_key_here"
TYPESAFE_MODEL="jev-system-one-v1"

# Groq Cloud (Free high-speed inference)
GROQ_API_KEY="gsk_your_groq_key_here"
GROQ_MODEL="llama-3.3-70b-versatile"

# NVIDIA NIM (Free H100 inference)
NVIDIA_API_KEY="nvapi-your_nvidia_key_here"
NVIDIA_MODEL="meta/llama-3.1-70b-instruct"

# Cloudflare Workers AI & AI Gateway
CLOUDFLARE_AI_TOKEN="your_cf_ai_token"
CLOUDFLARE_ACCOUNT_ID="your_cf_account_id"
CLOUDFLARE_AI_MODEL="@cf/meta/llama-3.1-8b-instruct"

# Google Gemini
GEMINI_API_KEY="AIzaSy_your_gemini_key"
GEMINI_MODEL="gemini-2.0-flash"

# OpenRouter
OPENROUTER_API_KEY="sk-or-v1_your_key"
OPENROUTER_MODEL="meta-llama/llama-3.3-70b-instruct:free"
```

---

## 4. Live Health Inspector & Benchmarking Tool (`pnpm ai:doctor`)

We built a live diagnostic CLI tool [`scripts/doctor-ai.mjs`](file:///c:/Users/Naween/projects/BFSU-web/scripts/doctor-ai.mjs) to test whichever keys you have configured in real-time.

### Running the Diagnostic

```powershell
# PowerShell with UTF-8 encoding
powershell -NoProfile -Command "[Console]::OutputEncoding = [System.Text.Encoding]::UTF8; pnpm ai:doctor"
```

### What It Measures
1. **Environment Audit**: Checks if `.env.local` exists and verifies key formats.
2. **Provider Health Ping**: Pings each configured provider with a test prompt.
3. **Latency Benchmarking**: Measures time-to-first-token and total round-trip time in milliseconds.
4. **Live Bio Polish Test**: Executes a live bio enhancement to verify prompt rendering and token generation.
5. **Fallback Cascade Check**: Tests whether the deterministic local fallback succeeds when simulated offline.

---

## 5. Zero-Breakage Guarantee & Local Deterministic Fallbacks

The platform is designed so that **a missing key or external outage will never break user flows**.

* **Jev Client Fallback**: If `TYPESAFE_API_KEY` is missing or the endpoint times out, [`jevClient.js`](file:///c:/Users/Naween/projects/BFSU-web/src/lib/ai/jevClient.js) automatically executes a local regex-based keyword density classifier. It returns the exact same typed structure:
  ```json
  {
    "type": "choice",
    "result": "ds",
    "confidence": 0.85,
    "source": "local_fallback"
  }
  ```
* **LLM Client Fallback**: If all external generative APIs fail or keys are absent, [`llmClient.js`](file:///c:/Users/Naween/projects/BFSU-web/src/lib/ai/llmClient.js) invokes the local heuristic polisher. It formats, cleans up typos, and highlights undergraduate alumni achievements deterministically.

---

## 6. Next.js API Gateway Contract (`POST /api/ai`)

All client requests flow through Next.js server route [`src/app/api/ai/route.js`](file:///c:/Users/Naween/projects/BFSU-web/src/app/api/ai/route.js).

### Action: `polish_bio`
Enhances rough notes into an executive alumni bio or advice quote.

**Request:**
```json
{
  "action": "polish_bio",
  "bio": "graduated in 2022 working at virtusa as ba lead liked econometrics"
}
```

**Response:**
```json
{
  "ok": true,
  "result": "Alumnus (Class of 2022) with a strong foundation in Econometrics and Decision Sciences, currently serving as a Business Analysis Lead at Virtusa...",
  "provider": "groq",
  "model": "llama-3.3-70b-versatile"
}
```

### Action: `classify`
Classifies text using Jev System One.

**Request:**
```json
{
  "action": "classify",
  "text": "Specialized in supply chain risk mitigation, ERP implementation, and warehouse lean workflows",
  "choices": ["ds", "im", "mot"],
  "task": "Classify university department by skill description"
}
```

**Response:**
```json
{
  "ok": true,
  "result": "im",
  "confidence": 0.96,
  "provider": "jev"
}
```

---

## 7. Frontend Integration (`useAiAssistant` Hook)

To add AI polishing or assistance to any form or input:

```jsx
import { useAiAssistant } from '@/lib/ai/useAiAssistant';

export function AlumniBioSection() {
  const [bio, setBio] = useState('');
  const { polishBio, isPolishing, error } = useAiAssistant();

  const handlePolish = async () => {
    const polished = await polishBio(bio);
    if (polished) {
      setBio(polished);
    }
  };

  return (
    <div>
      <textarea value={bio} onChange={(e) => setBio(e.target.value)} />
      <button
        onClick={handlePolish}
        disabled={isPolishing || !bio.trim()}
        className="px-3 py-1.5 bg-gold-500/10 text-gold-400 border border-gold-500/30 rounded-lg hover:bg-gold-500/20"
      >
        {isPolishing ? '✨ Polishing...' : '✨ Polish with AI'}
      </button>
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}
```
