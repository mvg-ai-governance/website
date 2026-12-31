// The reading page opens its own print-oriented view in a separate tab.
// No duplicate policy text or PDF asset is required.
(() => {
  const url = new URL(window.location.href);
  if (url.searchParams.get('print') !== '1') return;
  document.documentElement.classList.add('policy-print-view');
  const button = document.querySelector('[data-policy-print-again]');
  if (button) {
    button.hidden = false;
    button.addEventListener('click', () => window.print());
  }
  const printWhenReady = async () => {
    try { if (document.fonts) await document.fonts.ready; } catch (_) {}
    window.print();
  };
  if (document.readyState === 'complete') printWhenReady();
  else window.addEventListener('load', printWhenReady, {once:true});
})();
