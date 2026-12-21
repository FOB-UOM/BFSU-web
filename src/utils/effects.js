// The legacy key preserves earlier choices across all seasons.
import { useSyncExternalStore } from 'react';

const key = 'bfsu-rain-paused';
function read() {
    try { return localStorage.getItem(key) === 'true'; } catch { return false; }
}
let paused = read();
const listeners = new Set();
function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
function update(value) {
    paused = value;
    listeners.forEach(fn => fn());
}
if (typeof window !== 'undefined') {
    window.addEventListener('storage', e => { if (e.key === key || e.key === null) update(read()); });
}
export function toggleEffects() {
    update(!paused);
    try { localStorage.setItem(key, String(paused)); } catch { /* Session only */ }
}
export const useEffectsPaused = () => useSyncExternalStore(subscribe, () => paused, () => false);
