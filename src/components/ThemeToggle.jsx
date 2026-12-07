import React from 'react';
import { Monitor, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const OPTIONS = [
    { value: 'system', label: 'System theme', Icon: Monitor },
    { value: 'light', label: 'Light theme', Icon: Sun },
    { value: 'dark', label: 'Dark theme', Icon: Moon },
];

/**
 * Three-way segmented control (System / Light / Dark) with a sliding thumb.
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
        requestAnimationFrame(() => e.currentTarget.querySelector('[aria-checked="true"]')?.focus());
    };

    return (
        <div
            role="radiogroup"
            aria-label="Colour theme"
            onKeyDown={onKeyDown}
            className={`relative inline-flex items-center rounded-full border border-bfsu-line bg-bfsu-subtle/60 p-0.5 ${className}`}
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
                        <Icon size={14} strokeWidth={2} aria-hidden="true" />
                    </button>
                );
            })}
        </div>
    );
};
