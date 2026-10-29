/**
 * TypeSafe AI (Jev) System One Model Client
 * Specializes in structured, typed, low-latency decisions (Noul, Choice, Score)
 * without hallucinations or conversational verbosity.
 * 
 * Official Endpoint: POST https://api.typesafe.ai/v1/systemone
 */

import { getAiConfig } from './aiConfig.js';

/**
 * Execute a structured decision query against TypeSafe AI (Jev)
 * 
 * @param {string} state - Context or input text to evaluate (e.g. alumnus profile or message)
 * @param {Record<string, { type: 'noul'|'choice'|'score', instructions: string, criteria?: Record<string, string>, scale?: number[] }>} questions
 * @param {Object} options
 * @returns {Promise<{ answers: Record<string, any>, confidence: Record<string, number>, provider: string }>}
 */
export const queryJevSystemOne = async (state, questions, options = {}) => {
    const config = getAiConfig();
    const { typeSafe } = config;

    // Fallback if no key is configured or requested
    if (!typeSafe.enabled || options.forceFallback) {
        return fallbackJevDecision(state, questions);
    }

    try {
        const payload = {
            model: options.model || typeSafe.model,
            state: String(state || ''),
            questions,
        };

        const res = await fetch(`${typeSafe.baseUrl}/systemone`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${typeSafe.apiKey}`,
            },
            body: JSON.stringify(payload),
            signal: options.signal || AbortSignal.timeout(options.timeoutMs || 4000),
        });

        if (!res.ok) {
            console.warn(`TypeSafe AI request failed with HTTP ${res.status}. Falling back to deterministic resolver.`);
            return fallbackJevDecision(state, questions);
        }

        const data = await res.json();
        return {
            answers: data.answers || {},
            confidence: data.confidence || {},
            provider: 'typesafe-jev',
        };
    } catch (err) {
        console.warn('TypeSafe AI network/timeout error:', err?.message);
        return fallbackJevDecision(state, questions);
    }
};

/**
 * Local Deterministic Fallback Resolver
 * Returns the exact same typed structure as Jev when offline or key is unconfigured.
 */
export const fallbackJevDecision = (state, questions) => {
    const text = String(state || '').toLowerCase();
    const answers = {};
    const confidence = {};

    for (const [qId, qDef] of Object.entries(questions)) {
        if (qDef.type === 'noul') {
            // Yes/No decision (e.g. is this legitimate, is this eligible)
            const isNegative = text.includes('spam') || text.includes('hack') || text.includes('scam') || text.length < 2;
            answers[qId] = !isNegative;
            confidence[qId] = 0.94;
        } else if (qDef.type === 'choice') {
            // Select best matching key from criteria
            let bestKey = Object.keys(qDef.criteria || {})[0] || 'general';
            let highestMatches = 0;

            if (qDef.criteria) {
                for (const [cKey, cDesc] of Object.entries(qDef.criteria)) {
                    const keywords = `${cKey} ${cDesc}`.toLowerCase().split(/\W+/).filter((w) => w.length > 3);
                    const matchCount = keywords.filter((kw) => text.includes(kw)).length;
                    if (matchCount > highestMatches) {
                        highestMatches = matchCount;
                        bestKey = cKey;
                    }
                }
            }
            answers[qId] = bestKey;
            confidence[qId] = highestMatches > 0 ? 0.91 : 0.72;
        } else if (qDef.type === 'score') {
            // 1-5 rating based on completeness
            let score = 3;
            if (text.length > 150) score = 5;
            else if (text.length > 50) score = 4;
            else if (text.length < 15) score = 2;
            answers[qId] = score;
            confidence[qId] = 0.88;
        } else {
            answers[qId] = true;
            confidence[qId] = 0.85;
        }
    }

    return {
        answers,
        confidence,
        provider: 'typesafe-fallback',
    };
};
