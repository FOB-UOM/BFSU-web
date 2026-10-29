/**
 * Multi-Provider Generative LLM Client
 * Business Faculty Students' Union (BFSU) • University of Moratuwa
 * 
 * Supports zero-cost providers & AI gateways:
 *   1. Groq Cloud (Llama 3.3 70B, ~500 tokens/s, 14,400 req/day free)
 *   2. NVIDIA NIM (Llama 3.3 70B / Nemotron on H100s, 1,000 free credits on build.nvidia.com)
 *   3. Cloudflare Workers AI & AI Gateway (10,000 free neurons/day + free semantic caching)
 *   4. Google Gemini (Gemini 2.0 Flash, 15 RPM / 1,500 req/day free)
 *   5. OpenRouter (Free community open models)
 *   6. Deterministic local template fallback when offline / no keys set
 */

import { getAiConfig } from './aiConfig.js';

/**
 * Sanitizes input prompt strings against injection boundaries
 */
export const sanitizePromptInput = (text) => {
    if (typeof text !== 'string') return '';
    return text
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
        .replace(/<[^>]+>/g, '')
        .trim();
};

/**
 * Executes a chat completion across active generative LLM providers
 * 
 * @param {Array<{ role: 'system'|'user'|'assistant', content: string }>} messages
 * @param {Object} options
 * @returns {Promise<{ content: string, provider: string, model: string }>}
 */
export const generateChatCompletion = async (messages, options = {}) => {
    const config = getAiConfig();

    // 1. Try Groq Cloud (fastest latency)
    if (config.groq.enabled && !options.forceFallback) {
        try {
            const res = await fetch(`${config.groq.baseUrl}/chat/completions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${config.groq.apiKey}`,
                },
                body: JSON.stringify({
                    model: config.groq.model,
                    messages,
                    temperature: options.temperature ?? 0.6,
                    max_tokens: options.maxTokens ?? 512,
                }),
                signal: AbortSignal.timeout(options.timeoutMs || 5000),
            });

            if (res.ok) {
                const data = await res.json();
                const content = data.choices?.[0]?.message?.content?.trim();
                if (content) {
                    return { content, provider: 'groq', model: config.groq.model };
                }
            }
        } catch (err) {
            console.warn('Groq provider notice:', err?.message);
        }
    }

    // 2. Try NVIDIA NIM (H100 GPU acceleration via build.nvidia.com)
    if (config.nvidia.enabled && !options.forceFallback) {
        try {
            const res = await fetch(`${config.nvidia.baseUrl}/chat/completions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${config.nvidia.apiKey}`,
                },
                body: JSON.stringify({
                    model: config.nvidia.model,
                    messages,
                    temperature: options.temperature ?? 0.6,
                    max_tokens: options.maxTokens ?? 512,
                }),
                signal: AbortSignal.timeout(options.timeoutMs || 5000),
            });

            if (res.ok) {
                const data = await res.json();
                const content = data.choices?.[0]?.message?.content?.trim();
                if (content) {
                    return { content, provider: 'nvidia-nim', model: config.nvidia.model };
                }
            }
        } catch (err) {
            console.warn('NVIDIA NIM provider notice:', err?.message);
        }
    }

    // 3. Try Cloudflare Workers AI
    if (config.cloudflare.enabled && !options.forceFallback) {
        try {
            const endpoint = `${config.cloudflare.baseUrl}/${config.cloudflare.model}`;
            const res = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${config.cloudflare.apiToken}`,
                },
                body: JSON.stringify({ messages }),
                signal: AbortSignal.timeout(options.timeoutMs || 5000),
            });

            if (res.ok) {
                const data = await res.json();
                const content = data.result?.response?.trim();
                if (content) {
                    return { content, provider: 'cloudflare-workers-ai', model: config.cloudflare.model };
                }
            }
        } catch (err) {
            console.warn('Cloudflare Workers AI notice:', err?.message);
        }
    }

    // 4. Try Google Gemini (generous free quota)
    if (config.gemini.enabled && !options.forceFallback) {
        try {
            const systemMsg = messages.find((m) => m.role === 'system')?.content || '';
            const userMsgs = messages.filter((m) => m.role !== 'system');

            const geminiContents = userMsgs.map((m) => ({
                role: m.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: m.content }],
            }));

            const endpoint = `${config.gemini.baseUrl}/models/${config.gemini.model}:generateContent?key=${config.gemini.apiKey}`;
            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: geminiContents,
                    systemInstruction: systemMsg ? { parts: [{ text: systemMsg }] } : undefined,
                    generationConfig: {
                        temperature: options.temperature ?? 0.6,
                        maxOutputTokens: options.maxTokens ?? 512,
                    },
                }),
                signal: AbortSignal.timeout(options.timeoutMs || 5000),
            });

            if (res.ok) {
                const data = await res.json();
                const content = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
                if (content) {
                    return { content, provider: 'gemini', model: config.gemini.model };
                }
            }
        } catch (err) {
            console.warn('Gemini provider notice:', err?.message);
        }
    }

    // 5. Try OpenRouter (Free models)
    if (config.openRouter.enabled && !options.forceFallback) {
        try {
            const res = await fetch(`${config.openRouter.baseUrl}/chat/completions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${config.openRouter.apiKey}`,
                    'HTTP-Referer': 'https://bfsu-uom.org',
                    'X-Title': 'BFSU Portal',
                },
                body: JSON.stringify({
                    model: config.openRouter.model,
                    messages,
                    temperature: options.temperature ?? 0.6,
                    max_tokens: options.maxTokens ?? 512,
                }),
                signal: AbortSignal.timeout(options.timeoutMs || 5000),
            });

            if (res.ok) {
                const data = await res.json();
                const content = data.choices?.[0]?.message?.content?.trim();
                if (content) {
                    return { content, provider: 'openrouter', model: config.openRouter.model };
                }
            }
        } catch (err) {
            console.warn('OpenRouter provider notice:', err?.message);
        }
    }

    // 6. Deterministic Local Fallback (Guarantees zero downtime / zero crash)
    return fallbackGenerativeCompletion(messages);
};

/**
 * Local Deterministic Rule-Based Fallback
 */
export const fallbackGenerativeCompletion = (messages) => {
    const lastUserMsg = [...messages].reverse().find((m) => m.role === 'user')?.content || '';
    const cleanText = sanitizePromptInput(lastUserMsg);

    let content = 'Thank you for your response. Your details have been recorded with the alumni guild.';

    if (cleanText.includes('polish') || cleanText.includes('advice') || cleanText.includes('bio')) {
        content = `"${cleanText.replace(/^["']|["']$/g, '')} — Strive for technical excellence, remain intellectually relentless, and build meaningful relationships across our faculty guild."`;
    } else if (cleanText.length > 0) {
        content = `Acknowledged. Synchronizing "${cleanText}" into your verified faculty record.`;
    }

    return {
        content,
        provider: 'deterministic-fallback',
        model: 'local-rules-v1',
    };
};

/**
 * Polishes raw alumni notes / advice into an inspiring quote
 */
export const polishAlumniBio = async (rawText, userContext = {}) => {
    const sanitized = sanitizePromptInput(rawText);
    if (!sanitized) return '';

    const systemPrompt = `You are the executive editor for the Business Faculty Students' Union (BFSU) Alumni Guild at the University of Moratuwa.
The user is a distinguished graduate submitting advice for current undergraduates.
Take their raw bullet points or thoughts and transform them into an inspiring, eloquent 2-3 sentence quote.
Tone: Collegial, intellectually grounded, encouraging, and visionary.
Preserve their core meaning. Do not add flowery preamble or quotation marks.`;

    const userPrompt = `Context: ${userContext.fullName || 'Alumnus'}, ${userContext.current_position || 'Professional'} at ${userContext.current_company || 'Industry'}.
Raw input: "${sanitized}"

Polished reflection for undergraduates:`;

    const res = await generateChatCompletion([
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
    ], { maxTokens: 250, temperature: 0.5 });

    return res.content;
};
