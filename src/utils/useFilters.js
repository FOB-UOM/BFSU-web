import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

/** Filter state kept in the URL (?dept=DS&year=2026) so filtered views can be shared and survive reloads. */
export const useFilters = (keys) => {
    const [params, setParams] = useSearchParams();
    const values = useMemo(() => Object.fromEntries(keys.map((k) => [k, params.get(k) || 'all'])), [params, keys]);
    const set = useCallback(
        (key, value) =>
            setParams(
                (prev) => {
                    const next = new URLSearchParams(prev);
                    if (!value || value === 'all') next.delete(key);
                    else next.set(key, value);
                    return next;
                },
                { replace: true, preventScrollReset: true }
            ),
        [setParams]
    );
    const reset = useCallback(() => setParams({}, { replace: true, preventScrollReset: true }), [setParams]);
    const active = keys.some((k) => values[k] !== 'all');
    return { values, set, reset, active };
};
