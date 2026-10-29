'use client';

import React, { forwardRef } from 'react';
import { Calendar, X } from 'lucide-react';

/**
 * DatePicker: Styled native/accessible date picker with calendar icon adornment,
 * min/max boundary support, gold halo focus ring, and clear button.
 */
export const DatePicker = forwardRef(({
    id,
    value,
    onChange,
    min = null,
    max = null,
    error = false,
    disabled = false,
    clearable = true,
    className = '',
    ...rest
}, ref) => {
    const hasValue = !!value;

    return (
        <div className="relative w-full group">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-faint)] group-focus-within:text-[#C59B27] transition-colors">
                <Calendar size={16} />
            </div>

            <input
                ref={ref}
                id={id}
                type="date"
                value={value ?? ''}
                min={min}
                max={max}
                onChange={onChange}
                disabled={disabled}
                aria-invalid={!!error}
                className={`
                    w-full min-h-[44px] py-2.5 sm:py-2 text-base sm:text-sm font-sans rounded-sm
                    bg-[var(--bg-surface)] text-[var(--text-primary)]
                    border transition-all duration-200 outline-none
                    disabled:opacity-50 disabled:cursor-not-allowed
                    pl-10 pr-10
                    ${error 
                        ? 'border-rose-500/80 focus:border-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.15)]' 
                        : 'border-[var(--border)] hover:border-[var(--border-strong)] form-glow-focus'
                    }
                    ${className}
                `}
                {...rest}
            />

            {clearable && hasValue && !disabled && (
                <button
                    type="button"
                    onClick={(e) => {
                        e.preventDefault();
                        if (onChange) onChange({ target: { value: '' } });
                    }}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded text-[var(--text-faint)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
                    title="Clear date"
                    tabIndex={-1}
                >
                    <X size={14} />
                </button>
            )}
        </div>
    );
});

DatePicker.displayName = 'DatePicker';
