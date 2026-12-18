/* 54 ESTUDIO — lobby: entrada del hero, parallax del fondo y reveals del sitio */
(() => {
  'use strict'

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Escalado del iframe: la demo vive a 1280x720 y se ajusta al ancho de la card
  // (necesario también con reduced-motion: es layout, no animación)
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

  // Nav activo: la sección visible marca su enlace (wayfinding, no animación;
  // IntersectionObserver para que funcione también con reduced-motion)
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

  // Entrada del hero: máscara por línea, una sola vez al cargar
  gsap
    .timeline({ defaults: { ease: 'power3.out' } })
    .from('.hero-mark', { opacity: 0, y: 24, duration: 0.9 })
    .from('.word-line', { yPercent: 110, duration: 0.9, stagger: 0.12 }, '-=0.5')
    .from('[data-hero]:not(.hero-mark)', { opacity: 0, y: 14, duration: 0.7 }, '-=0.4')
    .from('.hero-cue', { opacity: 0, duration: 0.6 }, '-=0.3')

  // Parallax del fondo: dos capas siguen al ratón a distinta velocidad
  const layers = document.querySelectorAll('.topo-layer')
  const target = { x: 0, y: 0 }
  const current = { x: 0, y: 0 }
  window.addEventListener('pointermove', (e) => {
    target.x = (e.clientX / window.innerWidth) * 2 - 1
    target.y = (e.clientY / window.innerHeight) * 2 - 1
  })
  gsap.ticker.add(() => {
    current.x += (target.x - current.x) * 0.06
    current.y += (target.y - current.y) * 0.06
    layers.forEach((layer) => {
      const depth = parseFloat(layer.dataset.parallax) || 0.5
      layer.style.transform = `translate(${current.x * -28 * depth}px, ${current.y * -20 * depth}px)`
    })
  })

  // Reveals: un batch agrupado para todo el sitio (mejor que un trigger por elemento)
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 86%',
    once: true,
    onEnter: (els) => {
      gsap.from(els, {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
      })
    },
  })
})()
