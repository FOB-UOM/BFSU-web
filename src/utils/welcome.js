// Session-scoped welcome animation gating.
// Shows once per browsing session, never replays on internal navigation,
// and skips automatically when the user prefers reduced motion.

export const WELCOME_SESSION_KEY = 'bfsu-welcome-shown';

export const WELCOME_TIMING = {
    exitStartMs: 1000,
    unmountMs: 1400,
};

export const shouldShowWelcome = ({ storage, reducedMotion = false } = {}) => {
    if (reducedMotion) return false;
    if (!storage) return true;
    try {
        return storage.getItem(WELCOME_SESSION_KEY) !== '1';
    } catch {
        return true;
    }
};

export const markWelcomeShown = (storage) => {
    if (!storage) return;
    try {
        storage.setItem(WELCOME_SESSION_KEY, '1');
    } catch {
        /* ignore restricted storage */
    }
};
