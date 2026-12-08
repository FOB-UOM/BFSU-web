// Shared theme persistence & migration logic.
// Storage key and default MUST match public/theme-init.js.

export const THEME_STORAGE_KEY = 'bfsu-theme';
export const DEFAULT_THEME = 'light';
export const THEMES = ['light', 'dark'];

/** Normalize any raw stored value into a valid theme ('light' | 'dark'). */
export const normalizeTheme = (value) => (value === 'dark' ? 'dark' : DEFAULT_THEME);

/**
 * Read the saved theme from storage, defaulting to Light for new visitors
 * and migrating any previously saved 'system' preference to 'light'.
 */
export const readAndMigrateTheme = (storage) => {
    if (!storage) return DEFAULT_THEME;
    try {
        const saved = storage.getItem(THEME_STORAGE_KEY);
        if (saved === 'dark') return 'dark';
        if (saved === 'system') {
            try {
                storage.setItem(THEME_STORAGE_KEY, DEFAULT_THEME);
            } catch {
                /* ignore write errors in restricted storage */
            }
            return DEFAULT_THEME;
        }
        return DEFAULT_THEME;
    } catch {
        return DEFAULT_THEME;
    }
};
