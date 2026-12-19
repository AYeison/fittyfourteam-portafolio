(() => {
  const tips = Array.from(document.querySelectorAll('.tips-grid details'));
  tips.forEach(tip => tip.addEventListener('toggle', () => {
    if (!tip.open) return;
    tips.forEach(other => { if (other !== tip) other.open = false; });
  }));
})();
