'use client';

import React, { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * SelectInput: Premium styled select dropdown matching BFSU design tokens
 */
export const SelectInput = forwardRef(({
    id,
    value,
    onChange,
    options = [], // [{ value: '...', label: '...' }] or string[]
    placeholder = 'Select an option...',
    leftIcon: LeftIcon = null,
    error = false,
    disabled = false,
    className = '',
    ...rest
}, ref) => {
    return (
        <div className="relative w-full group">
            {LeftIcon && (
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-faint)] group-focus-within:text-[#C59B27] transition-colors">
                    <LeftIcon size={16} />
                </div>
            )}

            <select
                ref={ref}
                id={id}
                value={value ?? ''}
                onChange={onChange}
                disabled={disabled}
                aria-invalid={!!error}
                className={`
                    w-full min-h-[44px] py-2.5 sm:py-2 text-base sm:text-sm font-sans rounded-sm appearance-none cursor-pointer
                    bg-[var(--bg-surface)] text-[var(--text-primary)]
                    border transition-all duration-200 outline-none
                    disabled:opacity-50 disabled:cursor-not-allowed
                    ${LeftIcon ? 'pl-10' : 'pl-3.5'}
                    pr-10
                    ${error 
                        ? 'border-rose-500/80 focus:border-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.15)]' 
                        : 'border-[var(--border)] hover:border-[var(--border-strong)] form-glow-focus'
                    }
                    ${className}
                `}
                {...rest}
            >
                {placeholder && (
                    <option value="" disabled className="bg-[var(--bg-surface)] text-[var(--text-faint)]">
                        {placeholder}
                    </option>
                )}
                {options.map((opt) => {
                    const optValue = typeof opt === 'object' ? opt.value : opt;
                    const optLabel = typeof opt === 'object' ? opt.label : opt;
                    return (
                        <option 
                            key={optValue} 
                            value={optValue}
                            className="bg-[var(--bg-surface)] text-[var(--text-primary)] py-1"
                        >
                            {optLabel}
                        </option>
                    );
                })}
            </select>

            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-faint)] group-hover:text-[var(--text-muted)] group-focus-within:text-[#C59B27] transition-colors">
                <ChevronDown size={15} />
            </div>
        </div>
    );
});

SelectInput.displayName = 'SelectInput';
