import { createContext, useContext, useEffect, useState } from 'react';
import { available, labels } from '../data/seasons';
import { seasonAt } from '../utils/seasons';
import { useEffectsPaused } from '../utils/effects';

const Season = createContext('rain');
export const useSeason = () => useContext(Season);
const requested = import.meta.env.DEV ? new URLSearchParams(location.search).get('season') : null;

export function SeasonProvider({ children }) {
    const [current, setCurrent] = useState(() => seasonAt().active);
    const [override, setOverride] = useState(available.includes(requested) ? requested : null);
    const [failed, setFailed] = useState(false);
    const paused = useEffectsPaused();
    const scene = failed ? 'rain' : override || current;
    useEffect(() => {
        let timer;
        function refresh() {
            clearTimeout(timer);
            const {active, remaining} = seasonAt();
            setCurrent(active);
            timer = setTimeout(refresh, remaining);
        }
        const fallback = () => setFailed(true);
        refresh();
        window.addEventListener('pageshow', refresh);
        document.addEventListener('visibilitychange', refresh);
        window.addEventListener('seasonerror', fallback);
        return () => {
            clearTimeout(timer);
            window.removeEventListener('pageshow', refresh);
            document.removeEventListener('visibilitychange', refresh);
            window.removeEventListener('seasonerror', fallback);
        };
    }, []);
    useEffect(() => { setFailed(false); }, [override, current]);

    return <Season.Provider value={scene}>
        <div data-season={scene} data-effects={paused ? 'paused' : 'on'}>
            {children}
            {import.meta.env.DEV && requested && <details className="preview-weather">
                <summary>Preview</summary>
                {['auto', ...available].map(id => <button key={id} type="button"
                    aria-pressed={id === (override || 'auto')}
                    onClick={() => { setFailed(false); setOverride(id === 'auto' ? null : id); }}>
                    {id === 'auto' ? 'Colombo date' : labels[id]}
                </button>)}
            </details>}
        </div>
    </Season.Provider>;
}
