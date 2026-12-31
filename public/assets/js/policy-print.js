// A user-initiated action opens the browser's native Print / Save as PDF dialog.
document.querySelectorAll('[data-policy-print]').forEach(button => {
  button.addEventListener('click', () => window.print());
  button.hidden = false;
});
