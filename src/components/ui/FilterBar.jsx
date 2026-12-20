import { lazy, Suspense, useId } from 'react';
import { X } from 'lucide-react';

const Choice = lazy(() => import('./Choice'));

export function FilterField({ field, value, onChange }) {
    const id = useId();
    return (
        <div className="filter-field">
            <span id={id}>{field.label}</span>
            <Suspense fallback={<div className="choice-trigger" aria-busy="true">{field.allLabel}</div>}>
                <Choice field={field} labelId={id} value={value} onChange={onChange} />
            </Suspense>
        </div>
    );
}

export const FilterBar = ({ fields, values, onChange, onReset, active, resultText }) => (
    <div role="group" aria-label="Filters" className="mb-10 border-y border-bfsu-line py-5">
        <div className="filter-grid">
            {fields.map(f => (
                <FilterField key={f.key} field={f} value={values[f.key]} onChange={v => onChange(f.key, v)} />
            ))}
        </div>
        <div className="filter-summary">
            <p role="status" aria-live="polite" className="text-sm text-bfsu-muted">{resultText}</p>
            {active && (
                <button
                    type="button"
                    onClick={onReset}
                    className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-xs font-semibold text-bfsu-gold-text transition-colors hover:text-bfsu-ink"
                >
                    <X size={14} aria-hidden="true" /> Clear filters
                </button>
            )}
        </div>
    </div>
);

/** Pill toggle group (used for BA / BPM / FSM and opportunity type). */
export const PillGroup = ({ label, options, value, onChange }) => (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-semibold text-bfsu-muted">{label}</span>
        {options.map((o) => (
            <button
                key={o.id}
                type="button"
                aria-pressed={value === o.id}
                onClick={() => onChange(o.id)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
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
