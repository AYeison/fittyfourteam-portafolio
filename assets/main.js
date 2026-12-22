/* 54 ESTUDIO — lobby: fondo topográfico + partículas, entrada del hero,
   nav activo, escenas de demo con parallax y reveals del sitio */
(() => {
  'use strict'

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Estados iniciales ocultos (CSS html.anim) solo cuando la animación va a
  // correr: sin JS, sin GSAP o con reduced-motion el contenido es visible
  // desde el primer paint
  if (!reduced && window.gsap && window.ScrollTrigger) {
    document.documentElement.classList.add('anim')
  }

  // ------------------------------------------------------------------
  // Fondo vivo (canvas): curvas de nivel que derivan y se comban alrededor
  // del cursor, más partículas en deriva lenta con parallax de ratón.
  // Un solo canvas y un solo rAF; se pausa con la pestaña oculta y queda
  // estático con reduced-motion. Sin JS, fondo liso.
  // ------------------------------------------------------------------
  const initTopo = () => {
    const canvas = document.querySelector('.topo-canvas')
    if (!canvas || !canvas.getContext) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let W = 0
    let H = 0
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 }

    // Curvas de nivel: posición vertical (fracción), amplitud, longitud de
    // onda, velocidad, fase y opacidad. La marcada como accent es el único
    // acento turquesa (dosificado a propósito).
    const LINES = [
      { y: 0.08, amp: 12, wl: 460, speed: 0.05, phase: 0.0, alpha: 0.10 },
      { y: 0.18, amp: 18, wl: 380, speed: 0.07, phase: 1.3, alpha: 0.14 },
      { y: 0.30, amp: 14, wl: 520, speed: 0.04, phase: 2.6, alpha: 0.10 },
      { y: 0.42, amp: 22, wl: 420, speed: 0.06, phase: 4.1, alpha: 0.16 },
      { y: 0.55, amp: 16, wl: 480, speed: 0.05, phase: 5.4, alpha: 0.12 },
      { y: 0.68, amp: 20, wl: 400, speed: 0.08, phase: 0.9, alpha: 0.14 },
      { y: 0.80, amp: 15, wl: 540, speed: 0.04, phase: 2.2, alpha: 0.10 },
      { y: 0.90, amp: 12, wl: 440, speed: 0.06, phase: 3.5, alpha: 0.12 },
      { y: 0.63, amp: 18, wl: 500, speed: 0.03, phase: 4.8, alpha: 0.07, accent: true },
    ]
    // Color de cada curva precalculado: el bucle de dibujo no construye
    // strings por frame
    LINES.forEach((l) => {
      l.stroke = l.accent
        ? `rgba(0, 210, 196, ${l.alpha})`
        : `rgba(110, 117, 130, ${l.alpha})`
    })

    // Partículas: motas que ascienden muy despacio, con vaivén y parallax de
    // ratón según profundidad. Unas pocas en turquesa; el resto gris marca.
    const MOTES = Array.from({ length: 42 }, (_, i) => {
      const alpha = 0.10 + Math.random() * 0.22
      return {
        x: Math.random(),
        y: Math.random(),
        size: 0.8 + Math.random() * 1.5,
        rise: 0.008 + Math.random() * 0.02,
        sway: 14 + Math.random() * 26,
        phase: Math.random() * Math.PI * 2,
        depth: 0.35 + Math.random() * 0.65,
        fill:
          i % 7 === 0
            ? `rgba(0, 210, 196, ${alpha})`
            : `rgba(110, 117, 130, ${alpha})`,
      }
    })

    let stepX = 14
    let minDt = 33
    const resize = () => {
      const narrow = window.innerWidth < 760
      const dpr = Math.min(window.devicePixelRatio || 1, narrow ? 1.25 : 1.5)
      W = window.innerWidth
      H = window.innerHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // En telefonos: mitad de curvas, 20fps y muestreo mas ancho. La
      // ambiencia del fondo no justifica el mismo coste que en escritorio
      stepX = narrow ? 22 : 14
      minDt = narrow ? 50 : 33
      LINES.forEach((l, i) => { l.skip = narrow && i % 2 === 1 })
    }
    resize()

    // Combamiento local: la curva se aparta del cursor con una gaussiana
    // estrecha; el efecto es un "eco" suave, nunca un agujero.
    const bump = (x, baseY) => {
      if (mouse.x < -9000) return 0
      const dx = x - mouse.x
      const g = Math.exp(-(dx * dx) / 64800) // sigma = 180px
      const dy = mouse.y - baseY
      return Math.max(-40, Math.min(40, dy * 0.06)) * g
    }

    const drawMotes = (t) => {
      const mx = mouse.x > -9000 ? (mouse.x / W - 0.5) : 0
      const my = mouse.y > -9000 ? (mouse.y / H - 0.5) : 0
      for (const m of MOTES) {
        const y = ((m.y - t * m.rise) % 1 + 1) % 1
        const x = m.x * W + Math.sin(t * 0.4 + m.phase) * m.sway + mx * -30 * m.depth
        const yy = y * H + my * -20 * m.depth
        ctx.fillStyle = m.fill
        ctx.beginPath()
        ctx.arc(x, yy, m.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const draw = (t) => {
      ctx.clearRect(0, 0, W, H)
      drawMotes(t)
      ctx.lineWidth = 1
      for (const line of LINES) {
        if (line.skip) continue
        const baseY = line.y * H
        ctx.strokeStyle = line.stroke
        ctx.beginPath()
        for (let x = -40; x <= W + 40; x += stepX) {
          const yy =
            baseY +
            Math.sin(x / line.wl + t * line.speed * 2 + line.phase) * line.amp +
            Math.sin(x / (line.wl * 0.45) - t * line.speed * 1.3 + line.phase * 2) *
              line.amp * 0.45 +
            bump(x, baseY)
          if (x === -40) ctx.moveTo(x, yy)
          else ctx.lineTo(x, yy)
        }
        ctx.stroke()
      }
    }

    if (reduced) {
      draw(0)
      return
    }

    let hidden = document.hidden
    let last = 0
    const tick = (now) => {
      requestAnimationFrame(tick)
      if (hidden || now - last < minDt) return
      last = now
      mouse.x += (mouse.tx - mouse.x) * 0.06
      mouse.y += (mouse.ty - mouse.y) * 0.06
      draw(now / 1000)
    }
    requestAnimationFrame(tick)

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', (e) => {
      mouse.tx = e.clientX
      mouse.ty = e.clientY
    })
    document.addEventListener('pointerleave', () => {
      mouse.tx = -9999
      mouse.ty = -9999
    })
    document.addEventListener('visibilitychange', () => {
      hidden = document.hidden
    })
  }
  initTopo()

  // ------------------------------------------------------------------
  // Escalado de escenas de demo: la demo vive a 1280x720 y se escala para
  // CUBRIR la escena (cover); el desbordamiento se recorta. Necesario
  // también con reduced-motion: es layout, no animación.
  // ------------------------------------------------------------------
  const fitIframes = () => {
    document.querySelectorAll('.demo-screen').forEach((screen) => {
      const frame = screen.querySelector('iframe')
      const scale = Math.max(screen.clientWidth / 1280, screen.clientHeight / 720)
      frame.style.transform = `translate(-50%, -50%) scale(${scale})`
    })
  }
  fitIframes()
  window.addEventListener('resize', fitIframes)

  // ------------------------------------------------------------------
  // Nav activo (header + dot-nav): la sección visible marca su enlace.
  // IntersectionObserver para que funcione también con reduced-motion.
  // ------------------------------------------------------------------
  const navLinks = new Map(
    [...document.querySelectorAll('.site-nav a[href^="#"]')]
      .map((a) => [a.getAttribute('href').slice(1), a])
  )
  const dotLinks = new Map(
    [...document.querySelectorAll('.dot-nav a[href^="#"]')]
      .map((a) => [a.getAttribute('href').slice(1), a])
  )
  if ((navLinks.size || dotLinks.size) && 'IntersectionObserver' in window) {
    const setCurrent = (id) => {
      navLinks.forEach((link, key) => {
        if (key === id) link.setAttribute('aria-current', 'true')
        else link.removeAttribute('aria-current')
      })
      dotLinks.forEach((link, key) => {
        if (key === id) link.setAttribute('aria-current', 'true')
        else link.removeAttribute('aria-current')
      })
    }
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    const watch = (map) => map.forEach((_link, id) => {
      const section = document.getElementById(id)
      if (section) spy.observe(section)
    })
    watch(navLinks)
    watch(dotLinks)
  }

  // ------------------------------------------------------------------
  // Presentación de trabajos: escenario 3D (pila con perspectiva) +
  // panel de contexto sincronizado + intersticial de transición +
  // progreso segmentado, flechas con relleno y teclado. Los iframes
  // cargan solo cuando la sección es visible y la tarjeta es centro o
  // vecina (data-src → src).
  // ------------------------------------------------------------------
  const reelTrack = document.getElementById('reel-track')
  if (reelTrack) {
    const items = [...reelTrack.querySelectorAll('.reel-item')]
    let frameVersion = 0
    const info = document.getElementById('show-info')
    const kickerEl = document.getElementById('show-kicker')
    const nameEl = document.getElementById('show-name')
    const descEl = document.getElementById('show-desc')
    const metaEl = document.getElementById('show-meta')
    const linkEl = document.getElementById('show-link')
    const interEl = document.getElementById('show-inter')
    const progressBox = document.getElementById('show-progress')

    const SLIDES = [
      {
        name: 'Nuestros trabajos',
        desc: 'Cuatro sitios completos recreados desde capturas reales: e-commerce de tecnología, portafolio de artista, salón de belleza y dulcería venezolana. Cada uno se recorre en vivo dentro de mockups de dispositivo.',
        meta: '4 SITIOS · MULTI-PÁGINA · MOCKUPS DESKTOP/TABLET/MÓVIL',
        cta: 'Abrir la escena',
        link: './portfolio/',
        hint: 'la escena completa del portfolio',
      },
      {
        name: 'ATELIER NOIR',
        desc: 'Pieza de moda editorial en 3D: una prenda escultórica flotando en luz de estudio, scroll narrativo que la revela y configurador de variantes en vivo.',
        meta: 'THREE.JS · GSAP · SCROLL-DRIVEN',
        cta: 'Explorar la demo',
        link: './demos/atelier-noir/',
        hint: 'moda editorial en 3D',
      },
      {
        name: 'MONO',
        desc: 'Producto SaaS de productividad: dashboard oscuro de alta densidad, jerarquía de datos medida y micro-interacciones en cada control.',
        meta: 'REACT · DASHBOARD · DARK UI',
        cta: 'Explorar la demo',
        link: './demos/mono/',
        hint: 'producto SaaS en modo oscuro',
      },
      {
        name: 'CASA LUZ',
        desc: 'Restaurante de autor: hero fotográfico con parallax, carta medida palabra a palabra y una reserva que se siente como entrar al local.',
        meta: 'PARALLAX · HERO FOTOGRÁFICO · MENÚ',
        cta: 'Explorar la demo',
        link: './demos/casa-luz/',
        hint: 'restaurante de autor',
      },
    ]

    let reelIdx = 0
    let busy = false
    let dragX = null
    let dragMoved = false
    let reelSeen = false
    const pad = (n) => String(n).padStart(2, '0')
    const circularOffset = (index, current, length) => {
      let offset = index - current
      if (offset > length / 2) offset -= length
      if (offset < -length / 2) offset += length
      return offset
    }
    const versionedSrc = (src) => `${src}${src.includes('?') ? '&' : '?'}v=${++frameVersion}`

    items.forEach((el) => {
      const frame = el.querySelector('iframe')
      if (!frame) return
      frame.removeAttribute('onload')
      el.classList.remove('live')
      frame.addEventListener('load', () => {
        const src = frame.getAttribute('src')
        if (src && src !== 'about:blank') el.classList.add('live')
        else el.classList.remove('live')
      })
    })

    // Progreso segmentado (cada segmento salta a su slide)
    if (progressBox) {
      SLIDES.forEach((_sl, i) => {
        const seg = document.createElement('button')
        seg.className = 'seg'
        seg.setAttribute('role', 'tab')
        seg.setAttribute('aria-label', `Ir a ${SLIDES[i].name}`)
        seg.innerHTML = '<span class="bar"></span>'
        seg.addEventListener('click', () => go(i))
        progressBox.appendChild(seg)
      })
    }
    const segs = progressBox ? [...progressBox.children] : []

    // Ciclo de vida de las vistas: cargar centro ± 1, DESCARGAR el resto.
    // Sin esto, cada demo que se visita queda corriendo sus propios bucles
    // de animación (Three.js, canvas, scroll) para siempre y el sitio
    // consume más cuanto más tiempo llevas en él.
    const loadAround = (i) => {
      if (!reelSeen) return
      const range = window.innerWidth < 760 ? 0 : 1
      items.forEach((el, j) => {
        const f = el.querySelector('iframe')
        if (!f) return
        const src = f.getAttribute('src')
        if (Math.abs(circularOffset(j, i, items.length)) <= range) {
          if ((!src || src === 'about:blank') && f.dataset.src) {
            el.classList.remove('live')
            f.src = versionedSrc(f.dataset.src)
          } else if (src && src !== 'about:blank') {
            el.classList.add('live')
          }
        } else if (src && src !== 'about:blank') {
          el.classList.remove('live')
          f.src = 'about:blank'
        }
      })
    }

    if ('IntersectionObserver' in window) {
      // Vive toda la sesion: al re-entrar recarga y al SALIR descarga.
      // Sin esto, los demos seguian animandose fuera de pantalla y el
      // consumo crecia con el tiempo de visita
      const reelIO = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            reelSeen = true
            loadAround(reelIdx)
          } else if (reelSeen) {
            items.forEach((el) => {
              const f = el.querySelector('iframe')
              if (f && f.getAttribute('src') && f.getAttribute('src') !== 'about:blank') {
                f.src = 'about:blank'
                el.classList.remove('live')
              }
            })
          }
        })
      }, { rootMargin: '600px 0px' })
      reelIO.observe(reelTrack)
    } else {
      reelSeen = true
    }

    // Profundidad 3D: escala/rotación/Z/brillo según distancia al activo.
    // En pantallas pequeñas se comprime el abanico para legibilidad.
    const layoutReel = () => {
      const narrow = window.innerWidth < 760
      items.forEach((el, j) => {
        const o = circularOffset(j, reelIdx, items.length)
        const a = Math.abs(o)
        el.classList.toggle('is-center', o === 0)
        el.classList.toggle('is-near', a === 1)
        el.classList.toggle('is-mid', a === 2)
        el.classList.toggle('is-far', a >= 3)
        el.style.zIndex = 10 - a
        // Profundidad determinista: perspective() y rotateY viven dentro del
        // transform de CADA tarjeta (sin contexto 3D compartido) y el orden
        // de apilado lo fija el z-index — la activa siempre al frente
        if (narrow) {
          el.style.transform =
            o === 0
              ? 'translateX(-50%)'
              : `translateX(calc(-50% + ${o * 46}%)) scale(0.82) perspective(1100px) rotateY(${o * -14}deg)`
        } else if (a === 1) {
          el.style.transform = `translateX(calc(-50% + ${o * 25}%)) scale(0.84) perspective(1200px) rotateY(${o * -20}deg)`
        } else if (a === 2) {
          el.style.transform = `translateX(calc(-50% + ${o * 56}%)) scale(0.64) perspective(1200px) rotateY(${o * -14}deg)`
        } else {
          el.style.transform = `translateX(calc(-50% + ${o * 74}%)) scale(0.54) perspective(1200px) rotateY(${o * -12}deg)`
        }
      })
    }

    const paint = (i) => {
      const sl = SLIDES[i]
      if (kickerEl) kickerEl.textContent = `${pad(i + 1)} / ${pad(SLIDES.length)}`
      if (nameEl) nameEl.textContent = sl.name
      if (descEl) descEl.textContent = sl.desc
      if (metaEl) metaEl.textContent = sl.meta
      if (linkEl) {
        linkEl.href = sl.link
        linkEl.innerHTML = `${sl.cta} <span aria-hidden="true">→</span>`
      }
      segs.forEach((seg, j) => {
        seg.setAttribute('aria-selected', String(j === i))
        seg.classList.toggle('active', j === i)
      })
    }

    // Avance narrativo: el panel sale, aparece una línea de contexto
    // (intersticial) mientras las diapositivas se mueven, y entra el
    // nuevo contenido sincronizado con el escenario.
    const go = (i) => {
      const next = (i + SLIDES.length) % SLIDES.length
      if (busy || next === reelIdx) return
      if (reduced || !info) {
        reelIdx = next
        layoutReel()
        paint(reelIdx)
        loadAround(reelIdx)
        return
      }
      busy = true
      if (interEl) {
        interEl.textContent = `${pad(next + 1)} — ${SLIDES[next].hint}`
        interEl.classList.add('show')
      }
      info.classList.add('swap')
      setTimeout(() => {
        reelIdx = next
        layoutReel()
        paint(reelIdx)
        loadAround(reelIdx)
      }, 300)
      setTimeout(() => {
        interEl && interEl.classList.remove('show')
        info.classList.remove('swap')
        busy = false
      }, 1000)
    }

    document.getElementById('reel-prev')?.addEventListener('click', () => go(reelIdx - 1))
    document.getElementById('reel-next')?.addEventListener('click', () => go(reelIdx + 1))

    items.forEach((el, j) => {
      el.addEventListener('click', (e) => {
        if (dragMoved) { e.preventDefault(); e.stopPropagation(); return }
        if (j !== reelIdx) { e.preventDefault(); go(j) }
      })
    })

    // swipe horizontal (pointer events cubren táctil y ratón)
    reelTrack.addEventListener('pointerdown', (e) => { dragX = e.clientX; dragMoved = false })
    reelTrack.addEventListener('pointermove', (e) => {
      if (dragX !== null && Math.abs(e.clientX - dragX) > 12) dragMoved = true
    })
    window.addEventListener('pointerup', (e) => {
      if (dragX === null) return
      const dx = e.clientX - dragX
      dragX = null
      if (Math.abs(dx) >= 48) go(reelIdx + (dx < 0 ? 1 : -1))
    })

    // Teclado: cuando la sección Trabajos está activa, ← → navegan la presentación
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      const active = document.querySelector('.site-nav a[aria-current="true"]')
      if (!active || active.getAttribute('href') !== '#demos') return
      e.preventDefault()
      go(reelIdx + (e.key === 'ArrowRight' ? 1 : -1))
    })

    layoutReel()
    paint(reelIdx)
    if (!('IntersectionObserver' in window)) loadAround(reelIdx)
    window.addEventListener('resize', layoutReel)
  }

  // ------------------------------------------------------------------
  // Scroll tipo reel: cada gesto lleva directo a la sección siguiente o
  // anterior. Si la sección activa es más alta que el viewport, se deja
  // scrollear dentro hasta su borde antes de saltar. Desactivado con
  // reduced-motion.
  // ------------------------------------------------------------------
  if (!reduced) {
    const sections = [...document.querySelectorAll('main > section')]
    let reelLock = false
    const vh = () => window.innerHeight

    const activeIndex = () => {
      const y = window.scrollY
      let idx = 0
      sections.forEach((s, i) => { if (y >= s.offsetTop - vh() * 0.4) idx = i })
      return idx
    }

    const scrollToSection = (i) => {
      const s = sections[i]
      if (!s) return
      reelLock = true
      window.scrollTo({ top: s.offsetTop, behavior: 'smooth' })
      setTimeout(() => { reelLock = false }, 900)
    }

    const step = (dir) => {
      const i = activeIndex()
      const sec = sections[i]
      if (!sec) return
      const y = window.scrollY
      const atTop = y <= sec.offsetTop + 4
      const atBottom = y + vh() >= sec.offsetTop + sec.offsetHeight - 4
      const taller = sec.offsetHeight > vh() + 8
      if (dir > 0) {
        if (taller && !atBottom) return
        if (i < sections.length - 1) scrollToSection(i + 1)
      } else {
        if (taller && !atTop) return
        if (i > 0) scrollToSection(i - 1)
      }
    }

    window.addEventListener('wheel', (e) => {
      if (reelLock) { e.preventDefault(); return }
      if (Math.abs(e.deltaY) < 24) return
      const i = activeIndex()
      const sec = sections[i]
      if (!sec) return
      const y = window.scrollY
      const atTop = y <= sec.offsetTop + 4
      const atBottom = y + vh() >= sec.offsetTop + sec.offsetHeight - 4
      const taller = sec.offsetHeight > vh() + 8
      if (e.deltaY > 0) {
        if (taller && !atBottom) return
        if (i < sections.length - 1) { e.preventDefault(); scrollToSection(i + 1) }
      } else {
        if (taller && !atTop) return
        if (i > 0) { e.preventDefault(); scrollToSection(i - 1) }
      }
    }, { passive: false })

    let touchY = null
    window.addEventListener('touchstart', (e) => { touchY = e.touches[0].clientY }, { passive: true })
    window.addEventListener('touchend', (e) => {
      if (touchY === null) return
      const dy = touchY - e.changedTouches[0].clientY
      touchY = null
      if (Math.abs(dy) >= 60) step(dy > 0 ? 1 : -1)
    }, { passive: true })
  }

  // Menú colapsable en móvil
  const navToggle = document.getElementById('nav-toggle')
  const siteMenu = document.getElementById('site-menu')
  if (navToggle && siteMenu) {
    navToggle.addEventListener('click', () => {
      const open = siteMenu.classList.toggle('open')
      navToggle.setAttribute('aria-expanded', String(open))
      navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú')
    })
    siteMenu.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        siteMenu.classList.remove('open')
        navToggle.setAttribute('aria-expanded', 'false')
        navToggle.setAttribute('aria-label', 'Abrir menú')
      }
    })
  }

  if (reduced || !window.gsap) return

  gsap.registerPlugin(ScrollTrigger)

  // ------------------------------------------------------------------
  // Intro del logo — storyboard "54 ESTUDIO — Logo Animation" (3.5s):
  // 01 chispa con anillos · 02 unveil del L por trazo · 03 V elástica
  // con swoosh turquesa · 04 pulso de impacto · 05 reveal tipográfico
  // con tracking · 06 settle y traspaso al hero. Click la salta.
  // Devuelve los segundos de gracia antes de que entre el hero.
  // ------------------------------------------------------------------
  const playIntro = () => {
    const overlay = document.getElementById('intro')
    if (!overlay) return 0
    const dot = overlay.querySelector('.intro-dot')
    const dotglow = overlay.querySelector('.intro-dotglow')
    const rings = overlay.querySelectorAll('.intro-ring')
    const ticks = overlay.querySelectorAll('.intro-ticks line')
    const pL = overlay.querySelector('.p-L')
    const pDash = overlay.querySelector('.p-dash')
    const pI = overlay.querySelector('.p-i')
    const pV = overlay.querySelector('.p-V')
    const swoosh = overlay.querySelector('.p-Vswoosh')
    const sym = overlay.querySelector('.intro-sym')
    const word = document.getElementById('intro-word')
    const stage = document.getElementById('intro-stage')

    // Preparar trim-stroke: cada path oculto por su propia longitud
    const paths = [pL, pDash, pI, pV, swoosh].filter(Boolean)
    paths.forEach((p) => {
      const len = p.getTotalLength()
      p.style.strokeDasharray = `${len}`
      p.style.strokeDashoffset = `${len}`
    })

    overlay.style.display = 'flex'

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => overlay.remove(),
    })

    // 01 · THE SPARK (0.0–0.4): el punto brota y lanza anillos
    tl.fromTo(dot, { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.32, ease: 'back.out(2.4)' }, 0)
    rings.forEach((ring, i) => {
      tl.fromTo(
        ring,
        { scale: 0.25, opacity: 0.7, transformOrigin: '50% 50%' },
        { scale: 3.4 - i * 0.5, opacity: 0, duration: 1.0, ease: 'power2.out' },
        0.08 + i * 0.14
      )
    })

    // 02 · THE FRAMEWORK (0.4–1.0): trim-stroke revela el L y su barra
    tl.to(pL, { strokeDashoffset: 0, duration: 0.42, ease: 'power2.inOut' }, 0.42)
      .to(ticks, { opacity: 1, duration: 0.2, stagger: 0.04 }, 0.5)
      .to(pDash, { strokeDashoffset: 0, duration: 0.2, ease: 'power2.out' }, 0.72)
      .to(ticks, { opacity: 0, duration: 0.3, stagger: 0.03 }, 0.9)

    // 03 · KINETIC ASSEMBLY (1.05–1.6): la V barre con swoosh turquesa
    tl.to(pI, { strokeDashoffset: 0, duration: 0.16, ease: 'power2.out' }, 1.02)
      .to(pV, { strokeDashoffset: 0, duration: 0.4, ease: 'power3.inOut' }, 1.1)
      .to(swoosh, { strokeDashoffset: 0, duration: 0.28, ease: 'power2.in' }, 1.18)
      .to(swoosh, { opacity: 0, duration: 0.3 }, 1.5)
      .fromTo(sym, { scale: 1.04, transformOrigin: '50% 55%' }, { scale: 1, duration: 0.3, ease: 'elastic.out(1, 0.55)' }, 1.48)

    // 04 · SYMBOL IMPACT (1.6–2.2): pulso ease-out y el punto ilumina
    tl.to(sym, { scale: 1.045, duration: 0.22, ease: 'power2.out' }, 1.62)
      .to(sym, { scale: 1, duration: 0.3, ease: 'power2.out' }, 1.84)
      .to(dotglow, { opacity: 0.9, duration: 0.18 }, 1.66)
      .to(dotglow, { opacity: 0, duration: 0.5 }, 1.9)
      .fromTo(rings[2], { scale: 0.3, opacity: 0.8 }, { scale: 2.6, opacity: 0, duration: 0.7, ease: 'power2.out' }, 1.66)

    // 05 · TYPOGRAPHY REVEAL (2.2–2.8): wordmark sube desde máscara
    //      con tracking que se contrae
    tl.to(word, { y: 0, duration: 0.5, ease: 'power3.out' }, 2.2)
      .to(word, { letterSpacing: '0.1em', textIndent: '0.1em', duration: 0.55, ease: 'power2.out' }, 2.24)

    // 06 · HERO SETTLE (2.8–3.5): el overlay se disuelve y cede al sitio
    tl.to(stage, { scale: 0.94, opacity: 0.4, duration: 0.5, ease: 'power2.in' }, 3.0)
      .to(overlay, { opacity: 0, duration: 0.45, ease: 'power2.inOut' }, 3.05)

    // Click en cualquier parte: saltar al settle final
    overlay.addEventListener('click', () => tl.seek(3.0))

    return 3.1
  }

  let introDelay = 0
  try {
    introDelay = playIntro()
  } catch (e) {
    // Si el intro falla, remover anim para que el contenido sea visible
    document.documentElement.classList.remove('anim')
    console.warn('Intro falló, removiendo anim:', e)
  }

  // Entrada del hero: el isotipo entra con escala, las palabras suben tras
  // su máscara, la línea de la señal se dibuja al final. El estado inicial
  // (oculto) lo pone el CSS bajo html.anim: así no hay destello entre el
  // primer paint y la animación. Los tweens terminan en el estado final y
  // limpian el transform; la opacidad inline (1) queda y pisa la del CSS.
  try {
  gsap
    .timeline({ defaults: { ease: 'power3.out' }, delay: introDelay })
    .fromTo('.hero-kicker', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.55 }, 0.05)
    .to('.word-line', { y: 0, duration: 0.9, stagger: 0.13 }, '-=0.35')
    .fromTo(
      '.hero-sub',
      { opacity: 0, y: 14, filter: 'blur(6px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, clearProps: 'transform,filter' },
      '-=0.5'
    )
    .fromTo('.hero-cta > *', { opacity: 0, y: 14 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.5 }, '-=0.4')
    .fromTo('.hero-stats > div', { opacity: 0, y: 14 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.5 }, '-=0.35')
    .fromTo('.hero-marquee', { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.3')
    .fromTo('.hero-cue', { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.3')
    .fromTo(
      '.cue-line',
      { scaleX: 0, transformOrigin: 'left center' },
      { scaleX: 1, duration: 0.7, ease: 'power2.inOut' },
      '<'
    )
  } catch (e) {
    // Si la timeline del hero falla, remover anim para que el contenido sea visible
    document.documentElement.classList.remove('anim')
    console.warn('Timeline del hero falló, removiendo anim:', e)
  }

  // Reveals de cards/filas: el CSS los tiene en opacity 0 (html.anim) hasta
  // que entran en viewport; aquí solo se anima hacia el estado visible. Con
  // .from el elemento se pintaba visible y luego saltaba a oculto (destello).
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 86%',
    once: true,
    onEnter: (els) => {
      gsap.fromTo(
        els,
        { y: 44, scale: 0.985 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.09,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      )
    },
  })

  // Titulares de sección: suben desenfocándose hacia el foco (blur solo en
  // unos pocos elementos y por una pasada corta; el cuerpo nunca se anima
  // con blur)
  ScrollTrigger.batch('.section-head', {
    start: 'top 88%',
    once: true,
    onEnter: (els) => {
      els.forEach((el) => {
        const title = el.querySelector('.section-title')
        const tl = gsap.timeline()
        tl.fromTo(
          el,
          { y: 30 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', clearProps: 'transform' }
        )
        if (title) {
          tl.fromTo(
            title,
            { filter: 'blur(10px)' },
            { filter: 'blur(0px)', duration: 1.0, ease: 'power2.out', clearProps: 'filter' },
            0
          )
        }
      })
    },
  })

})()
