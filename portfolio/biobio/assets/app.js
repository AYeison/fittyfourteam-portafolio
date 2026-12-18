/* BIOBIO Technology — tema (persistente) y carrito de demostración */
(() => {
  'use strict'
  const saved = localStorage.getItem('biobio-theme')
  if (saved) document.documentElement.dataset.theme = saved
  else document.documentElement.dataset.theme = 'dark'

  document.addEventListener('click', (e) => {
    const t = e.target.closest('.theme-toggle')
    if (!t) return
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    localStorage.setItem('biobio-theme', next)
  })

  const badge = document.querySelector('.cart .badge')
  if (badge) {
    badge.textContent = localStorage.getItem('biobio-cart') || '0'
    document.addEventListener('click', (e) => {
      const add = e.target.closest('.add')
      if (!add || add.disabled) return
      const n = (parseInt(localStorage.getItem('biobio-cart') || '0', 10) || 0) + 1
      localStorage.setItem('biobio-cart', String(n))
      badge.textContent = String(n)
      add.textContent = 'Añadido ✓'
      setTimeout(() => { add.textContent = 'Añadir' }, 900)
    })
  }

  // Filtro de precio en la tienda (estático: filtra tarjetas por data-price)
  const form = document.querySelector('[data-price-filter]')
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const min = parseInt(form.querySelector('[name=min]').value || '0', 10) || 0
      const max = parseInt(form.querySelector('[name=max]').value || '999999', 10) || 999999
      document.querySelectorAll('.product').forEach((card) => {
        const price = parseInt(card.dataset.price || '0', 10)
        card.style.display = price >= min && price <= max ? '' : 'none'
      })
    })
  }

  // Filtro por categoría (enlaces del sidebar)
  document.querySelectorAll('[data-cat-link]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault()
      const cat = link.dataset.catLink
      document.querySelectorAll('[data-cat-link]').forEach((l) => l.classList.remove('active'))
      link.classList.add('active')
      document.querySelectorAll('.product').forEach((card) => {
        card.style.display = cat === 'todos' || card.dataset.cat === cat ? '' : 'none'
      })
    })
  })
})()
