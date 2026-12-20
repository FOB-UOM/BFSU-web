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
    window.addEventListener('storage', e => { if (e.key === key) update(read()); });
}
export function toggleRain() {
    update(!paused);
    try { localStorage.setItem(key, String(paused)); } catch { /* Session only */ }
}
export const useRainPaused = () => useSyncExternalStore(subscribe, () => paused, () => false);
