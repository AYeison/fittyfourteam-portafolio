import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import AtelierScene from './scene/AtelierScene.jsx'
import { mode, heroP, pieceP, dragTarget, pointer, REDUCED } from './scene/state.js'
import { VARIANTS } from './scene/GarmentRig.jsx'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const LOOKS = [
  { n: '01', name: 'La Veste Overture', fabric: 'Lana peinada, forro de seda' },
  { n: '02', name: 'Robe Sculpture', fabric: 'Gazar de seda, moldeado en caliente' },
  { n: '03', name: 'Manteau Cuivre', fabric: 'Alpaca teñida a mano' },
  { n: '04', name: 'Ensemble Encre', fabric: 'Twill de algodón encerado' },
]

const PIECE_BEATS = [
  {
    kicker: 'N°02 — The Cut',
    title: <>Cut from a single <em>line</em></>,
    body: 'The jacket leaves the table as one piece of wool. No darts, no seam where a seam was not needed. It holds the body the way a drawing holds a page.',
    side: 'right',
  },
  {
    kicker: 'N°03 — The Reveal',
    title: <>Opened, never <em>undone</em></>,
    body: 'The outer layers part along the back seam — not to undress the garment, but to show the structure underneath: canvas, horsehair, and the tailor\'s chalk still faintly visible.',
    side: 'left',
  },
  {
    kicker: 'N°04 — The Fall',
    title: <>Weight that <em>drapes</em></>,
    body: 'Wool keeps its own opinion about gravity. The hem settles where the cloth decides, and the copper belt holds the middle still.',
    side: 'right',
  },
]

export default function App() {
  const root = useRef()
  const stage = useRef()
  const [variantIndex, setVariantIndex] = useState(0)
  const [stageActive, setStageActive] = useState(false)

  useGSAP(() => {
    // Entrada del hero
    if (!REDUCED) {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero .kicker', { opacity: 0, y: 16, duration: 0.7 })
        .from('.hero .display', { opacity: 0, y: 36, duration: 0.9 }, '-=0.4')
        .from('.hero-sub', { opacity: 0, y: 18, duration: 0.7 }, '-=0.5')
        .from('.scroll-cue', { opacity: 0, duration: 0.6 }, '-=0.3')
    }

    // Progreso de secciones → refs que lee la cámara en el frame loop
    ScrollTrigger.create({
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onToggle: (self) => { if (self.isActive) mode.current = 'hero' },
      onUpdate: (self) => { heroP.current = self.progress },
    })

    // Sección pinned: el scroll controla la órbita, la apertura y los tres textos
    const beatTl = gsap.timeline({
      scrollTrigger: {
        trigger: '.piece',
        start: 'top top',
        end: '+=250%',
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onToggle: (self) => { if (self.isActive) mode.current = 'piece' },
        onUpdate: (self) => {
          pieceP.current = self.progress
          const rail = document.querySelector('.piece-rail i')
          if (rail) rail.style.transform = `scaleY(${self.progress})`
        },
      },
    })
    PIECE_BEATS.forEach((_, i) => {
      const beat = `.beat-${i}`
      if (i === 0) {
        beatTl.fromTo(beat, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1 })
      } else {
        beatTl.fromTo(beat, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1 })
      }
      if (i < PIECE_BEATS.length - 1) {
        beatTl.to(beat, { opacity: 0, y: -40, duration: 1 }, '+=1.4')
      }
    })

    ScrollTrigger.create({
      trigger: '.stage-section',
      start: 'top 60%',
      end: 'bottom 40%',
      onToggle: (self) => { if (self.isActive) mode.current = 'stage' },
    })

    ScrollTrigger.create({
      trigger: '.collection',
      start: 'top 55%',
      end: 'bottom top',
      onToggle: (self) => {
        if (self.isActive) mode.current = 'outro'
        else mode.current = 'stage'
      },
    })

    // Reveals por batch: un trigger agrupado en vez de uno por elemento
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 86%',
      once: true,
      onEnter: (els) => {
        if (REDUCED) return
        gsap.from(els, {
          y: 40,
          opacity: 0,
          stagger: 0.12,
          duration: 0.8,
          ease: 'power3.out',
        })
      },
    })
  }, { scope: root })

  // Escenario del configurador: la rueda hace zoom hasta saturar y luego deja pasar el scroll
  useGSAP(() => {
    const el = stage.current
    const io = new IntersectionObserver(
      ([entry]) => setStageActive(entry.intersectionRatio > 0.55),
      { threshold: [0, 0.55, 1] },
    )
    io.observe(el)
    return () => io.disconnect()
  }, { scope: root })

  useGSAP(() => {
    const onWheel = (e) => {
      if (!stageActive || REDUCED) return
      const next = gsap.utils.clamp(-0.9, 1.3, zoomTarget.current + e.deltaY * 0.0016)
      if (next === zoomTarget.current) return
      e.preventDefault()
      zoomTarget.current = next
    }
    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [stageActive])

  const onDragStart = (e) => {
    if (!stageActive) return
    const startX = e.clientX
    const startDrag = dragTarget.current
    const move = (ev) => { dragTarget.current = startDrag + (ev.clientX - startX) * 0.006 }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  return (
    <div ref={root} className="page">
      <a className="studio-back" href="../../index.html">← 54 ESTUDIO</a>
      <div className="scene-layer" aria-hidden="true">
        <AtelierScene variantIndex={variantIndex} />
      </div>

      <header className="nav">
        <span className="brand">Atelier&nbsp;Noir</span>
        <nav className="nav-links">
          <a href="#piece">The Piece</a>
          <a href="#atelier">Atelier</a>
          <a href="#collection">Collection</a>
          <a href="#contact" className="nav-cta">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="kicker mono">N°01 — Autumn Appointments</p>
            <h1 className="display">
              The silhouette<br />
              <em>remembers</em> the hand
            </h1>
            <p className="hero-sub">
              One garment, shaped over four hundred hours in the dark of the atelier.
            </p>
          </div>
          <div className="scroll-cue mono" aria-hidden="true">
            <span className="cue-line" />
            Scroll
          </div>
        </section>

        <section className="piece" id="piece">
          <div className="piece-stage">
            <span className="piece-rail" aria-hidden="true"><i /></span>
            {PIECE_BEATS.map((b, i) => (
              <div key={i} className={`piece-block ${b.side} beat-${i}`}>
                <p className="kicker mono">{b.kicker}</p>
                <h2 className="serif">{b.title}</h2>
                <p className="body-copy">{b.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="stage-section" id="atelier" ref={stage}>
          <div className={`stage-frame ${stageActive ? 'active' : ''}`}>
            <p className="mono kicker">N°05 — Atelier Fitting</p>
            <h2 className="serif small">
              Turn the <em>piece</em>
            </h2>
            <p className="stage-hint mono">
              {stageActive ? 'Drag to rotate — wheel to approach' : 'Keep scrolling to enter the fitting room'}
            </p>
            <div className="variants" onPointerDown={onDragStart}>
              {VARIANTS.map((v, i) => (
                <button
                  key={v.name}
                  className={`variant ${i === variantIndex ? 'on' : ''}`}
                  onClick={() => setVariantIndex(i)}
                >
                  <span className="swatch" style={{ background: v.hex }} />
                  {v.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="collection" id="collection">
          <h2 className="serif" data-reveal>
            Four looks, one <em>vocabulary</em>
          </h2>
          <ul className="looks">
            {LOOKS.map((l) => (
              <li key={l.n} className="look-row" data-reveal>
                <span className="mono look-n">{l.n}</span>
                <span className="look-name">{l.name}</span>
                <span className="look-fabric">{l.fabric}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="cta" id="contact">
          <h2 className="display" data-reveal>
            Come see it<br /><em>in the room</em>
          </h2>
          <a className="btn" href="mailto:appointments@ateliernoir.example" data-reveal>
            <span className="btn-roll">
              <span>Explore the Collection</span>
              <span>Explore the Collection</span>
            </span>
          </a>
          <p className="mono cta-note" data-reveal>Paris — by appointment — ATELIER NOIR</p>
        </section>
      </main>

      <footer className="footer mono">
        <span>© MMXXV Atelier Noir</span>
        <span>A demonstration piece</span>
        <a className="studio-sign" href="https://github.com/AYeison/fittyfourteam-portafolio" target="_blank" rel="noreferrer">
          <img src={`${import.meta.env.BASE_URL}54estudio-signature.png`} alt="54 ESTUDIO" width="88" height="26" />
          <span>crafted by</span>
        </a>
      </footer>
    </div>
  )
}
