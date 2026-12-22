import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { glassEvents } from '../utils/glass';

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const dark = theme === 'dark';
    const target = dark ? 'light' : 'dark';
    const label = 'Switch to ' + target + ' mode';
    const Icon = dark ? Sun : Moon;
    return <button className="theme-switch utility liquid" type="button" {...glassEvents}
        title={label} aria-label={label} onClick={() => setTheme(target)}>
        <Icon key={theme} size={21} strokeWidth={1.65} aria-hidden="true" />
    </button>;
}
