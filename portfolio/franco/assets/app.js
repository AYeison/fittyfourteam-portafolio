(() => {
  const dialog = document.querySelector('[data-art-dialog]');
  if (dialog && typeof dialog.showModal !== 'function') {
    document.querySelectorAll('[data-lightbox]').forEach(button => {
      button.addEventListener('click', () => window.open(button.dataset.image, '_blank', 'noopener'));
    });
  }
})();
