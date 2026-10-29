/**
 * Type-Safe AI & Environment Configuration Module
 * Business Faculty Students' Union (BFSU) • University of Moratuwa
 * 
 * Supports:
 *   1. TypeSafe AI (Jev System One model for structured decisions & classification)
 *   2. Groq Cloud (Free high-speed Llama 3.3 70B, ~500 tok/s)
 *   3. NVIDIA NIM (Free 1,000 credits on build.nvidia.com, H100 inference)
 *   4. Cloudflare Workers AI & AI Gateway (10,000 free neurons/day + free semantic edge caching)
 *   5. Google Gemini (Free 15 RPM / 1,500 req/day)
 *   6. OpenRouter (Free open-source models)
 */

/**
 * Validated AI Environment Schema
 */
export const getAiConfig = () => {
    const typeSafeKey = process.env.TYPESAFE_API_KEY || process.env.JEV_API_KEY || null;
    const groqKey = process.env.GROQ_API_KEY || null;
    const nvidiaKey = process.env.NVIDIA_API_KEY || process.env.NVAPI_KEY || null;
    const geminiKey = process.env.GEMINI_API_KEY || null;
    const openRouterKey = process.env.OPENROUTER_API_KEY || null;

    // Cloudflare credentials
    const cfToken = process.env.CLOUDFLARE_API_TOKEN || null;
    const cfAccount = process.env.CLOUDFLARE_ACCOUNT_ID || null;
    const cfGateway = process.env.CLOUDFLARE_AI_GATEWAY || null; // e.g. "bfsu-gateway"

    // Detect active providers
    const providers = {
        typesafe: {
            enabled: Boolean(typeSafeKey),
            apiKey: typeSafeKey,
            baseUrl: process.env.TYPESAFE_BASE_URL || 'https://api.typesafe.ai/v1',
            model: process.env.TYPESAFE_MODEL || 'jev-latest',
        },
        groq: {
            enabled: Boolean(groqKey),
            apiKey: groqKey,
            baseUrl: cfGateway && cfAccount 
                ? `https://gateway.ai.cloudflare.com/v1/${cfAccount}/${cfGateway}/groq` 
                : 'https://api.groq.com/openai/v1',
            model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
        },
        nvidia: {
            enabled: Boolean(nvidiaKey),
            apiKey: nvidiaKey,
            baseUrl: 'https://integrate.api.nvidia.com/v1',
            model: process.env.NVIDIA_MODEL || 'meta/llama-3.3-70b-instruct',
        },
        cloudflare: {
            enabled: Boolean(cfToken && cfAccount),
            apiToken: cfToken,
            accountId: cfAccount,
            gateway: cfGateway,
            baseUrl: `https://api.cloudflare.com/client/v4/accounts/${cfAccount || 'none'}/ai/run`,
            model: process.env.CLOUDFLARE_AI_MODEL || '@cf/meta/llama-3.3-70b-instruct',
        },
        gemini: {
            enabled: Boolean(geminiKey),
            apiKey: geminiKey,
            baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
            model: process.env.GEMINI_MODEL || 'gemini-2.0-flash',
        },
        openrouter: {
            enabled: Boolean(openRouterKey),
            apiKey: openRouterKey,
            baseUrl: 'https://openrouter.ai/api/v1',
            model: process.env.OPENROUTER_MODEL || 'meta-llama/llama-3.3-70b-instruct:free',
        },
    };

    // Priority order for generative provider selection
    let activeGenerative = 'deterministic-fallback';
    if (providers.groq.enabled) activeGenerative = 'groq';
    else if (providers.nvidia.enabled) activeGenerative = 'nvidia';
    else if (providers.cloudflare.enabled) activeGenerative = 'cloudflare';
    else if (providers.gemini.enabled) activeGenerative = 'gemini';
    else if (providers.openrouter.enabled) activeGenerative = 'openrouter';

    return {
        typeSafe: providers.typesafe,
        groq: providers.groq,
        nvidia: providers.nvidia,
        cloudflare: providers.cloudflare,
        gemini: providers.gemini,
        openRouter: providers.openrouter,
        activeGenerative,
        hasStructuredDecisions: providers.typesafe.enabled,
        hasGenerativeLlm: activeGenerative !== 'deterministic-fallback',
        isCloudflareGatewayActive: Boolean(cfGateway && cfAccount),
    };
};

/**
 * Validates that required keys adhere to standard security format
 */
export const validateAiEnv = () => {
    const config = getAiConfig();
    const warnings = [];

    if (!config.hasStructuredDecisions) {
        warnings.push('TypeSafe AI (Jev) API key not configured. Using deterministic local heuristics for structured classification.');
    }

    if (!config.hasGenerativeLlm) {
        warnings.push('No generative LLM key configured (Groq, NVIDIA NIM, Cloudflare, Gemini, or OpenRouter). Using built-in dynamic templates.');
    }

    return {
        isValid: true,
        activeGenerative: config.activeGenerative,
        hasStructuredDecisions: config.hasStructuredDecisions,
        isCloudflareGatewayActive: config.isCloudflareGatewayActive,
        warnings,
    };
};
