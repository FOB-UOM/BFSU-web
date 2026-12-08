// Theme colours are CSS variables (see src/index.css) so every component adapts to
// Light / Dark automatically — no `dark:` prefixes needed in most places.
const rgb = (name) => `rgb(var(${name}) / <alpha-value>)`;

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bfsu: {
          // Static brand colours (identical in both themes)
          dark: '#0A0A0A',
          primary: '#2D1B10', // deep maroon
          gold: '#D4AF37', // metallic gold — use as a FILL; for gold TEXT use `gold-text`
          accent: '#FFD700',
          // Theme-aware semantic tokens
          bg: rgb('--bg'),
          subtle: rgb('--bg-subtle'),
          solid: rgb('--surface-solid'),
          ink: rgb('--ink'),
          muted: rgb('--muted'),
          'gold-text': rgb('--gold-text'),
          btn: rgb('--btn'),
          'btn-fg': rgb('--btn-fg'),
          'btn-hover': rgb('--btn-hover'),
          surface: 'var(--surface)',
          line: 'var(--line)',
          'line-strong': 'var(--line-strong)',
          // Back-compat aliases for the old dark-only names
          glass: 'var(--surface)',
          'glass-border': 'var(--line)',
        },
      },
      fontFamily: {
        sans: ['Outfit', '"Noto Sans Sinhala"', '"Noto Sans Tamil"', 'system-ui', 'sans-serif'],
        serif: ['"Iowan Old Style"', '"Palatino Linotype"', 'Palatino', '"Book Antiqua"', 'Georgia', '"Times New Roman"', 'serif'],
      },
      boxShadow: {
        soft: 'var(--shadow-soft)',
        lift: 'var(--shadow-lift)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translate3d(0, 16px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
        'fade-in': { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        drawer: {
          '0%': { opacity: '0', transform: 'translate3d(0, -8px, 0) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0) scale(1)' },
        },
      },
      animation: {
        rise: 'rise 0.8s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.6s ease-out both',
        drawer: 'drawer 0.22s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
