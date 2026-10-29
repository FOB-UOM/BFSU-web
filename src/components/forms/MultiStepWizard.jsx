'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { StepperProgress } from './primitives/StepperProgress';
import { ArrowLeft, ArrowRight, Check, Loader2, Sparkles, AlertCircle } from 'lucide-react';

/**
 * MultiStepWizard: State-of-the-art multi-page form orchestrator
 * Features directional slide animations, keyboard shortcuts, draft recovery, focus management, and celebration states.
 */
export const MultiStepWizard = ({
    title,
    subtitle = null,
    steps = [], // Array of { id, title, description, component: (props) => ReactNode, validate: (values) => boolean | Object }
    values = {},
    onChange, // (newValues) => void
    onSubmit, // async (values) => boolean | void
    onClose = null,
    draftKey = null,
    estimatedMinutes = 2,
    submitLabel = 'Submit & Complete',
    celebrationComponent: Celebration = null,
    className = '',
}) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [direction, setDirection] = useState('next'); // 'next' | 'prev'
    const [stepErrors, setStepErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submissionError, setSubmissionError] = useState(null);
    const [isCompleted, setIsCompleted] = useState(false);
    const [draftRestored, setDraftRestored] = useState(false);
    const stepContentRef = useRef(null);

    // Auto-restore draft from localStorage
    useEffect(() => {
        if (!draftKey || typeof window === 'undefined') return;
        try {
            const saved = localStorage.getItem(draftKey);
            if (saved) {
                const parsed = JSON.parse(saved);
                if (parsed && typeof parsed === 'object') {
                    if (parsed._values) {
                        onChange({ ...values, ...parsed._values });
                        if (typeof parsed._step === 'number' && parsed._step >= 0 && parsed._step < steps.length) {
                            setCurrentStep(parsed._step);
                        }
                    } else {
                        // Backward compatibility with raw values object
                        onChange({ ...values, ...parsed });
                    }
                    setDraftRestored(true);
                    setTimeout(() => setDraftRestored(false), 4000);
                }
            }
        } catch {
            // Ignore parse errors
        }
    }, [draftKey]);

    // Auto-save draft on value or step change
    useEffect(() => {
        if (!draftKey || typeof window === 'undefined' || isCompleted) return;
        try {
            localStorage.setItem(draftKey, JSON.stringify({
                _values: values,
                _step: currentStep,
                savedAt: new Date().toISOString()
            }));
        } catch {
            // Ignore quota errors
        }
    }, [draftKey, values, currentStep, isCompleted]);

    const activeStep = steps[currentStep] || {};
    const isLastStep = currentStep === steps.length - 1;

    // Validate the current step
    const validateCurrentStep = useCallback(() => {
        if (!activeStep.validate) return true;
        const errors = activeStep.validate(values);
        if (!errors || Object.keys(errors).length === 0) {
            setStepErrors({});
            return true;
        }
        setStepErrors(errors);
        return false;
    }, [activeStep, values]);

    // Navigate to next step or submit
    const handleNext = useCallback(async () => {
        const isValid = validateCurrentStep();
        if (!isValid) return;

        if (isLastStep) {
            setIsSubmitting(true);
            setSubmissionError(null);
            try {
                const result = await onSubmit(values);
                if (result !== false) {
                    setIsCompleted(true);
                    if (draftKey && typeof window !== 'undefined') {
                        localStorage.removeItem(draftKey);
                    }
                }
            } catch (err) {
                setSubmissionError(err?.message || 'An unexpected error occurred during submission. Please try again.');
            } finally {
                setIsSubmitting(false);
            }
        } else {
            setDirection('next');
            setCurrentStep((prev) => Math.min(steps.length - 1, prev + 1));
            setStepErrors({});
            setSubmissionError(null);
        }
    }, [validateCurrentStep, isLastStep, onSubmit, values, steps.length, draftKey]);

    // Shift focus to the first interactive input of the newly activated step
    useEffect(() => {
        const timer = setTimeout(() => {
            if (stepContentRef.current) {
                stepContentRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                const focusable = stepContentRef.current.querySelector(
                    'input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled]), button[role="radio"]:not([disabled]), button[role="checkbox"]:not([disabled])'
                );
                if (focusable) {
                    focusable.focus();
                }
            }
        }, 120);
        return () => clearTimeout(timer);
    }, [currentStep]);

    // Navigate to previous step
    const handlePrev = useCallback(() => {
        if (currentStep > 0) {
            setDirection('prev');
            setCurrentStep((prev) => Math.max(0, prev - 1));
            setStepErrors({});
            setSubmissionError(null);
        }
    }, [currentStep]);

    // Keyboard-first listener
    useEffect(() => {
        const handleKeyDown = (e) => {
            // Ignore if inside a textarea (unless modifier pressed)
            const targetTag = e.target.tagName.toLowerCase();
            if (targetTag === 'textarea' && !e.ctrlKey && !e.metaKey) return;

            // Submit on Ctrl/Cmd + Enter
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                handleNext();
                return;
            }

            // Advance on plain Enter (if not inside an interactive button/link)
            if (e.key === 'Enter' && targetTag !== 'button' && targetTag !== 'a') {
                e.preventDefault();
                handleNext();
                return;
            }

            // Close on Escape
            if (e.key === 'Escape' && onClose) {
                e.preventDefault();
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleNext, onClose]);

    // Render Celebration View when finished
    if (isCompleted && Celebration) {
        return (
            <div className="animate-celebrate-burst w-full">
                <Celebration values={values} onClose={onClose} />
            </div>
        );
    }

    const StepComponent = activeStep.component;

    return (
        <div className={`w-full flex flex-col justify-between ${className}`}>
            {/* Header / Stepper Bar */}
            <div className="mb-6 space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl sm:text-2xl font-display font-bold text-[var(--text-primary)] tracking-tight">
                            {title}
                        </h2>
                        {subtitle && (
                            <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1 font-sans">
                                {subtitle}
                            </p>
                        )}
                    </div>

                    {draftRestored && (
                        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#C59B27]/10 border border-[#C59B27]/30 text-[#C59B27] text-xs font-mono">
                            <Sparkles size={12} />
                            <span>Draft restored</span>
                        </div>
                    )}
                </div>

                <StepperProgress 
                    steps={steps} 
                    currentStep={currentStep} 
                    estimatedMinutes={estimatedMinutes} 
                />
            </div>

            {/* Screen Reader Step Announcer (A11y Live Region) */}
            <div className="sr-only" aria-live="polite" aria-atomic="true">
                Step {currentStep + 1} of {steps.length}: {activeStep.title}
            </div>

            {/* In-Modal Submission Error Alert Banner */}
            {submissionError && (
                <div 
                    role="alert" 
                    className="mb-4 p-3 rounded-sm bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs font-mono flex items-center gap-2 animate-form-shake"
                >
                    <AlertCircle size={15} className="shrink-0" />
                    <span>{submissionError}</span>
                </div>
            )}

            {/* Active Step Content Container with Directional Keyframe Animation & Focus Ref */}
            <div 
                ref={stepContentRef}
                key={currentStep}
                className={`py-2 min-h-[300px] ${
                    direction === 'next' ? 'animate-form-slide-next' : 'animate-form-slide-prev'
                }`}
            >
                {StepComponent ? (
                    <StepComponent 
                        values={values} 
                        onChange={onChange} 
                        errors={stepErrors} 
                    />
                ) : null}
            </div>

            {/* Bottom Actions Toolbar (Sticky on Mobile with iOS Safe Area Clearance) */}
            <div className="pt-3 sm:pt-6 mt-4 sm:mt-6 border-t border-[var(--border)] flex items-center justify-between gap-3 sticky bottom-0 bg-[var(--bg-surface)]/95 backdrop-blur-md pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:pb-0 -mx-2 sm:mx-0 px-2 sm:px-0 z-20">
                {/* Back Button */}
                <div>
                    {currentStep > 0 ? (
                        <button
                            type="button"
                            onClick={handlePrev}
                            disabled={isSubmitting}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] text-xs font-mono uppercase tracking-wider font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] border border-[var(--border)] rounded-sm transition-all cursor-pointer active:scale-95"
                        >
                            <ArrowLeft size={14} />
                            <span>Back</span>
                        </button>
                    ) : onClose ? (
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-3.5 py-2.5 min-h-[44px] text-xs font-mono uppercase tracking-wider text-[var(--text-faint)] hover:text-[var(--text-muted)] transition-colors cursor-pointer flex items-center"
                        >
                            Remind Later
                        </button>
                    ) : <div />}
                </div>

                {/* Next / Submit Button */}
                <div className="flex items-center gap-3">
                    <span className="hidden sm:inline-block text-[11px] font-mono text-[var(--text-faint)]">
                        {isLastStep ? 'Press ⌘/Ctrl + ↵' : 'Press ↵ to continue'}
                    </span>

                    <button
                        type="button"
                        onClick={handleNext}
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] text-xs font-mono uppercase tracking-wider font-bold bg-[#C59B27] hover:bg-[#DDB748] active:bg-[#B38B20] text-[#0C1017] rounded-sm transition-all shadow-[0_0_15px_rgba(212,175,55,0.25)] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer active:scale-95"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 size={14} className="animate-spin" />
                                <span>Saving...</span>
                            </>
                        ) : isLastStep ? (
                            <>
                                <Check size={14} className="stroke-[3]" />
                                <span>{submitLabel}</span>
                            </>
                        ) : (
                            <>
                                <span>Continue</span>
                                <ArrowRight size={14} />
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};
