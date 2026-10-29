'use client';

import React, { forwardRef } from 'react';
import { X } from 'lucide-react';

/**
 * TextInput: Premium styled input with ambient gold halo focus,
 * optional left/right icons, clear button, and live character counter.
 */
export const TextInput = forwardRef(({
    id,
    type = 'text',
    value,
    onChange,
    placeholder,
    leftIcon: LeftIcon = null,
    rightIcon: RightIcon = null,
    clearable = false,
    onClear = null,
    error = false,
    disabled = false,
    maxLength = null,
    className = '',
    autoFocus = false,
    ...rest
}, ref) => {
    const hasValue = value !== undefined && value !== null && String(value).length > 0;
    const charCount = hasValue ? String(value).length : 0;

    return (
        <div className="relative w-full group">
            {LeftIcon && (
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-faint)] group-focus-within:text-[#C59B27] transition-colors">
                    <LeftIcon size={16} />
                </div>
            )}

            <input
                ref={ref}
                id={id}
                type={type}
                value={value ?? ''}
                onChange={onChange}
                placeholder={placeholder}
                disabled={disabled}
                maxLength={maxLength}
                autoFocus={autoFocus}
                aria-invalid={!!error}
                className={`
                    w-full min-h-[44px] py-2.5 sm:py-2 text-base sm:text-sm font-sans rounded-sm
                    bg-[var(--bg-surface)] text-[var(--text-primary)]
                    border transition-all duration-200 outline-none
                    placeholder:text-[var(--text-faint)]
                    disabled:opacity-50 disabled:cursor-not-allowed
                    ${LeftIcon ? 'pl-10' : 'pl-3.5'}
                    ${RightIcon || clearable || maxLength ? 'pr-12' : 'pr-3.5'}
                    ${error 
                        ? 'border-rose-500/80 focus:border-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.15)]' 
                        : 'border-[var(--border)] hover:border-[var(--border-strong)] form-glow-focus'
                    }
                    ${className}
                `}
                {...rest}
            />

            {/* Right side adornments: Clear button, RightIcon, or Char counter */}
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 pointer-events-none">
                {clearable && hasValue && !disabled && (
                    <button
                        type="button"
                        onClick={(e) => {
                            e.preventDefault();
                            if (onClear) onClear();
                            else if (onChange) onChange({ target: { value: '' } });
                        }}
                        className="pointer-events-auto p-0.5 rounded text-[var(--text-faint)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors"
                        title="Clear field"
                        tabIndex={-1}
                    >
                        <X size={13} />
                    </button>
                )}

                {RightIcon && (
                    <span className="text-[var(--text-faint)] group-focus-within:text-[#C59B27] transition-colors">
                        <RightIcon size={16} />
                    </span>
                )}

                {maxLength && (
                    <span className={`text-[10px] font-mono tracking-wider transition-colors ${
                        charCount >= maxLength * 0.9 
                            ? 'text-amber-500 font-bold' 
                            : 'text-[var(--text-faint)]'
                    }`}>
                        {charCount}/{maxLength}
                    </span>
                )}
            </div>
        </div>
    );
});

TextInput.displayName = 'TextInput';
