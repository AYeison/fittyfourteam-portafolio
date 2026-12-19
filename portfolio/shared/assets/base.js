(() => {
  const spanish = document.documentElement.lang !== 'en';
  const header = document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav-toggle');
  if (header && navToggle) {
    const closeNav = () => {
      header.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', spanish ? 'Abrir menú' : 'Open menu');
    };
    navToggle.addEventListener('click', () => {
      const open = header.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? (spanish ? 'Cerrar menú' : 'Close menu') : (spanish ? 'Abrir menú' : 'Open menu'));
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeNav();
    });
    document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', closeNav));
  }

  document.querySelectorAll('[data-year]').forEach(node => {
    node.textContent = String(new Date().getFullYear());
  });

  const formMessage = (form, message) => {
    const status = form.querySelector('[data-form-status]');
    if (status) status.textContent = message;
  };
  document.querySelectorAll('[data-newsletter]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        formMessage(form, spanish ? 'Revisa el correo electrónico.' : 'Check your email address.');
        return;
      }
      formMessage(form, spanish
        ? 'Gracias por tu interés. Conecta la newsletter a tu proveedor antes de publicar.'
        : 'Thank you for your interest. Connect the newsletter to your provider before publishing.');
      form.reset();
    });
  });
  document.querySelectorAll('[data-contact-form]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        formMessage(form, spanish ? 'Revisa los campos obligatorios.' : 'Check the required fields.');
        return;
      }
      formMessage(form, spanish
        ? 'Formulario validado. El envío requiere conectar un servicio de correo.'
        : 'Form validated. Sending requires an email service connection.');
    });
  });

  const params = new URLSearchParams(window.location.search);
  const contactForm = document.querySelector('[data-contact-form]');
  if (contactForm) {
    const message = contactForm.querySelector('textarea[name="message"]');
    const service = params.get('servicio');
    const artwork = params.get('obra');
    const order = params.get('pedido');
    if (service && message) message.value = `Quiero agendar: ${service}`;
    if (artwork && message) message.value = `Me interesa: ${artwork}`;
    if (order && message) message.value = `Quiero pedir: ${order}`;
    if (service) {
      const select = contactForm.querySelector('select[name="service"]');
      if (select) {
        const option = Array.from(select.options).find(item => item.textContent === service || item.value === service);
        if (option) select.value = option.value;
      }
    }
  }

  const dialog = document.querySelector('[data-art-dialog]');
  if (dialog && typeof dialog.showModal === 'function') {
    const dialogImage = dialog.querySelector('[data-dialog-image]');
    const dialogTitle = dialog.querySelector('[data-dialog-title]');
    const dialogCaption = dialog.querySelector('[data-dialog-caption]');
    document.querySelectorAll('[data-lightbox]').forEach(button => {
      button.addEventListener('click', () => {
        const alt = button.dataset.alt || '';
        dialogImage.src = button.dataset.image;
        dialogImage.alt = alt;
        dialogTitle.textContent = alt;
        dialogCaption.textContent = spanish ? 'Imagen ampliada desde la galería.' : 'Expanded gallery image.';
        dialog.showModal();
      });
    });
    dialog.querySelector('[data-dialog-close]')?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
  }
})();
