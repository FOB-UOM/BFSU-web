'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
    Sparkles, 
    ArrowRight, 
    CornerDownLeft, 
    Check, 
    Edit2, 
    RotateCcw, 
    Loader2, 
    ChevronRight,
    Award,
    ShieldCheck,
    AlertCircle
} from 'lucide-react';
import { TextInput } from './primitives/TextInput';
import { SelectInput } from './primitives/SelectInput';
import { DatePicker } from './primitives/DatePicker';
import { CardSelect } from './primitives/CardSelect';
import { TagCloudSelect } from './primitives/TagCloudSelect';
import { SwitchInput } from './primitives/SwitchInput';
import { TextareaInput } from './primitives/TextareaInput';
import { useAiAssistant } from '../../lib/ai/useAiAssistant';

/**
 * Animated Typing Indicator Dots
 */
const TypingIndicator = () => (
    <div className="flex items-center gap-1.5 px-4 py-3 rounded-2xl rounded-tl-sm bg-[var(--bg-elevated)] border border-[var(--border)] w-fit text-[#C59B27] animate-chat-bubble">
        <span className="w-1.5 h-1.5 rounded-full bg-[#C59B27] animate-typing-dot-1" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#C59B27] animate-typing-dot-2" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#C59B27] animate-typing-dot-3" />
    </div>
);

/**
 * AgenticFlowForm: Conversational / Streaming Intake Form Engine
 * Renders an interactive agent conversation where questions animatedly appear,
 * users type or choose with zero friction, and answers flow effortlessly into verified state.
 */
export const AgenticFlowForm = ({
    title = 'Conversational Intake Flow',
    subtitle = null,
    questions = [], // Array of question schemas
    values = {},
    onChange,
    onSubmit,
    onClose = null,
    draftKey = null,
    submitLabel = 'Complete & Verify Application',
    celebrationComponent: Celebration = null,
    className = '',
}) => {
    // History of answered questions: array of { questionId, answer, displayAnswer }
    const [history, setHistory] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [currentInput, setCurrentInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [error, setError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isCompleted, setIsCompleted] = useState(false);

    const messagesEndRef = useRef(null);
    const inputFocusRef = useRef(null);
    const inputDockRef = useRef(null);
    const firstPillRef = useRef(null);
    const [draftRestored, setDraftRestored] = useState(false);

    // AI Assistant Hook for live text polishing
    const { polishBio, isLoading: isPolishing } = useAiAssistant();

    // Auto-scroll chat transcript and ensure active question/input dock is visible in the viewport
    const scrollToActiveQuestion = useCallback((behavior = 'smooth') => {
        if (typeof window === 'undefined') return;
        // 1. Scroll inner chat transcript to the bottom marker
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior, block: 'end' });
        }
        // 2. Ensure the active input dock is fully visible within the browser window
        if (inputDockRef.current) {
            const rect = inputDockRef.current.getBoundingClientRect();
            const isInViewport = rect.top >= 0 && rect.bottom <= (window.innerHeight || document.documentElement.clientHeight);
            if (!isInViewport) {
                inputDockRef.current.scrollIntoView({ behavior, block: 'end' });
            }
        }
    }, []);

    // Filter valid questions taking `skipIf` into account
    const getActiveQuestions = useCallback(() => {
        return questions.filter((q) => {
            if (q.skipIf && typeof q.skipIf === 'function') {
                return !q.skipIf(values);
            }
            return true;
        });
    }, [questions, values]);

    const activeQuestions = getActiveQuestions();
    const currentQuestion = activeQuestions[currentIndex];
    const totalQuestions = activeQuestions.length;
    const progressPercent = totalQuestions > 0 ? Math.round(((currentIndex) / totalQuestions) * 100) : 0;

    // Auto-restore draft from localStorage on mount
    useEffect(() => {
        if (!draftKey || typeof window === 'undefined') return;
        try {
            const rawDraft = localStorage.getItem(draftKey);
            if (rawDraft) {
                const parsed = JSON.parse(rawDraft);
                if (parsed && typeof parsed === 'object') {
                    let hasRestored = false;
                    if (parsed.values && Object.keys(parsed.values).length > 0) {
                        onChange(parsed.values);
                        hasRestored = true;
                    }
                    if (Array.isArray(parsed.history) && parsed.history.length > 0) {
                        setHistory(parsed.history);
                        hasRestored = true;
                    }
                    if (typeof parsed.currentIndex === 'number' && parsed.currentIndex > 0) {
                        setCurrentIndex(Math.min(parsed.currentIndex, totalQuestions - 1));
                        hasRestored = true;
                    }
                    if (hasRestored) {
                        setDraftRestored(true);
                    }
                }
            }
        } catch (e) {
            console.warn('Failed to restore agentic flow draft from localStorage:', e);
        }
    }, [draftKey]);

    // Auto-save draft on any state change
    useEffect(() => {
        if (!draftKey || typeof window === 'undefined' || isCompleted) return;
        try {
            const payload = {
                values,
                history,
                currentIndex,
                updatedAt: new Date().toISOString(),
            };
            localStorage.setItem(draftKey, JSON.stringify(payload));
        } catch {
            // Silently ignore storage quota errors
        }
    }, [draftKey, values, history, currentIndex, isCompleted]);

    // Clear saved draft and start fresh
    const handleClearDraft = useCallback(() => {
        if (draftKey && typeof window !== 'undefined') {
            localStorage.removeItem(draftKey);
        }
        setHistory([]);
        setCurrentIndex(0);
        setCurrentInput('');
        setDraftRestored(false);
        onChange({});
    }, [draftKey, onChange]);

    // Synchronize currentInput whenever currentIndex changes & handle focus / scroll
    useEffect(() => {
        if (currentQuestion) {
            const existingVal = values[currentQuestion.id];
            if (existingVal !== undefined && existingVal !== null) {
                setCurrentInput(existingVal);
            } else if (currentQuestion.type === 'tags') {
                setCurrentInput([]);
            } else if (currentQuestion.type === 'switch') {
                setCurrentInput(true);
            } else {
                setCurrentInput('');
            }
            setError(null);

            // Brief typing delay to simulate living intelligence
            setIsTyping(true);
            const timer = setTimeout(() => {
                setIsTyping(false);
                setTimeout(() => {
                    scrollToActiveQuestion('smooth');
                    // Intelligent autofocus based on question type
                    if (currentQuestion.type === 'text' || currentQuestion.type === 'textarea') {
                        if (inputFocusRef.current) {
                            inputFocusRef.current.focus?.({ preventScroll: true });
                        }
                    } else if (currentQuestion.type === 'select') {
                        if (firstPillRef.current) {
                            firstPillRef.current.focus?.({ preventScroll: true });
                        }
                    }
                }, 80);
            }, 300);

            return () => clearTimeout(timer);
        }
    }, [currentIndex, currentQuestion?.id, scrollToActiveQuestion]);

    // Handle user answering the current question
    const handleAnswer = useCallback(async (answerValue = currentInput) => {
        if (!currentQuestion) return;

        // Validation check
        if (currentQuestion.required) {
            if (
                answerValue === undefined || 
                answerValue === null || 
                (typeof answerValue === 'string' && !answerValue.trim()) ||
                (Array.isArray(answerValue) && answerValue.length === 0)
            ) {
                setError('This question is required before proceeding.');
                return;
            }
        }

        if (currentQuestion.validate) {
            const validationError = currentQuestion.validate(answerValue, values);
            if (validationError) {
                setError(validationError);
                return;
            }
        }

        setError(null);

        // Update form values
        const updatedValues = {
            ...values,
            [currentQuestion.id]: answerValue,
        };
        onChange(updatedValues);

        // Compute display string for user speech bubble
        let displayStr = String(answerValue);
        if (currentQuestion.formatDisplay) {
            displayStr = currentQuestion.formatDisplay(answerValue);
        } else if (Array.isArray(answerValue)) {
            displayStr = answerValue.join(', ');
        } else if (typeof answerValue === 'boolean') {
            displayStr = answerValue ? 'Yes' : 'No';
        }

        // Add to chat history transcript
        const newHistoryItem = {
            questionId: currentQuestion.id,
            questionText: typeof currentQuestion.agentMessage === 'function' 
                ? currentQuestion.agentMessage(updatedValues) 
                : currentQuestion.agentMessage,
            answer: answerValue,
            displayAnswer: displayStr,
        };

        setHistory((prev) => {
            const filtered = prev.filter((h) => h.questionId !== currentQuestion.id);
            return [...filtered, newHistoryItem];
        });

        // Immediately follow down to the newly created user speech bubble
        scrollToActiveQuestion('smooth');

        // Check if there are more questions
        const nextIndex = currentIndex + 1;
        if (nextIndex < activeQuestions.length) {
            setCurrentIndex(nextIndex);
        } else {
            // All questions completed! Trigger submission
            setIsSubmitting(true);
            try {
                const res = await onSubmit(updatedValues);
                if (res !== false) {
                    setIsCompleted(true);
                    if (draftKey && typeof window !== 'undefined') {
                        localStorage.removeItem(draftKey);
                    }
                }
            } catch (err) {
                setError(err?.message || 'Error occurred while submitting. Please try again.');
            } finally {
                setIsSubmitting(false);
            }
        }
    }, [currentQuestion, currentInput, values, currentIndex, activeQuestions, onChange, onSubmit, draftKey, scrollToActiveQuestion]);

    // Number hotkey listener for single-select choice pills (1, 2, 3...)
    useEffect(() => {
        if (currentQuestion?.type !== 'select' || isTyping || isCompleted) return;

        const handleNumberHotkey = (e) => {
            if (['INPUT', 'TEXTAREA'].includes(e.target?.tagName)) return;
            const num = parseInt(e.key, 10);
            if (!isNaN(num) && num >= 1 && num <= (currentQuestion.options?.length || 0)) {
                e.preventDefault();
                const selectedOpt = currentQuestion.options[num - 1];
                const optVal = typeof selectedOpt === 'string' ? selectedOpt : selectedOpt.value;
                handleAnswer(optVal);
            }
        };

        window.addEventListener('keydown', handleNumberHotkey);
        return () => window.removeEventListener('keydown', handleNumberHotkey);
    }, [currentQuestion, isTyping, isCompleted, handleAnswer]);

    // Jump back to an earlier question to edit
    const handleEditQuestion = (questionId) => {
        const targetIdx = activeQuestions.findIndex((q) => q.id === questionId);
        if (targetIdx !== -1) {
            setCurrentIndex(targetIdx);
        }
    };

    // Keyboard support: Enter to submit, Esc to skip if optional
    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey && currentQuestion?.type !== 'textarea') {
            e.preventDefault();
            handleAnswer();
        } else if (e.key === 'Escape' && !currentQuestion?.required) {
            e.preventDefault();
            handleAnswer('');
        }
    };

    // Polish current textarea response using live AI Gateway
    const handlePolishCurrentInput = async () => {
        if (!currentInput || typeof currentInput !== 'string' || !currentInput.trim()) return;
        const polished = await polishBio(currentInput, {
            fullName: values.fullName,
            current_position: values.current_position,
            current_company: values.current_company,
        });
        if (polished) {
            setCurrentInput(polished);
        }
    };

    if (isCompleted && Celebration) {
        return <Celebration values={values} onClose={onClose} />;
    }

    return (
        <div className={`flex flex-col h-full min-h-[500px] max-h-[82vh] ${className}`} role="region" aria-label="Conversational Application Form">
            {/* Header / Progress Bar */}
            <div className="shrink-0 pb-4 border-b border-[var(--border)] space-y-2">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-[#C59B27]/15 border border-[#C59B27]/40 flex items-center justify-center text-[#C59B27]">
                            <Sparkles size={16} />
                        </div>
                        <div>
                            <h3 className="text-sm font-display font-bold text-[var(--text-primary)]">
                                {title}
                            </h3>
                            {subtitle && (
                                <p className="text-xs text-[var(--text-muted)] hidden sm:block">
                                    {subtitle}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-[var(--text-muted)]">
                            {currentIndex + 1} of {totalQuestions}
                        </span>
                        <div className="w-20 sm:w-28 h-1.5 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                            <div 
                                className="h-full bg-gradient-to-r from-[#C59B27] to-[#DDB748] transition-all duration-300 rounded-full"
                                style={{ width: `${progressPercent}%` }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Chat Transcript Area */}
            <div className="flex-1 overflow-y-auto py-5 space-y-5 pr-1.5 focus:outline-none" tabIndex={-1}>
                {/* Draft Restored Banner */}
                {draftRestored && (
                    <div className="flex items-center justify-between p-3 rounded-sm bg-[#C59B27]/10 border border-[#C59B27]/30 text-xs font-mono text-[var(--text-primary)] animate-chat-bubble shadow-sm">
                        <div className="flex items-center gap-2">
                            <Sparkles size={14} className="text-[#C59B27] shrink-0" />
                            <span>Progress auto-saved &amp; restored (Question {currentIndex + 1} of {totalQuestions})</span>
                        </div>
                        <button
                            type="button"
                            onClick={handleClearDraft}
                            className="text-[11px] font-sans text-[var(--text-muted)] hover:text-rose-400 underline cursor-pointer ml-3 shrink-0"
                        >
                            Reset &amp; Start Over
                        </button>
                    </div>
                )}

                {/* Agent Introduction */}
                <div className="flex items-start gap-3 animate-chat-bubble">
                    <div className="w-7 h-7 rounded-full bg-[#C59B27] text-[#0C1017] flex items-center justify-center shrink-0 font-mono text-xs font-bold shadow-sm mt-0.5">
                        BF
                    </div>
                    <div className="p-3.5 rounded-2xl rounded-tl-sm bg-[var(--bg-surface)] border border-[var(--border)] max-w-[85%] text-xs sm:text-sm text-[var(--text-primary)] font-sans shadow-sm leading-relaxed">
                        Welcome to the official Business Faculty Students&apos; Union Alumni Guild. Answer these dynamic prompts at your own pace—each step flows automatically into your verified directory record.
                    </div>
                </div>

                {/* History of Answered Questions */}
                {history.map((item, idx) => (
                    <div key={`${item.questionId}-${idx}`} className="space-y-3">
                        {/* Agent Question */}
                        <div className="flex items-start gap-3">
                            <div className="w-7 h-7 rounded-full bg-[#C59B27] text-[#0C1017] flex items-center justify-center shrink-0 font-mono text-xs font-bold shadow-sm mt-0.5">
                                BF
                            </div>
                            <div className="p-3.5 rounded-2xl rounded-tl-sm bg-[var(--bg-surface)] border border-[var(--border)] max-w-[85%] text-xs sm:text-sm text-[var(--text-primary)] font-sans shadow-sm leading-relaxed">
                                {item.questionText}
                            </div>
                        </div>

                        {/* User Answer Bubble */}
                        <div className="flex items-center justify-end gap-2 group">
                            <button
                                type="button"
                                onClick={() => handleEditQuestion(item.questionId)}
                                className="opacity-0 group-hover:opacity-100 p-1 rounded text-[var(--text-faint)] hover:text-[#C59B27] transition-all text-xs font-mono flex items-center gap-1 cursor-pointer"
                                title="Edit this response"
                            >
                                <Edit2 size={12} />
                                <span>Edit</span>
                            </button>

                            <div className="px-4 py-2.5 rounded-2xl rounded-tr-sm bg-[#C59B27]/15 border border-[#C59B27]/40 text-xs sm:text-sm font-sans font-medium text-[var(--text-primary)] shadow-sm max-w-[80%]">
                                {item.displayAnswer || '—'}
                            </div>
                        </div>
                    </div>
                ))}

                {/* Current Active Question */}
                {currentQuestion && !isCompleted && (
                    <div className="space-y-4">
                        {/* Agent Prompt Bubble */}
                        <div className="flex items-start gap-3">
                            <div className="w-7 h-7 rounded-full bg-[#C59B27] text-[#0C1017] flex items-center justify-center shrink-0 font-mono text-xs font-bold shadow-sm mt-0.5 animate-pulse">
                                BF
                            </div>

                            {isTyping ? (
                                <TypingIndicator />
                            ) : (
                                <div className="space-y-1 max-w-[88%] animate-chat-bubble">
                                    <div className="p-3.5 sm:p-4 rounded-2xl rounded-tl-sm bg-[var(--bg-surface)] border border-[#C59B27]/40 shadow-[0_0_15px_rgba(212,175,55,0.1)] text-xs sm:text-sm text-[var(--text-primary)] font-sans font-medium leading-relaxed">
                                        {typeof currentQuestion.agentMessage === 'function'
                                            ? currentQuestion.agentMessage(values)
                                            : currentQuestion.agentMessage}
                                    </div>

                                    {currentQuestion.agentSubtext && (
                                        <p className="text-[11px] text-[var(--text-muted)] font-sans px-2">
                                            {typeof currentQuestion.agentSubtext === 'function'
                                                ? currentQuestion.agentSubtext(values)
                                                : currentQuestion.agentSubtext}
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* Error Banner */}
            {error && (
                <div className="shrink-0 mb-3 p-3 rounded-sm bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs font-sans flex items-center gap-2 animate-form-shake">
                    <AlertCircle size={15} className="shrink-0" />
                    <span>{error}</span>
                </div>
            )}

            {/* Interactive Answer Input Dock */}
            {currentQuestion && !isTyping && !isCompleted && (
                <div 
                    ref={inputDockRef} 
                    className="shrink-0 pt-3 border-t border-[var(--border)] bg-[var(--bg-surface)] space-y-3 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
                >
                    {/* Render according to question type */}
                    {currentQuestion.type === 'text' && (
                        <div className="flex items-center gap-2">
                            <TextInput
                                ref={inputFocusRef}
                                id={currentQuestion.id}
                                value={currentInput}
                                onChange={(e) => setCurrentInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder={currentQuestion.placeholder || 'Type your response and press Enter...'}
                                className="flex-1"
                                autoFocus
                            />
                            <button
                                type="button"
                                onClick={() => handleAnswer()}
                                disabled={isSubmitting}
                                className="px-4 py-2.5 bg-[#C59B27] hover:bg-[#DDB748] text-[#0C1017] rounded-sm font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_15px_rgba(212,175,55,0.25)] transition-all cursor-pointer min-h-[44px]"
                            >
                                <span>Send</span>
                                <CornerDownLeft size={14} />
                            </button>
                        </div>
                    )}

                    {currentQuestion.type === 'textarea' && (
                        <div className="space-y-2">
                            <TextareaInput
                                ref={inputFocusRef}
                                id={currentQuestion.id}
                                value={currentInput}
                                onChange={(e) => setCurrentInput(e.target.value)}
                                placeholder={currentQuestion.placeholder}
                                rows={3}
                                maxLength={currentQuestion.maxLength || 350}
                                autoFocus
                            />
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                {currentQuestion.aiAssist ? (
                                    <button
                                        type="button"
                                        onClick={handlePolishCurrentInput}
                                        disabled={isPolishing || !currentInput?.trim()}
                                        className="px-3.5 py-2.5 rounded-sm border border-[#C59B27]/40 bg-[#C59B27]/10 hover:bg-[#C59B27]/20 text-[#C59B27] font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer min-h-[44px] disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isPolishing ? (
                                            <>
                                                <Loader2 size={13} className="animate-spin text-[#C59B27]" />
                                                <span>Polishing with AI...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Sparkles size={13} className="text-[#C59B27]" />
                                                <span>✨ Polish with AI</span>
                                            </>
                                        )}
                                    </button>
                                ) : <div />}

                                <button
                                    type="button"
                                    onClick={() => handleAnswer()}
                                    className="px-5 py-2.5 bg-[#C59B27] hover:bg-[#DDB748] text-[#0C1017] rounded-sm font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer min-h-[44px]"
                                >
                                    <span>Confirm Response</span>
                                    <CornerDownLeft size={14} />
                                </button>
                            </div>
                        </div>
                    )}

                    {currentQuestion.type === 'date' && (
                        <div className="flex items-center gap-2">
                            <DatePicker
                                ref={inputFocusRef}
                                id={currentQuestion.id}
                                value={currentInput}
                                onChange={(e) => setCurrentInput(e.target.value)}
                                max={new Date().toISOString().split('T')[0]}
                                className="flex-1"
                            />
                            <button
                                type="button"
                                onClick={() => handleAnswer()}
                                className="px-4 py-2.5 bg-[#C59B27] hover:bg-[#DDB748] text-[#0C1017] rounded-sm font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer min-h-[44px]"
                            >
                                <span>Continue</span>
                                <ArrowRight size={14} />
                            </button>
                        </div>
                    )}

                    {/* Single-select Pill Options (Instant Click & Advance) */}
                    {currentQuestion.type === 'select' && (
                        <div className="flex flex-wrap gap-2 pt-1 max-h-48 overflow-y-auto">
                            {currentQuestion.options.map((opt, oIdx) => {
                                const optVal = typeof opt === 'string' ? opt : opt.value;
                                const optLabel = typeof opt === 'string' ? opt : opt.label;
                                return (
                                    <button
                                        key={optVal}
                                        ref={oIdx === 0 ? firstPillRef : null}
                                        type="button"
                                        onClick={() => handleAnswer(optVal)}
                                        className="px-3.5 py-2.5 rounded-sm border border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[#C59B27] hover:bg-[#C59B27]/10 text-xs font-sans text-[var(--text-primary)] hover:text-[#C59B27] focus:ring-2 focus:ring-[#C59B27] focus:outline-none transition-all flex items-center gap-2 cursor-pointer shadow-sm min-h-[44px]"
                                    >
                                        <span className="font-mono text-[10px] text-[#C59B27]/70 border border-[#C59B27]/30 px-1 rounded">
                                            {oIdx + 1}
                                        </span>
                                        <span>{optLabel}</span>
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {/* Visual Choice Cards */}
                    {currentQuestion.type === 'cards' && (
                        <div className="space-y-3 pt-1">
                            <CardSelect
                                name={currentQuestion.id}
                                options={currentQuestion.options}
                                value={currentInput}
                                onChange={(val) => {
                                    setCurrentInput(val);
                                    handleAnswer(val);
                                }}
                                columns={currentQuestion.columns || 2}
                            />
                        </div>
                    )}

                    {/* Multi-Select Tag Cloud */}
                    {currentQuestion.type === 'tags' && (
                        <div className="space-y-3 pt-1">
                            <TagCloudSelect
                                options={currentQuestion.options}
                                value={Array.isArray(currentInput) ? currentInput : []}
                                onChange={(tags) => setCurrentInput(tags)}
                                max={currentQuestion.max || 5}
                            />
                            <div className="flex items-center justify-between pt-1">
                                <span className="text-[11px] font-mono text-[var(--text-muted)]">
                                    {(currentInput || []).length} selected
                                </span>
                                <button
                                    type="button"
                                    onClick={() => handleAnswer()}
                                    className="px-4 py-2 bg-[#C59B27] hover:bg-[#DDB748] text-[#0C1017] rounded-sm font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer min-h-[44px]"
                                >
                                    <span>Continue With Selection</span>
                                    <ArrowRight size={14} />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Switch / Toggle */}
                    {currentQuestion.type === 'switch' && (
                        <div className="space-y-3 pt-1">
                            <SwitchInput
                                id={currentQuestion.id}
                                title={currentQuestion.switchTitle || 'Enable this option'}
                                description={currentQuestion.switchDescription || ''}
                                checked={!!currentInput}
                                onChange={(checked) => setCurrentInput(checked)}
                            />
                            <div className="flex justify-end gap-2">
                                <button
                                    type="button"
                                    onClick={() => handleAnswer(false)}
                                    className="px-3.5 py-2 rounded-sm border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)] font-mono text-xs uppercase cursor-pointer min-h-[44px]"
                                >
                                    Skip / No
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleAnswer(true)}
                                    className="px-4 py-2 bg-[#C59B27] hover:bg-[#DDB748] text-[#0C1017] rounded-sm font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer min-h-[44px]"
                                >
                                    <span>Yes, Enable</span>
                                    <Check size={14} />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Skip Prompt for Optional Questions */}
                    {!currentQuestion.required && (
                        <div className="flex justify-end pt-1">
                            <button
                                type="button"
                                onClick={() => handleAnswer('')}
                                className="text-[11px] font-mono text-[var(--text-muted)] hover:text-[#C59B27] underline transition-colors cursor-pointer"
                            >
                                Skip this optional question [Esc]
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* Submitting Overlay */}
            {isSubmitting && (
                <div className="shrink-0 p-4 border-t border-[var(--border)] bg-[var(--bg-surface)] flex items-center justify-center gap-2 text-xs font-mono text-[#C59B27]">
                    <Loader2 size={16} className="animate-spin" />
                    <span>Synchronizing responses with verified alumni ledger...</span>
                </div>
            )}
        </div>
    );
};
