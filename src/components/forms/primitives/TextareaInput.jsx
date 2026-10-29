'use client';

import React, { forwardRef } from 'react';

/**
 * TextareaInput: Multiline input with live character counter, gold halo focus,
 * and elegant typography tokens.
 */
export const TextareaInput = forwardRef(({
    id,
    value,
    onChange,
    placeholder,
    rows = 4,
    maxLength = null,
    error = false,
    disabled = false,
    className = '',
    ...rest
}, ref) => {
    const hasValue = value !== undefined && value !== null && String(value).length > 0;
    const charCount = hasValue ? String(value).length : 0;

    return (
        <div className="relative w-full">
            <textarea
                ref={ref}
                id={id}
                rows={rows}
                value={value ?? ''}
                onChange={onChange}
                placeholder={placeholder}
                disabled={disabled}
                maxLength={maxLength}
                aria-invalid={!!error}
                className={`
                    w-full px-3.5 py-2.5 text-base sm:text-sm font-sans rounded-sm resize-y
                    bg-[var(--bg-surface)] text-[var(--text-primary)]
                    border transition-all duration-200 outline-none
                    placeholder:text-[var(--text-faint)]
                    disabled:opacity-50 disabled:cursor-not-allowed
                    ${error 
                        ? 'border-rose-500/80 focus:border-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.15)]' 
                        : 'border-[var(--border)] hover:border-[var(--border-strong)] form-glow-focus'
                    }
                    ${className}
                `}
                {...rest}
            />

            {maxLength && (
                <div className="flex justify-end pt-1 pr-1 pointer-events-none">
                    <span className={`text-[10px] font-mono tracking-wider transition-colors ${
                        charCount >= maxLength * 0.9 
                            ? 'text-amber-500 font-bold' 
                            : 'text-[var(--text-faint)]'
                    }`}>
                        {charCount} / {maxLength}
                    </span>
                </div>
            )}
        </div>
    );
});

TextareaInput.displayName = 'TextareaInput';
