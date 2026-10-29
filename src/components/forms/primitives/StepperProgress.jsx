'use client';

import React from 'react';
import { Check, Clock } from 'lucide-react';

/**
 * StepperProgress: Top header progress bar for multi-step wizards
 * Displays progress percentage, active step title, completed badges, and estimated duration.
 */
export const StepperProgress = ({
    steps = [], // [{ title, description }]
    currentStep = 0,
    estimatedMinutes = null,
    className = '',
}) => {
    const totalSteps = steps.length;
    const progressPercent = totalSteps > 0 
        ? Math.min(100, Math.round(((currentStep + 1) / totalSteps) * 100))
        : 0;

    const activeStepInfo = steps[currentStep] || {};

    return (
        <div className={`w-full space-y-3 ${className}`}>
            {/* Top metadata row */}
            <div className="flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[#C59B27]/15 text-[#C59B27] border border-[#C59B27]/30 uppercase tracking-wider">
                        Step {String(currentStep + 1).padStart(2, '0')} / {String(totalSteps).padStart(2, '0')}
                    </span>
                    <span className="text-[var(--text-primary)] font-semibold truncate hidden sm:inline">
                        {activeStepInfo.title}
                    </span>
                </div>

                <div className="flex items-center gap-3 text-[var(--text-faint)]">
                    {estimatedMinutes && (
                        <span className="flex items-center gap-1 text-[11px]">
                            <Clock size={12} />
                            <span>~{estimatedMinutes} min</span>
                        </span>
                    )}
                    <span className="font-bold text-[#C59B27]">
                        {progressPercent}%
                    </span>
                </div>
            </div>

            {/* Glowing continuous progress bar */}
            <div className="relative w-full h-1.5 bg-[var(--bg-elevated)] rounded-full overflow-hidden border border-[var(--border)]">
                <div 
                    className="h-full bg-gradient-to-r from-[#C59B27] via-[#DDB748] to-[#F3CA52] rounded-full transition-all duration-300 ease-out shadow-[0_0_10px_rgba(212,175,55,0.5)]"
                    style={{ width: `${progressPercent}%` }}
                />
            </div>

            {/* Step Breadcrumb Indicators */}
            <div className="hidden sm:grid grid-cols-3 gap-2 pt-1">
                {steps.map((step, idx) => {
                    const isCompleted = idx < currentStep;
                    const isActive = idx === currentStep;

                    return (
                        <div 
                            key={step.title || idx}
                            className={`flex items-center gap-2 text-xs transition-colors duration-200 ${
                                isActive 
                                    ? 'text-[var(--text-primary)] font-semibold' 
                                    : isCompleted 
                                        ? 'text-[var(--text-muted)]' 
                                        : 'text-[var(--text-faint)] opacity-60'
                            }`}
                        >
                            <div className={`
                                w-4 h-4 rounded-full flex items-center justify-center text-[10px] shrink-0 font-mono
                                ${isCompleted 
                                    ? 'bg-[#C59B27] text-white' 
                                    : isActive 
                                        ? 'border-2 border-[#C59B27] text-[#C59B27] font-bold' 
                                        : 'border border-[var(--border)] text-[var(--text-faint)]'
                                }
                            `}>
                                {isCompleted ? <Check size={10} className="stroke-[3]" /> : idx + 1}
                            </div>
                            <span className="truncate">{step.title}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
