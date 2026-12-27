/* One saved language across the archive. Text updates through React after hydration. */
(() => {
  if (window.NamsLocale) return;
  const key = 'nams-locale';
  const valid = value => value === 'ko' || value === 'en';
  let locale = document.documentElement.lang;
  const apply = (next, persist = true) => {
    if (!valid(next)) return;
    locale = next;
    document.documentElement.lang = next;
    if (persist) { try { localStorage.setItem(key, next); } catch {} }
    window.dispatchEvent(new CustomEvent('nams:localechange', {detail:{locale:next}}));
  };
  window.NamsLocale = {get:() => locale, set:next => apply(next)};
  window.addEventListener('storage', event => {
    if (event.key === key && valid(event.newValue)) apply(event.newValue, false);
  });
})();
