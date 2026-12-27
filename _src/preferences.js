// Apply saved preferences before the first paint, even if hydration is delayed.
(() => {
  const root = document.documentElement;
  const storageKey = 'nams-hero-theme';
  const valid = value => value === 'dark' || value === 'light';
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch {}
  const work = /^\/work(?:\/|\/index\.html|\.html)?$/.test(location.pathname);
  const dark = !work && matchMedia('(prefers-color-scheme: dark)').matches;
  const mode = valid(saved) ? saved : dark ? 'dark' : 'light';
  root.dataset.theme = mode;
  root.style.colorScheme = mode;

  const key = 'nams-locale';
  const validLocale = value => value === 'ko' || value === 'en';
  let locale = 'ko';
  try {
    const saved = localStorage.getItem(key);
    if (validLocale(saved)) locale = saved;
    else if (saved) localStorage.setItem(key, locale);
  } catch {}
  root.lang = locale;
})();
