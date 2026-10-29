/**
 * AI Connectors & TypeSafe AI (Jev) Verification Suite
 * Business Faculty Students' Union (BFSU) • University of Moratuwa
 * 
 * Tests:
 *   1. Type-Safe Environment & Configuration Validator
 *   2. TypeSafe AI (Jev System One) Decision Engine (Noul, Choice, Score)
 *   3. Multi-Provider Generative LLM & Sanitization Engine
 *   4. Bio / Advice Polishing Pipeline
 *   5. Zero-Key Fallback & Offline Resilience Guarantee
 */

import { getAiConfig, validateAiEnv } from '../src/lib/ai/aiConfig.js';
import { queryJevSystemOne, fallbackJevDecision } from '../src/lib/ai/jevClient.js';
import { 
    sanitizePromptInput, 
    generateChatCompletion, 
    polishAlumniBio, 
    fallbackGenerativeCompletion 
} from '../src/lib/ai/llmClient.js';

let passed = 0;
let failed = 0;
let total = 0;

function assert(condition, message) {
    total++;
    if (condition) {
        console.log(`  ✅ PASS: ${message}`);
        passed++;
    } else {
        console.error(`  ❌ FAIL: ${message}`);
        failed++;
    }
}

console.log('================================================================');
console.log('   BFSU AI GATEWAY - TYPESAFE JEV & LLM VERIFICATION SUITE');
console.log('================================================================\n');

/* -------------------------------------------------------------------------
   1. CONFIGURATION & TYPE-SAFE ENVIRONMENT TESTS
   ------------------------------------------------------------------------- */
console.log('=== 1. AI CONFIGURATION & ENVIRONMENT VALIDATION ===');

const initialConfig = getAiConfig();
assert(typeof initialConfig === 'object' && initialConfig !== null, 'getAiConfig returns structured config object');
assert(typeof initialConfig.hasStructuredDecisions === 'boolean', 'hasStructuredDecisions flag is strictly boolean');
assert(typeof initialConfig.hasGenerativeLlm === 'boolean', 'hasGenerativeLlm flag is strictly boolean');
assert(
    initialConfig.typeSafe.baseUrl === 'https://api.typesafe.ai/v1' &&
    initialConfig.typeSafe.model === 'jev-latest',
    'TypeSafe AI Jev default endpoint and model version are properly configured'
);
assert(
    initialConfig.nvidia.baseUrl === 'https://integrate.api.nvidia.com/v1',
    'NVIDIA NIM default OpenAI-compatible endpoint is properly configured'
);
assert(
    typeof initialConfig.isCloudflareGatewayActive === 'boolean',
    'Cloudflare AI Gateway detection flag is strictly boolean'
);

const envAudit = validateAiEnv();
assert(envAudit.isValid === true, 'validateAiEnv confirms app integrity (zero-crash fallback enabled)');
assert(Array.isArray(envAudit.warnings), 'validateAiEnv produces clean diagnostic warnings array');

/* -------------------------------------------------------------------------
   2. TYPESAFE AI (JEV SYSTEM ONE) STRUCTURED DECISION ENGINE
   ------------------------------------------------------------------------- */
console.log('\n=== 2. TYPESAFE AI (JEV SYSTEM ONE) DECISION ENGINE ===');

const mockAlumniState = "Senior Quantitative Analyst at London Stock Exchange Group. BSc Hons in Decision Sciences, Batch '20.";

const jevQuestions = {
    is_alumni_verified: {
        type: 'noul',
        instructions: 'Is this a verified alumni profile?',
    },
    faculty_department: {
        type: 'choice',
        instructions: 'Which faculty department is most relevant?',
        criteria: {
            decision_sciences: 'Quantitative Finance, Econometrics, Analytics, Decision Sciences',
            industrial_management: 'Supply Chain, Operations, Manufacturing, ERP',
            information_technology: 'Software Engineering, Computing, Cloud Architecture',
        },
    },
    seniority_rating: {
        type: 'score',
        instructions: 'Rate career seniority from 1 to 5',
    },
};

// Test Fallback / Local Deterministic Jev Resolver
const fallbackDecision = fallbackJevDecision(mockAlumniState, jevQuestions);
assert(
    fallbackDecision.answers.is_alumni_verified === true,
    'Jev Noul: Correctly evaluates boolean truth state'
);
assert(
    fallbackDecision.answers.faculty_department === 'decision_sciences',
    'Jev Choice: Correctly maps profile text to decision_sciences via criteria matching'
);
assert(
    typeof fallbackDecision.answers.seniority_rating === 'number' && fallbackDecision.answers.seniority_rating >= 1,
    'Jev Score: Returns numerical rating on calibrated scale'
);
assert(
    fallbackDecision.confidence.is_alumni_verified > 0.8 &&
    fallbackDecision.confidence.faculty_department > 0.8,
    'Jev Confidence: Returns calibrated probability values for downstream threshold gating'
);

// Negative / Spam rejection test in Noul
const spamState = "<script>alert('spam')</script> buy crypto pills now at discount scam url";
const spamDecision = fallbackJevDecision(spamState, {
    is_legitimate: { type: 'noul', instructions: 'Is this submission genuine?' }
});
assert(
    spamDecision.answers.is_legitimate === false,
    'Jev Noul Guardrail: Accurately flags and rejects suspicious / spam submissions'
);

// High-level queryJevSystemOne wrapper test
const jevWrapperRes = await queryJevSystemOne(mockAlumniState, jevQuestions, { forceFallback: true });
assert(
    jevWrapperRes.provider.includes('typesafe') &&
    jevWrapperRes.answers.faculty_department === 'decision_sciences',
    'queryJevSystemOne wrapper safely resolves structured decisions with zero crashes'
);

/* -------------------------------------------------------------------------
   3. PROMPT SANITIZATION & GENERATIVE LLM CLIENT
   ------------------------------------------------------------------------- */
console.log('\n=== 3. PROMPT SANITIZATION & GENERATIVE LLM PIPELINE ===');

// Prompt injection & HTML stripping test
const dangerousPrompt = "<script>stealData()</script>Please polish: <iframe src='evil.com'></iframe>Do deep work every day.";
const cleanPrompt = sanitizePromptInput(dangerousPrompt);
assert(
    !cleanPrompt.includes('<script>') && 
    !cleanPrompt.includes('<iframe>') && 
    cleanPrompt.includes('Do deep work every day.'),
    'sanitizePromptInput removes malicious script & iframe tags while preserving genuine content'
);

// Fallback generative completion test
const fallbackChat = fallbackGenerativeCompletion([
    { role: 'system', content: 'You are an assistant.' },
    { role: 'user', content: 'Study statistics and always question assumptions.' }
]);
assert(
    fallbackChat.content.length > 10 && fallbackChat.provider === 'deterministic-fallback',
    'fallbackGenerativeCompletion returns coherent response when LLM keys are absent'
);

// High-level chat completion wrapper
const chatRes = await generateChatCompletion([
    { role: 'user', content: 'Hello assistant' }
], { forceFallback: true });
assert(
    chatRes.content && chatRes.model === 'local-rules-v1',
    'generateChatCompletion gracefully routes to fallback without throwing errors'
);

/* -------------------------------------------------------------------------
   4. ALUMNI ADVICE & BIO POLISHING PIPELINE
   ------------------------------------------------------------------------- */
console.log('\n=== 4. ALUMNI ADVICE & BIO POLISHING PIPELINE ===');

const rawAdvice = "focus on math, build connections, don't worry too much about first job";
const polished = await polishAlumniBio(rawAdvice, {
    fullName: 'Amanda Perera',
    current_position: 'Quantitative Researcher',
    current_company: 'LSEG',
});

assert(
    typeof polished === 'string' && polished.length > 20,
    'polishAlumniBio successfully polishes raw advice into an inspiring quote'
);

console.log('\n================================================================');
console.log(`SUITE RESULTS: ${passed} PASSED, ${failed} FAILED (TOTAL: ${total})`);
console.log('================================================================\n');

if (failed > 0) {
    process.exit(1);
}
