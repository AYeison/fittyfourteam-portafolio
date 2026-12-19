(() => {
  const products = Array.isArray(window.BIOBIO_PRODUCTS) ? window.BIOBIO_PRODUCTS : [];
  const productById = id => products.find(product => product.id === id);
  const money = value => '$' + String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const escapeHtml = value => String(value).replace(/[&<>'"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]);
  const readList = key => {
    try {
      const value = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  };
  const writeList = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  };
  let cart = readList('biobio-cart')
    .filter(item => item && productById(item.id))
    .map(item => ({ id: item.id, quantity: Math.min(99, Math.max(1, Math.floor(Number(item.quantity) || 1))) }));
  let wishlist = readList('biobio-wishlist').filter(id => productById(id));

  const cartTotal = () => cart.reduce((sum, item) => {
    const product = productById(item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const cartStatus = message => {
    let status = document.querySelector('[data-cart-status]');
    if (!status) {
      status = document.createElement('p');
      status.className = 'form-status';
      status.dataset.cartStatus = '';
      status.setAttribute('aria-live', 'polite');
      const anchor = document.querySelector('[data-product-add]') || document.querySelector('#carrito');
      if (anchor) anchor.insertAdjacentElement('afterend', status);
      else document.body.appendChild(status);
    }
    status.textContent = message;
  };

  const updateWishlistButtons = () => {
    document.querySelectorAll('[data-wishlist-toggle]').forEach(button => {
      const id = button.dataset.wishlistToggle;
      const product = productById(id);
      if (!product) return;
      const active = wishlist.includes(id);
      button.setAttribute('aria-pressed', String(active));
      button.setAttribute('aria-label', `${active ? 'Quitar' : 'Guardar'} ${product.name} ${active ? 'de' : 'en'} favoritos`);
      if (button.hasAttribute('data-product-wishlist')) button.textContent = active ? 'Guardado' : 'Guardar en favoritos';
      else if (button.hasAttribute('data-wishlist-remove')) button.textContent = 'Quitar';
      else button.textContent = active ? 'Guardado' : 'Favorito';
    });
  };

  const renderCheckout = () => {
    const container = document.querySelector('[data-checkout-items]');
    if (!container) return;
    container.innerHTML = cart.map(item => {
      const product = productById(item.id);
      if (!product) return '';
      return `<div class="checkout-item"><span>${escapeHtml(product.name)} × ${item.quantity}</span><strong>${money(product.price * item.quantity)}</strong></div>`;
    }).join('');
    const empty = document.querySelector('[data-checkout-empty]');
    if (empty) empty.hidden = cart.length > 0;
    document.querySelectorAll('[data-checkout-total]').forEach(node => { node.textContent = `Total: ${money(cartTotal())}`; });
    const submit = document.querySelector('[data-checkout-submit]');
    if (submit) submit.disabled = cart.length === 0;
  };

  const updateCart = () => {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelectorAll('[data-cart-count]').forEach(node => { node.textContent = String(count); });
    const container = document.querySelector('[data-cart-items]');
    if (container) {
      container.innerHTML = cart.map(item => {
        const product = productById(item.id);
        if (!product) return '';
        const name = escapeHtml(product.name);
        const id = escapeHtml(product.id);
        return `<div class="cart-item"><div><a href="producto.html?id=${encodeURIComponent(product.id)}">${name}</a><span class="cart-item-price">${money(product.price)} c/u</span></div><div class="quantity-controls" role="group" aria-label="Cantidad de ${name}"><button type="button" data-cart-decrease="${id}" aria-label="Disminuir cantidad de ${name}">−</button><span>${item.quantity}</span><button type="button" data-cart-increase="${id}" aria-label="Aumentar cantidad de ${name}">+</button></div><strong>${money(product.price * item.quantity)}</strong><button type="button" data-remove-cart="${id}">Eliminar</button></div>`;
      }).join('');
    }
    const total = cartTotal();
    document.querySelectorAll('[data-cart-total]').forEach(node => { node.textContent = `Total: ${money(total)}`; });
    const empty = document.querySelector('[data-cart-empty]');
    if (empty) empty.hidden = cart.length > 0;
    document.querySelectorAll('[data-checkout-link]').forEach(link => {
      link.setAttribute('aria-disabled', String(cart.length === 0));
    });
    renderCheckout();
  };

  const updateWishlist = () => {
    const items = wishlist.map(id => productById(id)).filter(Boolean);
    document.querySelectorAll('[data-wishlist-count]').forEach(node => { node.textContent = String(items.length); });
    document.querySelectorAll('[data-wishlist-count-label]').forEach(node => { node.textContent = `${items.length} ${items.length === 1 ? 'producto' : 'productos'}`; });
    const container = document.querySelector('[data-wishlist-items]');
    if (container) {
      container.innerHTML = items.map(product => `<div class="wishlist-item"><div><a href="producto.html?id=${encodeURIComponent(product.id)}">${escapeHtml(product.name)}</a><span>${money(product.price)}</span></div><div class="product-actions"><button class="btn btn-primary" type="button" data-add-product="${escapeHtml(product.id)}">Añadir al carrito</button><button class="btn btn-secondary" type="button" data-wishlist-toggle="${escapeHtml(product.id)}" data-wishlist-remove aria-pressed="true">Quitar</button></div></div>`).join('');
    }
    const empty = document.querySelector('[data-wishlist-empty]');
    if (empty) empty.hidden = items.length > 0;
    updateWishlistButtons();
  };

  const addProduct = (id, amount = 1) => {
    const product = productById(id);
    if (!product) return;
    const quantity = Math.min(99, Math.max(1, Math.floor(Number(amount) || 1)));
    const existing = cart.find(item => item.id === id);
    if (existing) existing.quantity = Math.min(99, existing.quantity + quantity);
    else cart.push({ id, quantity });
    writeList('biobio-cart', cart);
    updateCart();
    cartStatus(`Producto añadido al carrito: ${product.name}`);
  };

  const changeCart = (id, difference) => {
    const item = cart.find(item => item.id === id);
    if (!item) return;
    item.quantity += difference;
    if (item.quantity <= 0) cart = cart.filter(cartItem => cartItem.id !== id);
    else item.quantity = Math.min(99, item.quantity);
    writeList('biobio-cart', cart);
    updateCart();
  };

  const toggleWishlist = id => {
    const product = productById(id);
    if (!product) return;
    const removing = wishlist.includes(id);
    wishlist = removing ? wishlist.filter(item => item !== id) : [...wishlist, id];
    writeList('biobio-wishlist', wishlist);
    updateWishlist();
    cartStatus(removing ? `Producto quitado de favoritos: ${product.name}` : `Producto guardado en favoritos: ${product.name}`);
  };

  const setGalleryImage = button => {
    const mainImage = document.querySelector('[data-product-image] img');
    if (!mainImage) return;
    mainImage.src = button.dataset.galleryImage;
    mainImage.alt = button.dataset.galleryAlt || document.querySelector('[data-product-name]')?.textContent || 'Producto';
    document.querySelectorAll('[data-gallery-image]').forEach(item => {
      item.setAttribute('aria-pressed', String(item === button));
    });
  };

  const renderProductPage = () => {
    const productPage = document.querySelector('[data-product-name]');
    if (!productPage || !products.length) return;
    const requested = new URLSearchParams(window.location.search).get('id');
    const product = products.find(item => item.id === requested) || products[0];
    productPage.textContent = product.name;
    document.querySelector('[data-product-category]').textContent = product.category;
    document.querySelector('[data-product-price]').textContent = money(product.price);
    document.querySelector('[data-product-description]').textContent = product.description;
    const specs = document.querySelector('[data-product-specs]');
    if (specs) {
      specs.innerHTML = (product.specs || []).map(item => `<li>${escapeHtml(item)}</li>`).join('');
      specs.hidden = false;
    }
    const images = Array.isArray(product.images) && product.images.length ? product.images : [product.image];
    const mainImage = document.querySelector('[data-product-image] img');
    if (mainImage) {
      mainImage.src = `assets/images/${product.image}`;
      mainImage.alt = product.name;
    }
    const thumbnails = document.querySelector('[data-product-thumbnails]');
    if (thumbnails) {
      thumbnails.innerHTML = images.map((filename, index) => {
        const alt = `${product.name}, vista ${index + 1}`;
        return `<button class="product-thumbnail" type="button" data-gallery-image="assets/images/${escapeHtml(filename)}" data-gallery-alt="${escapeHtml(alt)}" aria-label="Ver imagen ${index + 1} de ${escapeHtml(product.name)}" aria-pressed="${index === 0}"><img src="assets/images/${escapeHtml(filename)}" alt="" width="1000" height="750" loading="lazy" decoding="async" /></button>`;
      }).join('');
      thumbnails.hidden = false;
    }
    const quantityField = document.querySelector('[data-product-quantity-field]');
    if (quantityField) quantityField.hidden = false;
    const addButton = document.querySelector('[data-product-add]');
    if (addButton) {
      addButton.dataset.addProduct = product.id;
      addButton.hidden = false;
    }
    const wishlistButton = document.querySelector('[data-product-wishlist]');
    if (wishlistButton) {
      wishlistButton.dataset.wishlistToggle = product.id;
      wishlistButton.hidden = false;
    }
    document.title = `${product.name}: BIOBIO Technology`;
    updateWishlistButtons();
  };

  document.addEventListener('click', event => {
    const target = event.target;
    if (!target.closest) return;
    const galleryButton = target.closest('[data-gallery-image]');
    if (galleryButton) {
      setGalleryImage(galleryButton);
      return;
    }
    const addButton = target.closest('[data-add-product]');
    if (addButton) {
      const quantity = addButton.hasAttribute('data-product-add') ? document.querySelector('[data-product-quantity]')?.value : 1;
      addProduct(addButton.dataset.addProduct, quantity);
      return;
    }
    const removeButton = target.closest('[data-remove-cart]');
    if (removeButton) {
      cart = cart.filter(item => item.id !== removeButton.dataset.removeCart);
      writeList('biobio-cart', cart);
      updateCart();
      return;
    }
    const decreaseButton = target.closest('[data-cart-decrease]');
    if (decreaseButton) {
      changeCart(decreaseButton.dataset.cartDecrease, -1);
      return;
    }
    const increaseButton = target.closest('[data-cart-increase]');
    if (increaseButton) {
      changeCart(increaseButton.dataset.cartIncrease, 1);
      return;
    }
    const wishlistButton = target.closest('[data-wishlist-toggle]');
    if (wishlistButton) {
      toggleWishlist(wishlistButton.dataset.wishlistToggle);
      return;
    }
    const checkoutLink = target.closest('[data-checkout-link]');
    if (checkoutLink && checkoutLink.getAttribute('aria-disabled') === 'true') {
      event.preventDefault();
      cartStatus('Agrega al menos un producto antes de continuar al checkout.');
    }
  });

  const checkoutForm = document.querySelector('[data-checkout-form]');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', event => {
      event.preventDefault();
      const status = checkoutForm.querySelector('[data-checkout-status]');
      if (!cart.length) {
        status.textContent = 'Agrega al menos un producto antes de continuar.';
        return;
      }
      if (!checkoutForm.checkValidity()) {
        checkoutForm.reportValidity();
        status.textContent = 'Revisa los campos obligatorios.';
        return;
      }
      const total = cartTotal();
      const reference = `DEMO-${Date.now().toString().slice(-6)}`;
      const confirmation = document.querySelector('[data-checkout-confirmation]');
      if (confirmation) {
        confirmation.innerHTML = `<h2>Pedido de demostración completado</h2><p>Referencia: <strong>${reference}</strong></p><p>Total de demostración: <strong>${money(total)}</strong></p><p>No se realizó ningún cargo ni envío.</p>`;
        confirmation.hidden = false;
        confirmation.focus();
      }
      status.textContent = 'Demostración completada. No se realizó ningún cargo ni envío.';
      checkoutForm.reset();
      cart = [];
      writeList('biobio-cart', cart);
      updateCart();
    });
  }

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

  const catalog = document.querySelector('[data-catalog]');
  if (catalog) {
    const cards = Array.from(catalog.querySelectorAll('[data-product-card]'));
    const grid = catalog.querySelector('.product-grid');
    const searchInput = catalog.querySelector('[data-catalog-search]');
    const minInput = document.querySelector('#filter-min');
    const maxInput = document.querySelector('#filter-max');
    const sortSelect = catalog.querySelector('[data-sort]');
    const urlQuery = new URLSearchParams(window.location.search).get('q') || '';
    if (searchInput) searchInput.value = urlQuery;
    let category = '';
    const applyFilters = () => {
      const query = (searchInput ? searchInput.value : urlQuery).trim().toLowerCase();
      const min = Number(minInput?.value || 0);
      const max = Number(maxInput?.value || Infinity);
      cards.forEach(card => {
        const price = Number(card.dataset.price);
        const matches = (!category || card.dataset.category === category)
          && (!query || card.dataset.search.includes(query))
          && price >= min && price <= max;
        card.hidden = !matches;
      });
      const visible = cards.filter(card => !card.hidden);
      const sort = sortSelect?.value || 'relevance';
      if (sort === 'price-asc') visible.sort((a, b) => Number(a.dataset.price) - Number(b.dataset.price));
      if (sort === 'price-desc') visible.sort((a, b) => Number(b.dataset.price) - Number(a.dataset.price));
      if (sort === 'name') visible.sort((a, b) => a.querySelector('h2').textContent.localeCompare(b.querySelector('h2').textContent));
      visible.forEach(card => grid.appendChild(card));
      const count = catalog.querySelector('[data-result-count]');
      if (count) count.textContent = `${visible.length} ${visible.length === 1 ? 'producto' : 'productos'}`;
      const empty = catalog.querySelector('[data-empty-state]');
      if (empty) empty.hidden = visible.length > 0;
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
    searchInput?.addEventListener('input', applyFilters);
    sortSelect?.addEventListener('change', applyFilters);
    document.querySelector('[data-clear-filters]')?.addEventListener('click', () => {
      category = '';
      if (searchInput) searchInput.value = '';
      if (minInput) minInput.value = '';
      if (maxInput) maxInput.value = '';
      if (sortSelect) sortSelect.value = 'relevance';
      document.querySelectorAll('.category-list [data-category]').forEach(button => {
        const active = button.dataset.category === '';
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      applyFilters();
    });
    applyFilters();
  }

  renderProductPage();
  updateCart();
  updateWishlist();
})();
