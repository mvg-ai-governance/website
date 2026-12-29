// Remember only an explicit language choice. Do not redirect localized URLs.
(() => {
  const supported = new Set(['pt-br', 'en', 'es']);
  const key = 'mvg-preferred-language';
  document.querySelectorAll('a[data-language]').forEach(link => {
    link.addEventListener('click', () => {
      const language = link.dataset.language;
      if (!supported.has(language)) return;
      try { localStorage.setItem(key, language); } catch (_) { /* Storage may be unavailable. */ }
      // Keep existing deep links and campaign parameters when switching languages.
      const target = new URL(link.href);
      target.search = window.location.search;
      target.hash = window.location.hash;
      link.href = target.href;
    });
  });
  if (window.location.pathname !== '/') return;
  let preferred;
  try { preferred = localStorage.getItem(key); } catch (_) { /* Browser preference is sufficient. */ }
  if (!supported.has(preferred)) {
    const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
    preferred = languages.map(value => {
      const primary = String(value || '').toLowerCase().split('-')[0];
      return primary === 'pt' ? 'pt-br' : primary;
    }).find(language => supported.has(language)) || 'en';
  }
  window.location.replace('/' + preferred + '/' + window.location.search + window.location.hash);
})();
