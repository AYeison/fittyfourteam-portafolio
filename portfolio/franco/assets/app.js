/* Alexander Franco Art — formulario de demostración */
(() => {
  'use strict'
  document.querySelectorAll('form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const btn = form.querySelector('button[type="submit"]')
      if (!btn) return
      const old = btn.textContent
      btn.textContent = 'Sent ✓ (static demo)'
      setTimeout(() => { btn.textContent = old }, 1800)
    })
  })
})()
