// Copy the published Pix key without collecting payment data.
(() => {
  const button = document.getElementById('copy-pix');
  const key = document.getElementById('pix-key');
  const feedback = document.getElementById('copy-feedback');
  if (!button || !key || !feedback) return;
  button.addEventListener('click', async () => {
    const value = key.textContent.trim();
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(value);
      feedback.textContent = button.dataset.copied;
    } catch (_) {
      // Keep the visible key selectable if clipboard permissions are unavailable.
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(key);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      feedback.textContent = button.dataset.copyFailed;
    }
  });
})();
