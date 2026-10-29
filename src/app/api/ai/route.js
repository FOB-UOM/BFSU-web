/**
 * Unified AI API Gateway
 * Business Faculty Students' Union (BFSU) • University of Moratuwa
 * 
 * Provides:
 *   1. TypeSafe AI (Jev System One) structured decision-making & classification
 *   2. Generative LLMs (Groq, Gemini, OpenRouter) for dialogue & bio polishing
 */

import { NextResponse } from 'next/server';
import { getAiConfig, validateAiEnv } from '../../../lib/ai/aiConfig.js';
import { queryJevSystemOne } from '../../../lib/ai/jevClient.js';
import { generateChatCompletion, polishAlumniBio, sanitizePromptInput } from '../../../lib/ai/llmClient.js';

export async function GET() {
    const status = validateAiEnv();
    const config = getAiConfig();

    return NextResponse.json({
        ok: true,
        gateway: 'BFSU AI Gateway',
        providers: {
            typesafeJev: {
                configured: config.hasStructuredDecisions,
                model: config.typeSafe.model,
            },
            generativeLlm: {
                activeProvider: config.activeGenerative,
                groqAvailable: config.groq.enabled,
                geminiAvailable: config.gemini.enabled,
                openRouterAvailable: config.openRouter.enabled,
            },
        },
        warnings: status.warnings,
    });
}

export async function POST(req) {
    try {
        const body = await req.json();
        const { action, payload } = body || {};

        if (!action) {
            return NextResponse.json(
                { error: 'Action parameter is required (classify | chat | polish_bio).' },
                { status: 400 }
            );
        }

        // Action 1: Structured Classification via TypeSafe AI (Jev)
        if (action === 'classify') {
            const { state, questions } = payload || {};
            if (!state || !questions) {
                return NextResponse.json(
                    { error: 'State and questions dictionary are required for Jev classification.' },
                    { status: 400 }
                );
            }

            const cleanState = sanitizePromptInput(state);
            const decision = await queryJevSystemOne(cleanState, questions);
            return NextResponse.json({ ok: true, data: decision });
        }

        // Action 2: Generative Dialogue via Groq / Gemini / OpenRouter
        if (action === 'chat') {
            const { messages } = payload || {};
            if (!Array.isArray(messages) || messages.length === 0) {
                return NextResponse.json(
                    { error: 'Messages array is required for chat completion.' },
                    { status: 400 }
                );
            }

            // Sanitize all message contents
            const cleanMessages = messages.map((m) => ({
                role: m.role === 'system' ? 'system' : m.role === 'assistant' ? 'assistant' : 'user',
                content: sanitizePromptInput(m.content),
            }));

            const completion = await generateChatCompletion(cleanMessages);
            return NextResponse.json({ ok: true, data: completion });
        }

        // Action 3: Polish Bio / Words of Wisdom for Undergraduates
        if (action === 'polish_bio') {
            const { text, userContext } = payload || {};
            if (!text || typeof text !== 'string') {
                return NextResponse.json(
                    { error: 'Text string is required for bio polishing.' },
                    { status: 400 }
                );
            }

            const polished = await polishAlumniBio(text, userContext || {});
            return NextResponse.json({ ok: true, data: { polished } });
        }

        return NextResponse.json(
            { error: `Unsupported AI action "${action}".` },
            { status: 400 }
        );
    } catch (err) {
        console.error('AI Gateway error:', err);
        return NextResponse.json(
            { error: 'Internal AI Gateway error.', details: err?.message },
            { status: 500 }
        );
    }
}
