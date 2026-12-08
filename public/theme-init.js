/* Runs synchronously in <head> BEFORE first paint so there is never a flash of the wrong theme.
   Kept as a tiny external file (not inline) so the Content-Security-Policy can stay strict.
   Storage key and default must match src/utils/theme.js and src/context/ThemeContext.jsx. */
(function () {
  var STORAGE_KEY = 'bfsu-theme';
  var theme = 'light';
  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark') {
      theme = 'dark';
    } else if (saved === 'system') {
      theme = 'light';
      localStorage.setItem(STORAGE_KEY, 'light');
    } else if (saved === 'light') {
      theme = 'light';
    }
  } catch (e) {}
  var dark = theme === 'dark';
  var root = document.documentElement;
  if (dark) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  root.setAttribute('data-theme', theme);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', dark ? '#0A0A0A' : '#FAF9F6');
})();
