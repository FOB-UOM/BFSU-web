'use client';

import React from 'react';
import { Check } from 'lucide-react';

/**
 * CardSelect: Interactive visual choice cards (far superior to standard radio/checkbox).
 * Supports single-select or multi-select, icons, subtitles, and keyboard shortcut badges.
 */
export const CardSelect = ({
    name,
    options = [], // [{ value, label, description, icon: LucideIcon, shortcut: '1' }]
    value, // string for single-select, string[] for multi-select
    onChange, // (newValue) => void
    multiple = false,
    columns = 2, // 1 | 2 | 3 | 4
    error = false,
    disabled = false,
    className = '',
}) => {
    const isSelected = (optVal) => {
        if (multiple) {
            return Array.isArray(value) && value.includes(optVal);
        }
        return value === optVal;
    };

    const handleSelect = (optVal) => {
        if (disabled) return;
        if (multiple) {
            const currentArr = Array.isArray(value) ? [...value] : [];
            const idx = currentArr.indexOf(optVal);
            if (idx > -1) {
                currentArr.splice(idx, 1);
            } else {
                currentArr.push(optVal);
            }
            onChange(currentArr);
        } else {
            onChange(optVal);
        }
    };

    const gridCols = {
        1: 'grid-cols-1',
        2: 'grid-cols-1 sm:grid-cols-2',
        3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
        4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    }[columns] || 'grid-cols-1 sm:grid-cols-2';

    return (
        <div 
            role={multiple ? 'group' : 'radiogroup'}
            className={`grid ${gridCols} gap-3 w-full ${className}`}
        >
            {options.map((option, index) => {
                const optVal = option.value;
                const optLabel = option.label || optVal;
                const optDesc = option.description;
                const Icon = option.icon;
                const shortcut = option.shortcut || (index < 9 ? String(index + 1) : null);
                const selected = isSelected(optVal);

                return (
                    <button
                        key={optVal}
                        type="button"
                        role={multiple ? 'checkbox' : 'radio'}
                        aria-checked={selected}
                        disabled={disabled}
                        onClick={() => handleSelect(optVal)}
                        className={`
                            relative text-left p-4 rounded-sm border transition-all duration-200
                            flex flex-col justify-between group cursor-pointer select-none
                            ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:-translate-y-0.5'}
                            ${selected 
                                ? 'bg-[#C59B27]/10 dark:bg-[#C59B27]/15 border-[#C59B27] shadow-[0_0_20px_rgba(212,175,55,0.18)]' 
                                : 'bg-[var(--bg-surface)] border-[var(--border)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]'
                            }
                            ${error && !selected ? 'border-rose-500/50' : ''}
                        `}
                    >
                        {/* Top row: Icon and Selection Badge */}
                        <div className="flex items-start justify-between w-full mb-2">
                            <div className={`
                                p-2 rounded-sm transition-colors duration-200
                                ${selected 
                                    ? 'bg-[#C59B27] text-white shadow-sm' 
                                    : 'bg-[var(--bg-elevated)] text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                                }
                            `}>
                                {Icon ? <Icon size={18} /> : <span className="font-mono text-xs font-bold">{shortcut}</span>}
                            </div>

                            <div className="flex items-center gap-1.5">
                                {shortcut && (
                                    <span className="hidden sm:inline-block text-[10px] font-mono uppercase px-1.5 py-0.5 rounded border border-[var(--border)] text-[var(--text-faint)] group-hover:text-[var(--text-muted)]">
                                        Key {shortcut}
                                    </span>
                                )}

                                <div className={`
                                    w-5 h-5 rounded-full flex items-center justify-center transition-all duration-200 border
                                    ${selected 
                                        ? 'bg-[#C59B27] border-[#C59B27] text-white scale-100' 
                                        : 'border-[var(--border-strong)] bg-transparent opacity-40 scale-90 group-hover:opacity-80'
                                    }
                                `}>
                                    <Check size={12} className={`transition-opacity ${selected ? 'opacity-100' : 'opacity-0'}`} />
                                </div>
                            </div>
                        </div>

                        {/* Text Content */}
                        <div className="w-full">
                            <h4 className={`text-sm font-sans font-semibold transition-colors ${
                                selected ? 'text-[var(--text-primary)] font-bold' : 'text-[var(--text-secondary)]'
                            }`}>
                                {optLabel}
                            </h4>
                            {optDesc && (
                                <p className="text-xs text-[var(--text-faint)] mt-1 font-sans leading-relaxed line-clamp-2">
                                    {optDesc}
                                </p>
                            )}
                        </div>
                    </button>
                );
            })}
        </div>
    );
};
