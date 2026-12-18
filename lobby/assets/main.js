/* 54 ESTUDIO — lobby: fondo topográfico en canvas, entrada del hero y reveals del sitio */
(() => {
  'use strict'

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // ------------------------------------------------------------------
  // Fondo topográfico (canvas): curvas de nivel que derivan sola y se
  // comban suavemente alrededor del cursor. Un solo canvas, ~10 trazos
  // por frame; se pausa con la pestaña oculta y queda estático con
  // reduced-motion. Mejora progresiva: sin JS, fondo liso.
  // ------------------------------------------------------------------
  const initTopo = () => {
    const canvas = document.querySelector('.topo-canvas')
    if (!canvas || !canvas.getContext) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let W = 0
    let H = 0
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 }

    // Una línea de nivel por entrada: posición vertical (fracción), amplitud,
    // longitud de onda, velocidad de deriva, fase y opacidad. La última es el
    // único acento turquesa (dosificado a propósito).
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

    const draw = (t) => {
      ctx.clearRect(0, 0, W, H)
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

    let raf = 0
    let hidden = document.hidden
    const tick = (now) => {
      if (!hidden) {
        mouse.x += (mouse.tx - mouse.x) * 0.06
        mouse.y += (mouse.ty - mouse.y) * 0.06
        draw(now / 1000)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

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
  // Escalado del iframe: la demo vive a 1280x720 y se ajusta al ancho de
  // la card (necesario también con reduced-motion: es layout, no animación)
  // ------------------------------------------------------------------
  const fitIframes = () => {
    document.querySelectorAll('.demo-screen').forEach((screen) => {
      const frame = screen.querySelector('iframe')
      const scale = screen.clientWidth / 1280
      frame.style.transform = `scale(${scale})`
      screen.style.height = `${720 * scale}px`
    })
  }
  fitIframes()
  window.addEventListener('resize', fitIframes)

  // ------------------------------------------------------------------
  // Nav activo: la sección visible marca su enlace (wayfinding, no
  // animación; IntersectionObserver para que funcione también con
  // reduced-motion)
  // ------------------------------------------------------------------
  const navLinks = new Map(
    [...document.querySelectorAll('.site-nav a[href^="#"]')]
      .map((a) => [a.getAttribute('href').slice(1), a])
  )
  if (navLinks.size && 'IntersectionObserver' in window) {
    const setCurrent = (id) => {
      navLinks.forEach((link, key) => {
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
    navLinks.forEach((_link, id) => {
      const section = document.getElementById(id)
      if (section) spy.observe(section)
    })
  }

  if (reduced || !window.gsap) return

  gsap.registerPlugin(ScrollTrigger)

  // Entrada del hero: el isotipo entra con escala y blur, las palabras
  // suben tras su máscara, la línea de la señal se dibuja al final
  gsap
    .timeline({ defaults: { ease: 'power3.out' } })
    .from('.hero-mark', {
      opacity: 0,
      y: 24,
      scale: 0.94,
      duration: 1.1,
      ease: 'power2.out',
    })
    .from('.word-line', { yPercent: 110, duration: 1.0, stagger: 0.14 }, '-=0.55')
    .from(
      '[data-hero]:not(.hero-mark)',
      { opacity: 0, y: 14, filter: 'blur(6px)', duration: 0.8 },
      '-=0.45'
    )
    .from('.hero-cue', { opacity: 0, duration: 0.6 }, '-=0.3')
    .from(
      '.cue-line',
      { scaleX: 0, transformOrigin: 'left center', duration: 0.7, ease: 'power2.inOut' },
      '<'
    )

  // Reveals de cards/filas: suben, asientan y dejan limpio el inline style
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 86%',
    once: true,
    onEnter: (els) => {
      gsap.from(els, {
        y: 44,
        opacity: 0,
        scale: 0.985,
        stagger: 0.09,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
    },
  })

  // Titulares de sección: suben desenfocándose hacia el foco (blur solo en
  // 9 elementos y por una pasada corta; el body nunca se anima con blur)
  ScrollTrigger.batch('.section-head', {
    start: 'top 88%',
    once: true,
    onEnter: (els) => {
      els.forEach((el) => {
        const title = el.querySelector('.section-title')
        const tl = gsap.timeline()
        tl.from(el, { opacity: 0, y: 30, duration: 0.9, ease: 'power3.out' })
        if (title) {
          tl.from(
            title,
            { filter: 'blur(10px)', duration: 1.0, ease: 'power2.out' },
            0
          )
        }
      })
    },
  })
})()
