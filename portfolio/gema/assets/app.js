/* Gema Henao — interacciones mínimas: aviso de formulario de demostración */
(() => {
  'use strict'
  document.querySelectorAll('form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const btn = form.querySelector('button[type="submit"], .dark-pill')
      if (!btn) return
      const old = btn.textContent
      btn.textContent = 'Enviado ✓ (demo estática)'
      setTimeout(() => { btn.textContent = old }, 1800)
    })
  })
})()
