import { createContext, useContext, useEffect, useState } from 'react';
import { available } from '../data/seasons';
import { seasonAt } from '../utils/seasons';
import { useEffectsPaused } from '../utils/effects';

const Season = createContext('rain');
export const useSeason = () => useContext(Season);
const Choice = createContext(null);
export const useSeasonChoice = () => useContext(Choice);
const sessionKey = 'bfsu-season';
function sessionChoice() {
    try {
        const id = sessionStorage.getItem(sessionKey);
        return available.includes(id) ? id : null;
    } catch { return null; }
}

export function SeasonProvider({ children, preview }) {
    const [current, setCurrent] = useState(() => seasonAt().active);
    const [override, setOverride] = useState(preview || sessionChoice);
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

    function choose(id) {
        setFailed(false);
        setOverride(id);
        if (preview) return;
        try {
            if (id) sessionStorage.setItem(sessionKey,id);
            else sessionStorage.removeItem(sessionKey);
        } catch { /* Navigation still preserves this choice in memory. */ }
    }

    return <Season.Provider value={scene}>
        <Choice.Provider value={{current, override, choose}}>
            <div data-season={scene} data-effects={paused ? 'paused' : 'on'}>
                {children}
            </div>
        </Choice.Provider>
    </Season.Provider>;
}
