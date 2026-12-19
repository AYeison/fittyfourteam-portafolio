(() => {
  const products = Array.isArray(window.BIOBIO_PRODUCTS) ? window.BIOBIO_PRODUCTS : [];
  const money = value => '$' + String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const escapeHtml = value => String(value).replace(/[&<>'"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]);
  const readCart = () => {
    try {
      const value = JSON.parse(localStorage.getItem('biobio-cart') || '[]');
      return Array.isArray(value) ? value.filter(item => item && products.some(product => product.id === item.id)) : [];
    } catch {
      return [];
    }
  };
  let cart = readCart();
  const saveCart = () => {
    try { localStorage.setItem('biobio-cart', JSON.stringify(cart)); } catch {}
  };
  const cartStatus = message => {
    let status = document.querySelector('[data-cart-status]');
    if (!status) {
      status = document.createElement('p');
      status.className = 'form-status';
      status.dataset.cartStatus = '';
      status.setAttribute('aria-live', 'polite');
      const anchor = document.querySelector('[data-product-add]') || document.querySelector('#carrito');
      anchor?.insertAdjacentElement('afterend', status);
    }
    status.textContent = message;
  };
  const updateCart = () => {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelectorAll('[data-cart-count]').forEach(node => { node.textContent = String(count); });
    const container = document.querySelector('[data-cart-items]');
    const total = cart.reduce((sum, item) => {
      const product = products.find(product => product.id === item.id);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
    document.querySelectorAll('[data-cart-total]').forEach(node => { node.textContent = `Total: ${money(total)}`; });
    const empty = document.querySelector('[data-cart-empty]');
    if (empty) empty.hidden = cart.length > 0;
    if (container) {
      container.innerHTML = cart.map(item => {
        const product = products.find(product => product.id === item.id);
        if (!product) return '';
        return `<div class="cart-item"><span>${escapeHtml(product.name)} × ${item.quantity}</span><span>${money(product.price * item.quantity)}</span><button type="button" data-remove-cart="${escapeHtml(product.id)}">Eliminar</button></div>`;
      }).join('');
    }
  };
  const addProduct = id => {
    const product = products.find(product => product.id === id);
    if (!product) return;
    const existing = cart.find(item => item.id === id);
    if (existing) existing.quantity += 1;
    else cart.push({ id, quantity: 1 });
    saveCart();
    updateCart();
    cartStatus(`Producto añadido al carrito: ${product.name}`);
  };
  document.querySelectorAll('[data-add-product]').forEach(button => {
    button.addEventListener('click', () => addProduct(button.dataset.addProduct));
  });
  document.querySelector('[data-cart-items]')?.addEventListener('click', event => {
    const button = event.target.closest('[data-remove-cart]');
    if (!button) return;
    cart = cart.filter(item => item.id !== button.dataset.removeCart);
    saveCart();
    updateCart();
  });

  const themeToggle = document.querySelector('.theme-toggle');
  if (themeToggle) {
    let theme = 'dark';
    try { theme = localStorage.getItem('biobio-theme') || 'dark'; } catch {}
    document.documentElement.dataset.theme = theme;
    themeToggle.setAttribute('aria-pressed', String(theme === 'light'));
    themeToggle.addEventListener('click', () => {
      theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      document.documentElement.dataset.theme = theme;
      themeToggle.setAttribute('aria-pressed', String(theme === 'light'));
      try { localStorage.setItem('biobio-theme', theme); } catch {}
    });
  }

  const productPage = document.querySelector('[data-product-name]');
  if (productPage && products.length) {
    const requested = new URLSearchParams(window.location.search).get('id');
    const product = products.find(item => item.id === requested) || products[0];
    productPage.textContent = product.name;
    document.querySelector('[data-product-category]').textContent = product.category;
    document.querySelector('[data-product-price]').textContent = money(product.price);
    document.querySelector('[data-product-description]').textContent = product.description;
    const productImage = document.querySelector('[data-product-image] img');
    productImage.src = `assets/images/${product.image}`;
    productImage.alt = product.name;
    const addButton = document.querySelector('[data-product-add]');
    addButton.dataset.addProduct = product.id;
    addButton.hidden = false;
    document.title = `${product.name}: BIOBIO Technology`;
  }

  const cards = Array.from(document.querySelectorAll('[data-product-card]'));
  if (cards.length) {
    let category = '';
    const minInput = document.querySelector('#filter-min');
    const maxInput = document.querySelector('#filter-max');
    const applyFilters = () => {
      const query = (new URLSearchParams(window.location.search).get('q') || '').toLowerCase();
      const min = Number(minInput?.value || 0);
      const max = Number(maxInput?.value || Infinity);
      let visible = 0;
      cards.forEach(card => {
        const price = Number(card.dataset.price);
        const matches = (!category || card.dataset.category === category)
          && (!query || card.dataset.search.includes(query))
          && price >= min && price <= max;
        card.hidden = !matches;
        if (matches) visible += 1;
      });
      const count = document.querySelector('[data-result-count]');
      if (count) count.textContent = `${visible} productos`;
      const empty = document.querySelector('[data-empty-state]');
      if (empty) empty.hidden = visible > 0;
    };
    document.querySelectorAll('.category-list [data-category]').forEach(button => {
      button.addEventListener('click', () => {
        category = button.dataset.category;
        document.querySelectorAll('.category-list [data-category]').forEach(item => {
          const active = item === button;
          item.classList.toggle('active', active);
          item.setAttribute('aria-pressed', String(active));
        });
        applyFilters();
      });
    });
    document.querySelector('[data-price-filter]')?.addEventListener('submit', event => {
      event.preventDefault();
      applyFilters();
    });
    applyFilters();
  }
  updateCart();
})();
