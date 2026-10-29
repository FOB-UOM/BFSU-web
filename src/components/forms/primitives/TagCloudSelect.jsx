'use client';

import React from 'react';
import { Check, Plus } from 'lucide-react';

/**
 * TagCloudSelect: Tactile chip cloud for choosing tags, skills, or industry domains.
 */
export const TagCloudSelect = ({
    options = [], // string[] or [{ value, label }]
    value = [], // string[]
    onChange, // (newValues: string[]) => void
    max = null,
    error = false,
    disabled = false,
    className = '',
}) => {
    const selectedValues = Array.isArray(value) ? value : [];

    const toggleTag = (tagVal) => {
        if (disabled) return;
        const exists = selectedValues.includes(tagVal);
        if (exists) {
            onChange(selectedValues.filter((v) => v !== tagVal));
        } else {
            if (max && selectedValues.length >= max) return;
            onChange([...selectedValues, tagVal]);
        }
    };

    return (
        <div className={`space-y-2 w-full ${className}`}>
            <div className="flex flex-wrap gap-2">
                {options.map((opt) => {
                    const tagVal = typeof opt === 'object' ? opt.value : opt;
                    const tagLabel = typeof opt === 'object' ? opt.label : opt;
                    const isSelected = selectedValues.includes(tagVal);

                    return (
                        <button
                            key={tagVal}
                            type="button"
                            disabled={disabled}
                            onClick={() => toggleTag(tagVal)}
                            className={`
                                inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-sans
                                transition-all duration-150 select-none cursor-pointer border
                                ${disabled ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'}
                                ${isSelected
                                    ? 'bg-[#C59B27] text-white border-[#C59B27] shadow-sm font-semibold'
                                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]'
                                }
                            `}
                        >
                            {isSelected ? (
                                <Check size={12} className="stroke-[2.5]" />
                            ) : (
                                <Plus size={12} className="text-[var(--text-faint)]" />
                            )}
                            <span>{tagLabel}</span>
                        </button>
                    );
                })}
            </div>

            {max && (
                <p className="text-[11px] font-mono text-[var(--text-faint)]">
                    Selected: {selectedValues.length} / {max} maximum
                </p>
            )}
        </div>
    );
};
