/* Saved appearance with a soft reveal; the film remains a separate live layer. */
(() => {
  if (window.NamsTheme) return;
  const root = document.documentElement;
  const storageKey = 'nams-hero-theme';
  const valid = value => value === 'dark' || value === 'light';
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch {}
  const work = /^\/work(?:\/|\/index\.html|\.html)?$/.test(location.pathname);
  const dark = !work && matchMedia('(prefers-color-scheme: dark)').matches;
  let mode = valid(saved) ? saved : dark ? 'dark' : 'light';
  let wantedMode = mode;
  let activeTransition = null;
  let settleTimer;
  const apply = (next, persist = true) => {
    mode = next;
    root.dataset.theme = next;
    root.style.colorScheme = next;
    if (persist) { try { localStorage.setItem(storageKey, next); } catch {} }
    window.dispatchEvent(new CustomEvent('nams:themechange', {detail:{theme:next}}));
  };
  const finish = () => { delete root.dataset.themeMotion; };
  const set = (next, event) => {
    if (!valid(next) || next === wantedMode) return;
    wantedMode = next;
    clearTimeout(settleTimer);
    // A second click takes effect immediately rather than being discarded.
    if (activeTransition) {
      activeTransition.skipTransition();
      apply(next);
      return;
    }
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = matchMedia('(pointer: coarse)').matches;
    const canReveal = document.startViewTransition && window.CSS?.registerProperty
      && !reduced && !coarse && innerWidth >= 768 && !document.hidden;
    if (!canReveal) {
      if (!reduced && !document.hidden) root.dataset.themeMotion = 'fade';
      else finish();
      apply(next);
      settleTimer = setTimeout(finish, 520);
      return;
    }
    const bounds = event?.currentTarget?.getBoundingClientRect();
    const x = event?.clientX || (bounds ? bounds.left + bounds.width / 2 : innerWidth - 48);
    const y = event?.clientY || (bounds ? bounds.top + bounds.height / 2 : 48);
    root.style.setProperty('--theme-x', `${x}px`);
    root.style.setProperty('--theme-y', `${y}px`);
    root.style.setProperty('--theme-radius', `${Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)) + 96}px`);
    root.dataset.themeMotion = 'reveal';
    try {
      const transition = document.startViewTransition(() => apply(wantedMode));
      activeTransition = transition;
      transition.finished.catch(() => {}).finally(() => {
        if (activeTransition !== transition) return;
        activeTransition = null;
        finish();
      });
    } catch {
      activeTransition = null;
      root.dataset.themeMotion = 'fade';
      apply(next);
      settleTimer = setTimeout(finish, 520);
    }
  };
  window.NamsTheme = {get:() => mode, set};
  apply(mode, false);
  window.addEventListener('storage', event => {
    if (event.key === storageKey && valid(event.newValue)) {
      wantedMode = event.newValue;
      activeTransition?.skipTransition();
      apply(event.newValue, false);
    }
  });
})();
