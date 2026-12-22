import { flushSync } from 'react-dom';
import React, { useLayoutEffect, createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
    THEME_STORAGE_KEY,
    DEFAULT_THEME,
    THEMES,
    normalizeTheme,
    readAndMigrateTheme,
} from '../utils/theme';

const ThemeContext = createContext(null);

function getInitialTheme() {
    try { return readAndMigrateTheme(window.localStorage); } catch { return DEFAULT_THEME; }
}

export const ThemeProvider = ({ children, preview }) => {
    const [theme, setThemeState] = useState(preview || getInitialTheme);

    // Keep other open tabs in sync (also normalizing any legacy 'system' value to 'light')
    useEffect(() => {
        if (preview) return;
        const onStorage = (e) => {
            if (e.key === THEME_STORAGE_KEY) {
                setThemeState(normalizeTheme(e.newValue));
            }
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, [preview]);

    // Apply to <html>
    useLayoutEffect(() => {
        const root = document.documentElement;
        const isDark = theme === 'dark';
        root.classList.toggle('dark', isDark);
        root.setAttribute('data-theme', theme);
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', isDark ? '#0A0A0A' : '#FAF9F6');
    }, [theme]);

    const setTheme = useCallback((next) => {
        const value = normalizeTheme(next);
        if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.startViewTransition(async () => {
                flushSync(() => setThemeState(value));
                const photo = document.querySelector('.campus');
                if (photo) await Promise.race([
                    photo.decode().catch(() => {}),
                    new Promise(resolve => setTimeout(resolve, 450)),
                ]);
            });
        } else {
            setThemeState(value);
        }
        if (preview) return;
        try {
            window.localStorage.setItem(THEME_STORAGE_KEY, value);
        } catch {
            /* storage unavailable: the choice still applies for this visit */
        }
    }, [preview]);

    const value = useMemo(
        () => ({ theme, resolved: theme, setTheme, themes: THEMES }),
        [theme, setTheme]
    );

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
    return ctx;
};
