import React from 'react';
import { ChevronDown, X } from 'lucide-react';

/**
 * Accessible filter row built from native <select>s (best mobile UX, full keyboard + screen-reader support).
 *   fields : [{ key, label, options: [{ id, label }] }]  — an "All" option is added automatically
 *   values : { [key]: id }   onChange(key, id)   onReset()   resultText: live-region message
 */
export const FilterBar = ({ fields, values, onChange, onReset, active, resultText }) => (
    <div role="group" aria-label="Filters" className="mb-10 border-y border-bfsu-line py-5">
        <div className="flex flex-wrap items-end gap-x-5 gap-y-4">
            {fields.map((f) => (
                <label key={f.key} className="flex min-w-[9.5rem] flex-1 flex-col gap-1.5 sm:flex-none">
                    <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-bfsu-muted">{f.label}</span>
                    <span className="relative">
                        <select
                            value={values[f.key]}
                            onChange={(e) => onChange(f.key, e.target.value)}
                            className="h-11 w-full appearance-none rounded-full border border-bfsu-line-strong bg-bfsu-bg pl-4 pr-10 text-sm font-medium text-bfsu-ink transition-colors hover:border-bfsu-gold-text focus-visible:outline-none"
                        >
                            <option value="all">{f.allLabel || 'All'}</option>
                            {f.options.map((o) => (
                                <option key={o.id} value={o.id}>{o.label}</option>
                            ))}
                        </select>
                        <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-bfsu-muted" />
                    </span>
                </label>
            ))}
            {active && (
                <button
                    type="button"
                    onClick={onReset}
                    className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-xs font-semibold uppercase tracking-wider text-bfsu-gold-text transition-colors hover:text-bfsu-ink"
                >
                    <X size={14} aria-hidden="true" /> Clear filters
                </button>
            )}
        </div>
        <p role="status" aria-live="polite" className="mt-4 text-sm text-bfsu-muted">{resultText}</p>
    </div>
);

/** Pill toggle group (used for BA / BPM / FSM and opportunity type). */
export const PillGroup = ({ label, options, value, onChange }) => (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-bfsu-muted">{label}</span>
        {options.map((o) => (
            <button
                key={o.id}
                type="button"
                aria-pressed={value === o.id}
                onClick={() => onChange(o.id)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors duration-200 ${
                    value === o.id
                        ? 'border-transparent bg-bfsu-btn text-bfsu-btn-fg'
                        : 'border-bfsu-line text-bfsu-muted hover:border-bfsu-line-strong hover:text-bfsu-ink'
                }`}
            >
                {o.label}
            </button>
        ))}
    </div>
);
