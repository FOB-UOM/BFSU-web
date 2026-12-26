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
