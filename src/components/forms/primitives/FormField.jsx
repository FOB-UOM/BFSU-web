'use client';

import React from 'react';
import { AlertCircle, HelpCircle } from 'lucide-react';

/**
 * FormField: Accessible, styled wrapper for form inputs
 * Handles label, required indicator, optional badge, helper text, and animated error message
 */
export const FormField = ({
    id,
    label,
    required = false,
    optional = false,
    tooltip = null,
    helperText = null,
    error = null,
    className = '',
    children,
}) => {
    return (
        <div className={`space-y-1.5 w-full ${className}`}>
            {label && (
                <div className="flex items-center justify-between">
                    <label
                        htmlFor={id}
                        className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-muted)] select-none"
                    >
                        <span>{label}</span>
                        {required && <span className="text-[#C59B27] font-serif">*</span>}
                        {tooltip && (
                            <span 
                                title={tooltip}
                                className="cursor-help text-[var(--text-faint)] hover:text-[var(--text-muted)] transition-colors"
                            >
                                <HelpCircle size={12} />
                            </span>
                        )}
                    </label>

                    {optional && !required && (
                        <span className="text-[10px] font-mono tracking-wider text-[var(--text-faint)] uppercase">
                            Optional
                        </span>
                    )}
                </div>
            )}

            <div className="relative">
                {children}
            </div>

            {/* Error Message with Shake Animation */}
            {error && (
                <div 
                    role="alert"
                    className="flex items-center gap-1.5 text-xs text-rose-500 dark:text-rose-400 font-mono animate-form-shake pt-0.5"
                >
                    <AlertCircle size={13} className="shrink-0" />
                    <span>{error}</span>
                </div>
            )}

            {/* Helper Text */}
            {!error && helperText && (
                <p className="text-xs text-[var(--text-faint)] font-sans leading-relaxed">
                    {helperText}
                </p>
            )}
        </div>
    );
};
