import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

// Storage key + default MUST match public/theme-init.js
const STORAGE_KEY = 'bfsu-theme';
const DEFAULT_THEME = 'system';
const THEMES = ['system', 'light', 'dark'];

const ThemeContext = createContext(null);

const readStored = () => {
    try {
        const v = window.localStorage.getItem(STORAGE_KEY);
        return THEMES.includes(v) ? v : DEFAULT_THEME;
    } catch {
        return DEFAULT_THEME; // private mode / blocked storage
    }
};

const systemPrefersDark = () =>
    typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-color-scheme: dark)').matches
        : false;

export const ThemeProvider = ({ children }) => {
    const [theme, setThemeState] = useState(readStored);
    const [systemDark, setSystemDark] = useState(systemPrefersDark);

    const resolved = theme === 'system' ? (systemDark ? 'dark' : 'light') : theme;

    // Follow the OS setting live while in "system" mode
    useEffect(() => {
        if (!window.matchMedia) return undefined;
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        const onChange = (e) => setSystemDark(e.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    // Keep other open tabs in sync
    useEffect(() => {
        const onStorage = (e) => {
            if (e.key === STORAGE_KEY) setThemeState(THEMES.includes(e.newValue) ? e.newValue : DEFAULT_THEME);
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, []);

    // Apply to <html>
    useEffect(() => {
        const root = document.documentElement;
        root.classList.toggle('dark', resolved === 'dark');
        root.setAttribute('data-theme', theme);
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', resolved === 'dark' ? '#0A0A0A' : '#FAF9F6');
    }, [theme, resolved]);

    const setTheme = useCallback((next) => {
        const value = THEMES.includes(next) ? next : DEFAULT_THEME;
        setThemeState(value);
        try {
            window.localStorage.setItem(STORAGE_KEY, value);
        } catch {
            /* storage unavailable: the choice still applies for this visit */
        }
    }, []);

    const value = useMemo(() => ({ theme, resolved, setTheme, themes: THEMES }), [theme, resolved, setTheme]);

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
    return ctx;
};
