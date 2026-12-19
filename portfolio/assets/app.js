/* Portfolio de recreaciones — escena de selección estilo "personaje".
   Un solo escenario (mockup + info) que cambia de proyecto: el riel de la
   izquierda lista los proyectos, las flechas y el teclado navegan, y la
   URL admite ?proyecto=N para enlazar directamente a uno. */
(() => {
  'use strict'

  const PROJECTS = [
    {
      name: 'BIOBIO Technology',
      short: 'BIOBIO',
      desc: 'Tienda de tecnología con modo claro/oscuro, filtros de precio y categoría, catálogo en CLP y ficha de producto. Original en WordPress/WooCommerce.',
      tag: 'E-commerce · WordPress',
      dir: 'biobio',
      accent: '#5AA9FF',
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
      short: 'FRANCO',
      desc: 'Portafolio de artista pintor: hero de estudio, galería de obras, tienda de impresos y contacto para comisiones. Original en WordPress.',
      tag: 'Portafolio · Arte',
      dir: 'franco',
      accent: '#E8853D',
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
      short: 'GEMA',
      desc: 'Salón de belleza y estética: servicios, depilación láser con precios por zona, galería, consejos y contacto. Secciones diagonales en crema.',
      tag: 'Negocio local · Belleza',
      dir: 'gema',
      accent: '#D9A441',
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
      short: 'TREATS',
      desc: 'Tienda de dulces venezolanos: catálogo de productos, recetas, historia y pedidos por WhatsApp. Original en Shopify.',
      tag: 'E-commerce · Shopify',
      dir: 'treats',
      accent: '#E4707E',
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

  // Tamaños lógicos por dispositivo: el iframe se dibuja a este tamaño y el
  // contenedor se escala con transform para caber en su columna
  const DEVICES = {
    desktop: { w: 1280, h: 800 },
    tablet: { w: 768, h: 1024 },
    phone: { w: 390, h: 844 },
  }

  const rail = document.getElementById('rail')
  const view = document.getElementById('view')
  const viewTag = document.getElementById('view-tag')
  const viewName = document.getElementById('view-name')
  const viewDesc = document.getElementById('view-desc')
  const viewLink = document.getElementById('view-link')
  const deviceGroup = document.getElementById('device-group')
  const pageGroup = document.getElementById('page-group')
  const stage = document.getElementById('mock-stage')
  const stageWrap = document.getElementById('stage-wrap')
  const frame = document.getElementById('mock-frame')
  const arrowIndex = document.getElementById('arrow-index')
  const wash = document.querySelector('.stage-wash')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  let current = -1
  let device = 'desktop'
  let switching = false
  const loaded = new Set()

  // Estado de carga: la vista activa se atenua con un aviso mientras el
  // iframe trae la pagina nueva (cambio de proyecto o de pagina interna)
  const setFrame = (src) => {
    stage.classList.add('is-loading')
    frame.src = src
  }
  frame.addEventListener('load', () => stage.classList.remove('is-loading'))

  // ---------- riel de proyectos ----------
  PROJECTS.forEach((p, i) => {
    const btn = document.createElement('button')
    btn.className = 'rail-item'
    btn.style.setProperty('--accent', p.accent)
    btn.setAttribute('aria-label', `${p.name}`)
    btn.innerHTML = `
      <span class="rail-thumb mono" aria-hidden="true">${p.short.slice(0, 2)}</span>
      <span class="rail-name mono">${p.short}</span>`
    btn.addEventListener('click', () => goTo(i))
    rail.appendChild(btn)
  })

  const railItems = [...rail.children]

  // ---------- controles del proyecto activo ----------
  function buildControls(p) {
    deviceGroup.innerHTML = ['desktop', 'tablet', 'phone']
      .map(
        (d) =>
          `<button class="ctrl device-ctrl" data-device="${d}" aria-pressed="${d === device}">
             ${d === 'desktop' ? 'Desktop' : d === 'tablet' ? 'Tablet' : 'Móvil'}
           </button>`
      )
      .join('')

    pageGroup.innerHTML = p.pages
      .map(
        ([label, file], j) =>
          `<button class="ctrl page-ctrl" data-page="${file}" aria-pressed="${j === 0}">${label}</button>`
      )
      .join('')

    deviceGroup.querySelectorAll('.device-ctrl').forEach((btn) => {
      btn.addEventListener('click', () => {
        device = btn.dataset.device
        deviceGroup.querySelectorAll('.device-ctrl').forEach((b) =>
          b.setAttribute('aria-pressed', String(b === btn))
        )
        applyDevice()
      })
    })

    pageGroup.querySelectorAll('.page-ctrl').forEach((btn) => {
      btn.addEventListener('click', () => {
        pageGroup.querySelectorAll('.page-ctrl').forEach((b) =>
          b.setAttribute('aria-pressed', String(b === btn))
        )
        const file = btn.dataset.page
        const src = frame.getAttribute('src') || ''
        if (!src.endsWith('/' + file)) setFrame(`./${PROJECTS[current].dir}/${file}`)
      })
    })
  }

  // ---------- dispositivo y escalado ----------
  function applyDevice() {
    const d = DEVICES[device]
    stage.className = 'mock-stage device-' + device
    stageWrap.classList.toggle('tall', device !== 'desktop')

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
    fitStage()
  }

  // Escala el stage para que quepa en su columna sin cortarse. El stage
  // conserva su tamaño lógico (1280x800 etc.) y solo se reduce con transform:
  // achicar también el layout box dejaba al .screen interior sobresaliendo
  // hacia abajo y a la derecha (el mockup se "iba" fuera de pantalla)
  function fitStage() {
    const d = DEVICES[device]
    const availW = stageWrap.clientWidth - 24
    const availH = Math.max(stageWrap.clientHeight - 24, 320)
    const scale = Math.min(1, availW / d.w, availH / d.h)
    stage.style.width = d.w + 'px'
    stage.style.height = d.h + 'px'
    stage.style.transform = `scale(${scale})`
  }

  // ---------- cambio de proyecto ----------
  function paint(i) {
    const p = PROJECTS[i]
    view.style.setProperty('--accent', p.accent)
    wash.style.setProperty('--accent', p.accent)
    frame.title = `Vista en vivo de ${p.name}`
    viewTag.textContent = `54 ESTUDIO · ${p.tag}`
    viewName.textContent = p.name
    viewDesc.textContent = p.desc
    viewLink.href = `./${p.dir}/index.html`
    // En pantallas estrechas el mockup desktop seria ilegible: arranca en movil
    device = window.innerWidth < 700 ? 'phone' : p.device
    buildControls(p)
    applyDevice()
    arrowIndex.textContent = `${String(i + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`
    railItems.forEach((btn, j) => {
      btn.classList.toggle('active', j === i)
      if (j === i) btn.setAttribute('aria-current', 'true')
      else btn.removeAttribute('aria-current')
    })

    if (!loaded.has(i)) {
      loaded.add(i)
      setFrame(`./${p.dir}/${p.pages[0][1]}`)
    }

    history.replaceState(null, '', `?proyecto=${i + 1}`)
  }

  // Transición: el escenario sale, se pinta el proyecto y vuelve a entrar.
  // El nombre re-dispara su animación reiniciando la clase .in (reflow).
  function goTo(i) {
    const next = (i + PROJECTS.length) % PROJECTS.length
    if (next === current || switching) return
    switching = true

    const show = () => {
      current = next
      paint(current)
      viewName.classList.remove('in')
      void viewName.offsetWidth
      viewName.classList.add('in')
      view.classList.remove('switching')
      switching = false
    }

    if (reduced) {
      show()
      return
    }
    view.classList.add('switching')
    setTimeout(show, 260)
  }

  document.getElementById('prev').addEventListener('click', () => goTo(current - 1))
  document.getElementById('next').addEventListener('click', () => goTo(current + 1))
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    const t = e.target
    if (t && t.closest && t.closest('button, a, input, select, textarea')) return
    goTo(e.key === 'ArrowRight' ? current + 1 : current - 1)
  })

  window.addEventListener('resize', fitStage)

  // arranque: ?proyecto=N (1-based) o el primero
  const fromUrl = parseInt(new URLSearchParams(location.search).get('proyecto'), 10)
  const start = Number.isInteger(fromUrl) && fromUrl >= 1 && fromUrl <= PROJECTS.length ? fromUrl - 1 : 0
  current = start
  paint(current)
  viewName.classList.add('in')
})()
