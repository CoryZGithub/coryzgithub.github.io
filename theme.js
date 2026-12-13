// Run before the stylesheet so the first paint and hero request match the preference.
(() => {
  const system = matchMedia('(prefers-color-scheme: dark)');
  const key = 'portfolio-theme';
  let preference, button;
  try {
    preference = localStorage.getItem(key);
  } catch { /* Storage can be disabled. */ }

  function applyTheme() {
    const dark = preference === 'dark' || (preference !== 'light' && system.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]').content = dark ? '#020b2b' : '#e4f4ff';
    if (button) {
      button.setAttribute('aria-pressed', String(dark));
      button.title = dark ? 'Switch to light mode' : 'Switch to night mode';
    }
  }

  applyTheme();
  const hero = document.createElement('link');
  hero.rel = 'preload';
  hero.as = 'image';
  hero.fetchPriority = 'high';
  hero.href = document.documentElement.dataset.theme === 'dark' ? '/tampa-night.webp' : '/tampa.webp';
  document.head.append(hero);

  system.addEventListener('change', applyTheme);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      preference = event.newValue;
      applyTheme();
    }
  });
  document.addEventListener('DOMContentLoaded', () => {
    button = document.querySelector('.theme');
    button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">
      <path class="moon" d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14ZM17 3v5m-2.5-2.5h5"/>
      <g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g>
    </svg>`;
    applyTheme();
    button.hidden = false;
    button.addEventListener('click', () => {
      preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      try {
        localStorage.setItem(key, preference);
      } catch { /* Keep the choice for this page. */ }
    });
  });
})();
