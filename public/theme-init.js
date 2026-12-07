/* Runs synchronously in <head> BEFORE first paint so there is never a flash of the wrong theme.
   Kept as a tiny external file (not inline) so the Content-Security-Policy can stay strict.
   Storage key and default must match src/context/ThemeContext.jsx. */
(function () {
  var theme = 'system';
  try {
    var saved = localStorage.getItem('bfsu-theme');
    if (saved === 'light' || saved === 'dark' || saved === 'system') theme = saved;
  } catch (e) {}
  var dark = theme === 'dark' || (theme === 'system' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  var root = document.documentElement;
  if (dark) root.classList.add('dark');
  root.setAttribute('data-theme', theme);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', dark ? '#0A0A0A' : '#FAF9F6');
})();
