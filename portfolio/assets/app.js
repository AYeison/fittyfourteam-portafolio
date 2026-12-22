/* Portfolio de recreaciones — escena de selección estilo "personaje".
   Un solo escenario (mockup + info) que cambia de proyecto: el riel de la
   izquierda lista los proyectos, las flechas y el teclado navegan, y la
   URL admite ?proyecto=N para enlazar directamente a uno. */
(() => {
  'use strict'

  const PROJECTS = [
    {
      name: 'AriPerez Beauty Studio',
      short: 'ARI',
      desc: 'Estudio de belleza con servicios de faciales, depilaciones y treatments corporales. Galería de resultados y agenda de citas por WhatsApp.',
      tag: 'Negocio local, Belleza',
      dir: 'ari-perez',
      accent: '#a46ccf',
      pages: [
        ['Inicio', 'index.html'],
        ['Servicios', 'services.html'],
        ['Galería', 'gallery.html'],
        ['Quiénes somos', 'about.html'],
        ['Contacto', 'contact.html'],
      ],
      device: 'desktop',
    },
    {
      name: "Daisy's Amazing Cakes",
      short: 'CAKES',
      desc: 'Pastelería artesanal: pasteles de boda, cupcakes, quince y más. Galería de trabajos y pedidos por contacto.',
      tag: 'Pastelería, Pedidos',
      dir: 'cakes',
      accent: '#D83EAD',
      pages: [
        ['Inicio', 'index.html'],
        ['Servicios', 'services.html'],
        ['Portafolio', 'portafolio.html'],
        ['Nosotros', 'about.html'],
        ['Contacto', 'contact.html'],
      ],
      device: 'desktop',
    },
    {
      name: 'BIOBIO Technology',
      short: 'BIOBIO',
      desc: 'Tienda de tecnología con modo claro/oscuro, búsqueda, filtros, favoritos, carrito local, galería de producto y checkout de demostración.',
      tag: 'E-commerce, Demostración',
      dir: 'biobio',
      accent: '#5AA9FF',
      pages: [
        ['Inicio', 'index.html'],
        ['Tienda', 'tienda.html'],
        ['Producto', 'producto.html'],
        ['Checkout', 'checkout.html'],
        ['Nosotros', 'nosotros.html'],
        ['Contacto', 'contacto.html'],
      ],
      device: 'desktop',
    },
    {
      name: 'Alexander Franco Art',
      short: 'FRANCO',
      desc: 'Portafolio de artista pintor: galería de obras, tienda de impresos y contacto para comisiones, con contenido y CTAs ampliados.',
      tag: 'Portafolio, Arte',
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
      tag: 'Negocio local, Belleza',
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
      desc: 'Tienda de dulces venezolanos: catálogo de productos, recetas, historia y solicitudes de pedido por contacto.',
      tag: 'Pedidos, Contacto',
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
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  let current = -1
  let device = 'desktop'
  let switching = false
  let currentPage = 'index.html'
  let frameVersion = 0
  let narrowLayout = window.innerWidth < 700

  // Estado de carga: la vista activa se atenua con un aviso mientras el
  // iframe trae la pagina nueva (cambio de proyecto o de pagina interna)
  const setFrame = (src) => {
    const separator = src.includes('?') ? '&' : '?'
    stage.classList.add('is-loading')
    frame.src = `${src}${separator}v=${++frameVersion}`
  }
  frame.addEventListener('load', () => stage.classList.remove('is-loading'))

  // ---------- riel de proyectos ----------
  rail.replaceChildren()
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
        ([label, file]) =>
          `<button class="ctrl page-ctrl" data-page="${file}" aria-pressed="${file === currentPage}">${label}</button>`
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
        const file = btn.dataset.page
        if (currentPage === file) return
        currentPage = file
        pageGroup.querySelectorAll('.page-ctrl').forEach((b) =>
          b.setAttribute('aria-pressed', String(b === btn))
        )
        setFrame(`./${PROJECTS[current].dir}/${file}`)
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
    frame.style.width = '100%'
    frame.style.height = '100%'
    screen.style.width = d.w + 'px'
    screen.style.height = d.h + 'px'
    fitStage()
  }

  function fitStage() {
    const d = DEVICES[device]
    const gap = 16
    const availW = Math.max(stageWrap.clientWidth - gap * 2, 1)
    const availH = Math.max(stageWrap.clientHeight - gap * 2, 1)
    const scale = Math.min(1, availW / d.w, availH / d.h)
    const x = gap + (availW - d.w * scale) / 2
    const y = gap + (availH - d.h * scale) / 2
    stage.style.width = d.w + 'px'
    stage.style.height = d.h + 'px'
    stage.style.transform = `translate(${x}px, ${y}px) scale(${scale})`
  }

  // ---------- cambio de proyecto ----------
  function paint(i) {
    const p = PROJECTS[i]
    currentPage = p.pages[0][1]
    view.style.setProperty('--accent', p.accent)
    frame.title = `Vista en vivo de ${p.name}`
    viewTag.textContent = `54 ESTUDIO, ${p.tag}`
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

    setFrame(`./${p.dir}/${currentPage}`)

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

  const syncDevice = () => {
    if (current < 0) return
    const nextNarrow = window.innerWidth < 700
    if (nextNarrow === narrowLayout) {
      fitStage()
      return
    }
    narrowLayout = nextNarrow
    const nextDevice = nextNarrow ? 'phone' : PROJECTS[current].device
    if (nextDevice !== device) {
      device = nextDevice
      buildControls(PROJECTS[current])
      applyDevice()
    } else {
      fitStage()
    }
  }
  window.addEventListener('resize', syncDevice)

  // arranque: ?proyecto=N (1-based) o el primero
  const fromUrl = parseInt(new URLSearchParams(location.search).get('proyecto'), 10)
  const start = Number.isInteger(fromUrl) && fromUrl >= 1 && fromUrl <= PROJECTS.length ? fromUrl - 1 : 0
  current = start
  document.querySelector('.view-arrows').hidden = false
  paint(current)
  viewName.classList.add('in')
})()
