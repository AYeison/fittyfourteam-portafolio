/* 54 ESTUDIO — lobby: entrada del hero, parallax del fondo y scroll narrativo */
(() => {
  'use strict'

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Fallback SVG del isotipo LiV si el PNG tarda o falla
  window.heroMarkFallback = () => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    svg.setAttribute('viewBox', '0 0 124 64')
    svg.setAttribute('width', '160')
    svg.setAttribute('height', '83')
    svg.setAttribute('fill', 'none')
    svg.setAttribute('stroke', '#ffffff')
    svg.innerHTML =
      '<path d="M22 8 V44 Q22 54 32 54 H58" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M33 32 H49" stroke-width="8" stroke-linecap="round"/>' +
      '<circle cx="70" cy="13" r="5" fill="#ffffff" stroke="none"/>' +
      '<path d="M70 26 V54" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M82 8 L97 54 L112 8" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'
    return svg
  }

  // Escalado del iframe para que la demo (1280x720) quepa en la card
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

  if (reduced || !window.gsap) return

  gsap.registerPlugin(ScrollTrigger)

  // Entrada del hero: reveal escalonado con máscara
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  heroTl
    .from('.hero-mark', { opacity: 0, y: 24, duration: 0.9 })
    .from('.word-line', { yPercent: 110, duration: 0.9, stagger: 0.12 }, '-=0.5')
    .from('[data-reveal-sub]', { opacity: 0, y: 14, duration: 0.7 }, '-=0.4')
    .from('.hero-cue', { opacity: 0, duration: 0.6 }, '-=0.3')

  // Parallax del fondo topográfico: las dos capas siguen al ratón a distinta velocidad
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

  // Scroll narrativo: el hero se hunde y difumina mientras entra el grid
  gsap.to('.hero-inner', {
    yPercent: -18,
    opacity: 0.25,
    ease: 'none', // con scrub el easing se deja en none
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  })

  // Reveals del grid: cards escalonadas
  gsap.utils.toArray('[data-reveal-card]').forEach((card, i) => {
    gsap.from(card, {
      y: 48,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      delay: (i % 2) * 0.08,
      scrollTrigger: { trigger: card, start: 'top 86%' },
    })
  })

  gsap.utils.toArray('.section-head, .outro > *').forEach((el) => {
    gsap.from(el, {
      y: 32,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%' },
    })
  })
})()
