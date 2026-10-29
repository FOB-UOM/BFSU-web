/**
 * BFSU AI Gateway Live Diagnostic & Health Inspector ("AI Doctor")
 * Business Faculty Students' Union (BFSU) • University of Moratuwa
 * 
 * Verifies live connectivity, benchmarks round-trip latency, tests TypeSafe Jev decisions,
 * and validates generative completions across all configured providers.
 * 
 * Run via: pnpm ai:doctor (or node scripts/doctor-ai.mjs)
 */

import fs from 'fs';
import path from 'path';

// 1. Automatically load .env.local if present
const envLocalPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envLocalPath)) {
    const lines = fs.readFileSync(envLocalPath, 'utf8').split('\n');
    for (const line of lines) {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith('#')) {
            const eqIdx = trimmed.indexOf('=');
            if (eqIdx > 0) {
                const key = trimmed.slice(0, eqIdx).trim();
                const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
                if (!process.env[key]) {
                    process.env[key] = val;
                }
            }
        }
    }
}

import { getAiConfig, validateAiEnv } from '../src/lib/ai/aiConfig.js';
import { queryJevSystemOne } from '../src/lib/ai/jevClient.js';
import { generateChatCompletion, polishAlumniBio } from '../src/lib/ai/llmClient.js';

console.log('================================================================');
console.log('   BFSU AI GATEWAY - LIVE HEALTH & LATENCY INSPECTOR');
console.log('================================================================\n');

const config = getAiConfig();
const envAudit = validateAiEnv();

console.log(`Active Primary Generative Provider: [ ${config.activeGenerative.toUpperCase()} ]`);
console.log(`TypeSafe AI (Jev) Configured:       [ ${config.hasStructuredDecisions ? 'YES (Live Key)' : 'NO (Local Fallback)'} ]`);
console.log(`Cloudflare AI Gateway Active:      [ ${config.isCloudflareGatewayActive ? 'YES (Semantic Edge Cache)' : 'DIRECT'} ]\n`);

console.log('--- PROVIDER DETAILED STATUS ---');

// Test 1: Groq Cloud
if (config.groq.enabled) {
    process.stdout.write('⚡ Testing Groq Cloud (~500 tokens/s)... ');
    const start = performance.now();
    try {
        const res = await fetch(`${config.groq.baseUrl}/chat/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${config.groq.apiKey}`,
            },
            body: JSON.stringify({
                model: config.groq.model,
                messages: [{ role: 'user', content: 'Respond with exactly: OK' }],
                max_tokens: 5,
            }),
            signal: AbortSignal.timeout(6000),
        });
        const elapsed = Math.round(performance.now() - start);
        if (res.ok) {
            console.log(`✅ LIVE (${elapsed}ms) [Model: ${config.groq.model}]`);
        } else {
            const errText = await res.text().catch(() => '');
            console.log(`❌ HTTP ${res.status} (${res.statusText}) - ${errText}`);
            try {
                const modelsRes = await fetch(`${config.groq.baseUrl}/models`, {
                    headers: { 'Authorization': `Bearer ${config.groq.apiKey}` }
                });
                if (modelsRes.ok) {
                    const modelsData = await modelsRes.json();
                    const ids = (modelsData.data || []).map(m => m.id);
                    console.log(`   💡 All Available Groq models: ${ids.join(', ')}`);
                }
            } catch {}
        }
    } catch (err) {
        console.log(`❌ Network / Timeout error: ${err.message}`);
    }
} else {
    console.log('⚪ Groq Cloud:           Not configured (Free key: https://console.groq.com/keys)');
}

// Test 2: NVIDIA NIM
if (config.nvidia.enabled) {
    process.stdout.write('🟢 Testing NVIDIA NIM (H100 Cloud)... ');
    const start = performance.now();
    try {
        const res = await fetch(`${config.nvidia.baseUrl}/chat/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${config.nvidia.apiKey}`,
            },
            body: JSON.stringify({
                model: config.nvidia.model,
                messages: [{ role: 'user', content: 'Respond with exactly: OK' }],
                max_tokens: 5,
            }),
            signal: AbortSignal.timeout(6000),
        });
        const elapsed = Math.round(performance.now() - start);
        if (res.ok) {
            console.log(`✅ LIVE (${elapsed}ms) [Model: ${config.nvidia.model}]`);
        } else {
            console.log(`❌ HTTP ${res.status} (${res.statusText})`);
        }
    } catch (err) {
        console.log(`❌ Network / Timeout error: ${err.message}`);
    }
} else {
    console.log('⚪ NVIDIA NIM:            Not configured (1,000 free credits: https://build.nvidia.com)');
}

// Test 3: Google Gemini
if (config.gemini.enabled) {
    process.stdout.write('🔷 Testing Google Gemini 2.0 Flash... ');
    const start = performance.now();
    try {
        const endpoint = `${config.gemini.baseUrl}/models/${config.gemini.model}:generateContent?key=${config.gemini.apiKey}`;
        const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ role: 'user', parts: [{ text: 'Respond with: OK' }] }],
                generationConfig: { maxOutputTokens: 5 },
            }),
            signal: AbortSignal.timeout(6000),
        });
        const elapsed = Math.round(performance.now() - start);
        if (res.ok) {
            console.log(`✅ LIVE (${elapsed}ms) [Model: ${config.gemini.model}]`);
        } else {
            console.log(`❌ HTTP ${res.status} (${res.statusText})`);
        }
    } catch (err) {
        console.log(`❌ Network / Timeout error: ${err.message}`);
    }
} else {
    console.log('⚪ Google Gemini:         Not configured (Free tier: https://aistudio.google.com/app/apikey)');
}

// Test 4: OpenRouter
if (config.openRouter.enabled) {
    process.stdout.write('🌐 Testing OpenRouter... ');
    const start = performance.now();
    try {
        const res = await fetch(`${config.openRouter.baseUrl}/chat/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${config.openRouter.apiKey}`,
            },
            body: JSON.stringify({
                model: config.openRouter.model,
                messages: [{ role: 'user', content: 'Respond with: OK' }],
                max_tokens: 5,
            }),
            signal: AbortSignal.timeout(6000),
        });
        const elapsed = Math.round(performance.now() - start);
        if (res.ok) {
            console.log(`✅ LIVE (${elapsed}ms) [Model: ${config.openRouter.model}]`);
        } else {
            console.log(`❌ HTTP ${res.status} (${res.statusText})`);
        }
    } catch (err) {
        console.log(`❌ Network / Timeout error: ${err.message}`);
    }
} else {
    console.log('⚪ OpenRouter:            Not configured (Free open models: https://openrouter.ai/keys)');
}

// Test 5: TypeSafe AI (Jev System One)
if (config.typeSafe.enabled) {
    process.stdout.write('🛡️ Testing TypeSafe AI (Jev System One)... ');
    const start = performance.now();
    try {
        const res = await fetch(`${config.typeSafe.baseUrl}/systemone`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${config.typeSafe.apiKey}`,
            },
            body: JSON.stringify({
                model: config.typeSafe.model,
                state: 'Sample test verification state',
                questions: {
                    ping: { type: 'noul', instructions: 'Is this a valid ping?' }
                },
            }),
            signal: AbortSignal.timeout(6000),
        });
        const elapsed = Math.round(performance.now() - start);
        if (res.ok) {
            console.log(`✅ LIVE (${elapsed}ms) [Model: ${config.typeSafe.model}]`);
        } else {
            console.log(`❌ HTTP ${res.status} (${res.statusText})`);
        }
    } catch (err) {
        console.log(`❌ Network / Timeout error: ${err.message}`);
    }
} else {
    console.log('⚪ TypeSafe AI (Jev):     Not configured (Request preview: https://typesafe.ai)');
}

// Test 6: End-to-End Bio Polisher Integration
console.log('\n--- LIVE PIPELINE DRILL (BIO POLISHER) ---');
const sampleInput = "study econometrics, build solid software architecture foundations, help junior students";
process.stdout.write('Running bio polish pipeline... ');
const polishStart = performance.now();
const polishedOutput = await polishAlumniBio(sampleInput, {
    fullName: 'Amanda Perera',
    current_position: 'Quantitative Researcher',
    current_company: 'London Stock Exchange Group',
});
const polishElapsed = Math.round(performance.now() - polishStart);
console.log(`Completed in ${polishElapsed}ms!`);
console.log(`\nInput:   "${sampleInput}"`);
console.log(`Output:  ${polishedOutput}\n`);

console.log('================================================================');
console.log('DIAGNOSTIC SUMMARY:');
if (config.hasGenerativeLlm) {
    console.log(`  🎉 Live LLM active via [${config.activeGenerative.toUpperCase()}]. Users get instant AI completions.`);
} else {
    console.log('  💡 Running in deterministic fallback mode. To activate live LLMs, add');
    console.log('     GROQ_API_KEY (fastest, free forever) or NVIDIA_API_KEY to .env.local');
}
console.log('================================================================\n');
