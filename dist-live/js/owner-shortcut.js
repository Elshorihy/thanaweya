// Private owner shortcut: Ctrl+Shift+A opens the Cloudflare analytics dashboard.
// It is intentionally invisible to site visitors and does not alter the UI.
window.addEventListener('keydown', function (e) {
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
    e.preventDefault();
    window.open('/owner.html', '_blank', 'noopener,noreferrer');
  }
});
