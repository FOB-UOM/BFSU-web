'use client';

import React from 'react';

/**
 * SwitchInput: Tactile toggle switch with glass panel styling,
 * descriptive title, subtitle, and accessible switch semantics.
 */
export const SwitchInput = ({
    id,
    checked = false,
    onChange, // (checked: boolean) => void
    title,
    description = null,
    icon: Icon = null,
    disabled = false,
    className = '',
}) => {
    const handleToggle = () => {
        if (!disabled && onChange) {
            onChange(!checked);
        }
    };

    return (
        <div 
            onClick={handleToggle}
            className={`
                flex items-start justify-between gap-4 p-4 rounded-sm border transition-all duration-200 cursor-pointer select-none
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-[var(--border-strong)]'}
                ${checked 
                    ? 'bg-[#C59B27]/5 border-[#C59B27]/60' 
                    : 'bg-[var(--bg-surface)] border-[var(--border)]'
                }
                ${className}
            `}
        >
            <div className="flex items-start gap-3 flex-1 min-w-0">
                {Icon && (
                    <div className={`
                        p-2 rounded-sm shrink-0 transition-colors mt-0.5
                        ${checked ? 'bg-[#C59B27] text-white' : 'bg-[var(--bg-elevated)] text-[var(--text-faint)]'}
                    `}>
                        <Icon size={16} />
                    </div>
                )}
                <div className="space-y-1">
                    <label 
                        htmlFor={id} 
                        className={`text-sm font-sans font-semibold cursor-pointer block ${
                            checked ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                        }`}
                    >
                        {title}
                    </label>
                    {description && (
                        <p className="text-xs text-[var(--text-faint)] font-sans leading-relaxed">
                            {description}
                        </p>
                    )}
                </div>
            </div>

            {/* Switch Pill */}
            <button
                type="button"
                role="switch"
                id={id}
                aria-checked={checked}
                disabled={disabled}
                onClick={(e) => {
                    e.stopPropagation();
                    handleToggle();
                }}
                className={`
                    relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent 
                    transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27]
                    ${checked ? 'bg-[#C59B27]' : 'bg-[var(--bg-elevated)] border-[var(--border)]'}
                    ${disabled ? 'cursor-not-allowed' : ''}
                `}
            >
                <span
                    aria-hidden="true"
                    className={`
                        pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 
                        transition duration-200 ease-in-out
                        ${checked ? 'translate-x-5' : 'translate-x-0'}
                    `}
                />
            </button>
        </div>
    );
};
