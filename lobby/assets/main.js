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

    // Partículas: motas que ascienden muy despacio, con vaivén y parallax de
    // ratón según profundidad. Unas pocas en turquesa; el resto gris marca.
    const MOTES = Array.from({ length: 42 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      size: 0.8 + Math.random() * 1.5,
      rise: 0.008 + Math.random() * 0.02,
      sway: 14 + Math.random() * 26,
      phase: Math.random() * Math.PI * 2,
      depth: 0.35 + Math.random() * 0.65,
      accent: i % 7 === 0,
      alpha: 0.10 + Math.random() * 0.22,
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = window.innerWidth
      H = window.innerHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    // Combamiento local: la curva se aparta del cursor con una gaussiana
    // estrecha; el efecto es un "eco" suave, nunca un agujero.
    const bump = (x, baseY) => {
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
        ctx.fillStyle = m.accent
          ? `rgba(0, 210, 196, ${m.alpha})`
          : `rgba(110, 117, 130, ${m.alpha})`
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
        const baseY = line.y * H
        ctx.strokeStyle = line.accent
          ? `rgba(0, 210, 196, ${line.alpha})`
          : `rgba(110, 117, 130, ${line.alpha})`
        ctx.beginPath()
        for (let x = -40; x <= W + 40; x += 14) {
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
    const tick = (now) => {
      if (!hidden) {
        mouse.x += (mouse.tx - mouse.x) * 0.06
        mouse.y += (mouse.ty - mouse.y) * 0.06
        draw(now / 1000)
      }
      requestAnimationFrame(tick)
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

  if (reduced || !window.gsap) return

  gsap.registerPlugin(ScrollTrigger)

  // Entrada del hero: el isotipo entra con escala, las palabras suben tras
  // su máscara, la línea de la señal se dibuja al final. El estado inicial
  // (oculto) lo pone el CSS bajo html.anim: así no hay destello entre el
  // primer paint y la animación. Los tweens terminan en el estado final y
  // limpian el transform; la opacidad inline (1) queda y pisa la del CSS.
  gsap
    .timeline({ defaults: { ease: 'power3.out' } })
    .fromTo(
      '.hero-mark',
      { y: 24, scale: 0.94 },
      { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: 'power2.out', clearProps: 'transform' }
    )
    .to('.word-line', { y: 0, duration: 1.0, stagger: 0.14 }, '-=0.55')
    .fromTo(
      '[data-hero]:not(.hero-mark)',
      { y: 14, filter: 'blur(6px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, clearProps: 'transform,filter' },
      '-=0.45'
    )
    .to('.hero-rule', { scaleX: 1, duration: 0.8, ease: 'power2.inOut' }, '-=0.4')
    .to('.hero-cue', { opacity: 1, duration: 0.6 }, '-=0.4')
    .to(
      '.cue-line',
      { scaleX: 1, transformOrigin: 'left center', duration: 0.7, ease: 'power2.inOut' },
      '<'
    )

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

  // Parallax de las escenas de demo: la vista en vivo se desplaza apenas
  // mientras la escena cruza el viewport (profundidad cinemática)
  document.querySelectorAll('.demo-scene').forEach((scene) => {
    const screen = scene.querySelector('.demo-screen')
    if (!screen) return
    gsap.fromTo(
      screen,
      { y: -14 },
      {
        y: 14,
        ease: 'none',
        scrollTrigger: { trigger: scene, start: 'top bottom', end: 'bottom top', scrub: true },
      }
    )
  })
})()
