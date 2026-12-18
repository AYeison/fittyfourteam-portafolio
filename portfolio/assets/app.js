/* Portfolio de recreaciones — carrusel + mockups de dispositivo
   Los slides se generan desde la configuración PROJECTS (abajo).
   El iframe carga perezosamente: solo cuando su slide se vuelve activa. */
(() => {
  'use strict'

  const PROJECTS = [
    {
      name: 'BIOBIO Technology',
      desc: 'Tienda de tecnología con modo claro/oscuro, filtros de precio y categoría, catálogo en CLP y ficha de producto. Original en WordPress/WooCommerce.',
      tag: 'E-commerce · WordPress',
      dir: 'biobio',
      pages: [
        ['Inicio', 'index.html'],
        ['Tienda', 'tienda.html'],
        ['Producto', 'producto.html'],
        ['Nosotros', 'nosotros.html'],
        ['Contacto', 'contacto.html'],
      ],
      device: 'desktop',
    },
    {
      name: 'Alexander Franco Art',
      desc: 'Portafolio de artista pintor: hero de estudio, galería de obras, tienda de impresos y contacto para comisiones. Original en WordPress.',
      tag: 'Portafolio · Arte',
      dir: 'franco',
      pages: [
        ['Inicio', 'index.html'],
        ['Gallery', 'gallery.html'],
        ['Shop', 'shop.html'],
        ['About', 'about.html'],
        ['Contact', 'contact.html'],
      ],
      device: 'desktop',
    },
    {
      name: 'Gema Henao Hair Stylist',
      desc: 'Salón de belleza y estética: servicios, depilación láser con precios por zona, galería, consejos y contacto. Secciones diagonales en crema.',
      tag: 'Negocio local · Belleza',
      dir: 'gema',
      pages: [
        ['Inicio', 'index.html'],
        ['Servicios', 'servicios.html'],
        ['Láser', 'depilacion-laser.html'],
        ['Galería', 'galeria.html'],
        ['Consejos', 'consejos.html'],
        ['Contacto', 'contactanos.html'],
      ],
      device: 'desktop',
    },
    {
      name: 'Venezuelan Treats',
      desc: 'Tienda de dulces venezolanos: catálogo de productos, recetas, historia y pedidos por WhatsApp. Original en Shopify.',
      tag: 'E-commerce · Shopify',
      dir: 'treats',
      pages: [
        ['Inicio', 'index.html'],
        ['Productos', 'productos.html'],
        ['Recetas', 'recetas.html'],
        ['Quiénes somos', 'quienes-somos.html'],
        ['Contacto', 'contactanos.html'],
      ],
      device: 'desktop',
    },
  ]

  // Tamaños lógicos por dispositivo (el iframe se dibuja a este tamaño y el
  // contenedor se escala con transform para caber en la columna)
  const DEVICES = {
    desktop: { w: 1280, h: 800 },
    tablet: { w: 768, h: 1024 },
    phone: { w: 390, h: 844 },
  }

  const track = document.getElementById('track')
  const dotsBox = document.getElementById('dots')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let current = 0
  let timer = null

  // ---------- construcción de slides ----------
  PROJECTS.forEach((p, i) => {
    const slide = document.createElement('article')
    slide.className = 'c-slide'
    slide.setAttribute('aria-label', `${i + 1} de ${PROJECTS.length}: ${p.name}`)

    const pageChips = p.pages
      .map(
        ([label, file], j) =>
          `<button class="ctrl page-ctrl" data-page="${file}" aria-pressed="${j === 0}">${label}</button>`
      )
      .join('')

    const deviceBtns = ['desktop', 'tablet', 'phone']
      .map(
        (d) =>
          `<button class="ctrl device-ctrl" data-device="${d}" aria-pressed="${d === p.device}">
             ${d === 'desktop' ? 'Desktop' : d === 'tablet' ? 'Tablet' : 'Móvil'}
           </button>`
      )
      .join('')

    slide.innerHTML = `
      <div class="slide-info">
        <span class="tag">54 ESTUDIO · ${p.tag}</span>
        <h2>${p.name}</h2>
        <p>${p.desc}</p>
        <a class="slide-link" href="./${p.dir}/index.html" target="_blank" rel="noreferrer">Abrir sitio completo ↗</a>
        <div class="mock-controls">
          <div class="ctrl-group" role="group" aria-label="Dispositivo">${deviceBtns}</div>
          <div class="ctrl-group" role="group" aria-label="Página del sitio">${pageChips}</div>
        </div>
      </div>
      <div class="mock-stage-wrap">
        <div class="mock-stage" data-device="${p.device}">
          <iframe title="Vista previa de ${p.name}" loading="lazy" tabindex="0"
                  referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </div>`

    // estado mutable del slide
    slide._device = p.device
    slide._loaded = false
    track.appendChild(slide)

    // punto del carrusel
    const dot = document.createElement('button')
    dot.setAttribute('role', 'tab')
    dot.setAttribute('aria-label', `Ir a ${p.name}`)
    dot.addEventListener('click', () => goTo(i))
    dotsBox.appendChild(dot)

    // selector de dispositivo: cambia marco + tamaño lógico + reescala
    slide.querySelectorAll('.device-ctrl').forEach((btn) => {
      btn.addEventListener('click', () => {
        slide._device = btn.dataset.device
        slide.querySelectorAll('.device-ctrl').forEach((b) =>
          b.setAttribute('aria-pressed', String(b === btn))
        )
        applyDevice(slide)
      })
    })

    // selector de página: cambia el src del iframe
    slide.querySelectorAll('.page-ctrl').forEach((btn) => {
      btn.addEventListener('click', () => {
        slide.querySelectorAll('.page-ctrl').forEach((b) =>
          b.setAttribute('aria-pressed', String(b === btn))
        )
        const frame = slide.querySelector('iframe')
        frame.src = `./${p.dir}/${btn.dataset.page}`
      })
    })
  })

  const slides = [...track.children]

  // ---------- dispositivo y escalado ----------
  function applyDevice(slide) {
    const stage = slide.querySelector('.mock-stage')
    const frame = stage.querySelector('iframe')
    const d = DEVICES[slide._device]
    stage.dataset.device = slide._device

    // reconstruir el marco según dispositivo
    stage.className = 'mock-stage device-' + slide._device

    // el iframe conserva su tamaño lógico; el monitor lleva su pantalla interior
    let screen = stage.querySelector('.screen')
    if (!screen) {
      screen = document.createElement('div')
      screen.className = 'screen'
      stage.insertBefore(screen, frame)
      screen.appendChild(frame)
    }
    frame.style.width = d.w + 'px'
    frame.style.height = d.h + 'px'
    screen.style.width = d.w + 'px'
    screen.style.height = d.h + 'px'
    fitStage(slide)
  }

  // escala el stage para que quepa en su columna (sin cortar)
  function fitStage(slide) {
    const stage = slide.querySelector('.mock-stage')
    const wrap = slide.querySelector('.mock-stage-wrap')
    const d = DEVICES[slide._device]
    const availW = wrap.clientWidth - 24
    const availH = Math.max(window.innerHeight - 240, 380)
    const scale = Math.min(1, availW / d.w, availH / d.h)
    stage.style.transform = `scale(${scale})`
    stage.style.width = d.w * scale + 'px'
    stage.style.height = d.h * scale + 'px'
  }

  // ---------- navegación ----------
  function goTo(i) {
    current = (i + slides.length) % slides.length
    track.style.transform = `translateX(-${current * 100}%)`
    dotsBox.querySelectorAll('button').forEach((dot, j) =>
      dot.setAttribute('aria-current', String(j === current))
    )
    slides.forEach((slide, j) => slide.setAttribute('aria-hidden', String(j !== current)))
    loadFrame(slides[current])
    slides.forEach((s, j) => {
      if (j === current) fitStage(s)
    })
  }

  // el iframe solo carga cuando su slide se muestra (ahorra peticiones)
  function loadFrame(slide) {
    if (slide._loaded) return
    slide._loaded = true
    const idx = slides.indexOf(slide)
    const [label, file] = PROJECTS[idx].pages[0]
    slide.querySelector('iframe').src = `./${PROJECTS[idx].dir}/${file}`
  }

  document.getElementById('prev').addEventListener('click', () => goTo(current - 1))
  document.getElementById('next').addEventListener('click', () => goTo(current + 1))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goTo(current - 1)
    if (e.key === 'ArrowRight') goTo(current + 1)
  })

  // autoplay opcional (desactivado por defecto)
  const autoplay = document.getElementById('autoplay')
  autoplay.addEventListener('change', () => {
    if (autoplay.checked && !reduced) {
      timer = setInterval(() => goTo(current + 1), 6000)
    } else if (timer) {
      clearInterval(timer)
      timer = null
    }
  })

  window.addEventListener('resize', () => fitStage(slides[current]))

  // arranque
  slides.forEach((s, j) => {
    applyDevice(s)
    s.setAttribute('aria-hidden', String(j !== 0))
  })
  goTo(0)
})()
