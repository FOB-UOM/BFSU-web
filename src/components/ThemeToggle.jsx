import { glassEvents } from '../utils/glass';
import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const OPTIONS = [
    { value: 'light', label: 'Light theme', Icon: Sun },
    { value: 'dark', label: 'Dark theme', Icon: Moon },
];

/**
 * Two-way segmented control (Light / Dark) with a sliding thumb.
 * Exposed to assistive tech as a radio group; arrow keys move between options.
 */
export const ThemeToggle = ({ className = '' }) => {
    const { theme, setTheme } = useTheme();
    const index = Math.max(0, OPTIONS.findIndex((o) => o.value === theme));

    const onKeyDown = (e) => {
        if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
        e.preventDefault();
        const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
        const next = OPTIONS[(index + dir + OPTIONS.length) % OPTIONS.length];
        setTheme(next.value);
        // move focus to the newly selected radio
        const target = e.currentTarget;
        requestAnimationFrame(() => target.querySelector('[aria-checked="true"]')?.focus());
    };

    return (
        <div
            role="radiogroup" {...glassEvents}
            aria-label="Colour theme"
            onKeyDown={onKeyDown}
            className={`theme-picker relative inline-flex items-center p-0.5 ${className}`}
        >
            {/* sliding thumb */}
            <span
                aria-hidden="true"
                className="absolute left-0.5 top-0.5 h-7 w-7 rounded-full bg-bfsu-solid shadow-soft transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `translateX(${index * 100}%)` }}
            />
            {OPTIONS.map(({ value, label, Icon }) => {
                const active = theme === value;
                return (
                    <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        aria-label={label}
                        title={label}
                        tabIndex={active ? 0 : -1}
                        onClick={() => setTheme(value)}
                        className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full transition-colors duration-200 ${
                            active ? 'text-bfsu-gold-text' : 'text-bfsu-muted hover:text-bfsu-ink'
                        }`}
                    >
                        <Icon size={16} strokeWidth={2} aria-hidden="true" />
                    </button>
                );
            })}
        </div>
    );
};
