'use client';

import { useState, useCallback } from 'react';

/**
 * useAiAssistant: React hook to interact with the BFSU AI Gateway
 * Seamlessly integrates TypeSafe AI (Jev) and free LLM providers.
 */
export const useAiAssistant = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    /**
     * Polish raw notes into an inspiring quote for undergraduates
     */
    const polishBio = useCallback(async (rawText, userContext = {}) => {
        if (!rawText?.trim()) return rawText;

        setIsLoading(true);
        setError(null);

        try {
            const res = await fetch('/api/ai', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action: 'polish_bio',
                    payload: { text: rawText, userContext },
                }),
            });

            const data = await res.json();
            if (!res.ok || data.error) {
                throw new Error(data.error || 'Failed to polish bio.');
            }

            return data.data?.polished || rawText;
        } catch (err) {
            setError(err?.message || 'Error communicating with AI Assistant.');
            return rawText;
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Classify input state using TypeSafe AI (Jev System One)
     */
    const classify = useCallback(async (stateText, questions) => {
        setIsLoading(true);
        setError(null);

        try {
            const res = await fetch('/api/ai', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action: 'classify',
                    payload: { state: stateText, questions },
                }),
            });

            const data = await res.json();
            if (!res.ok || data.error) {
                throw new Error(data.error || 'Classification failed.');
            }

            return data.data;
        } catch (err) {
            setError(err?.message || 'Error communicating with Jev model.');
            return null;
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Send conversational chat messages to active LLM
     */
    const chat = useCallback(async (messages) => {
        setIsLoading(true);
        setError(null);

        try {
            const res = await fetch('/api/ai', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action: 'chat',
                    payload: { messages },
                }),
            });

            const data = await res.json();
            if (!res.ok || data.error) {
                throw new Error(data.error || 'Chat completion failed.');
            }

            return data.data;
        } catch (err) {
            setError(err?.message || 'Error communicating with LLM.');
            return null;
        } finally {
            setIsLoading(false);
        }
    }, []);

    return {
        polishBio,
        classify,
        chat,
        isLoading,
        error,
    };
};
