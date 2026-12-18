import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AtelierScene from './scene/AtelierScene.jsx'
import { scroll, dragTarget, pointer } from './scene/state.js'
import { VARIANTS } from './scene/GarmentRig.jsx'

gsap.registerPlugin(ScrollTrigger)

const LOOKS = [
  { n: '01', name: 'La Veste Overture', fabric: 'Lana peinada, forro de seda' },
  { n: '02', name: 'Robe Sculpture', fabric: 'Gazar de seda, moldeado en caliente' },
  { n: '03', name: 'Manteau Cuivre', fabric: 'Alpaca teñida a mano' },
  { n: '04', name: 'Ensemble Encre', fabric: 'Twill de algodón encerado' },
]

export default function App() {
  const root = useRef()
  const stage = useRef()
  const [variantIndex, setVariantIndex] = useState(0)
  const [stageActive, setStageActive] = useState(false)

  // Progreso de scroll global → cámara; reveals de texto con ScrollTrigger
  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => { scroll.current = self.progress },
    })
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((el, i) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          delay: (i % 3) * 0.08,
          scrollTrigger: { trigger: el, start: 'top 85%' },
        })
      })
    }, root)
    const onPointer = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1) * 0.6
    }
    window.addEventListener('pointermove', onPointer)
    return () => {
      st.kill()
      ctx.revert()
      window.removeEventListener('pointermove', onPointer)
    }
  }, [])

  // Escenario del configurador: la rueda hace zoom cuando el zoom no está saturado,
  // y deja pasar el scroll de la página al llegar al límite (salida natural)
  useEffect(() => {
    const el = stage.current
    const io = new IntersectionObserver(
      ([entry]) => setStageActive(entry.intersectionRatio > 0.55),
      { threshold: [0, 0.55, 1] },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const onWheel = (e) => {
      if (!stageActive) return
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
          <p className="kicker mono" data-reveal>N°01 — Autumn Appointments</p>
          <h1 className="display" data-reveal>
            The silhouette<br />
            <em>remembers</em> the hand
          </h1>
          <p className="hero-sub" data-reveal>
            One garment, shaped over four hundred hours in the dark of the atelier.
          </p>
          <div className="scroll-cue mono" aria-hidden="true">
            <span className="cue-line" />
            Scroll
          </div>
        </section>

        <section className="piece" id="piece">
          <div className="piece-block right" data-reveal>
            <p className="mono kicker">N°02 — The Cut</p>
            <h2 className="serif">
              Cut from a single <em>line</em>
            </h2>
            <p className="body-copy">
              The jacket leaves the table as one piece of wool. No darts, no seam
              where a seam was not needed. It holds the body the way a drawing
              holds a page.
            </p>
          </div>
          <div className="piece-block left" data-reveal>
            <p className="mono kicker">N°03 — The Reveal</p>
            <h2 className="serif">
              Opened, never <em>undone</em>
            </h2>
            <p className="body-copy">
              Scroll, and the outer layers part along the back seam — not to
              undress the garment, but to show the structure underneath: canvas,
              horsehair, and the tailor's chalk still faintly visible.
            </p>
          </div>
        </section>

        <section className="stage-section" id="atelier" ref={stage}>
          <div className={`stage-frame ${stageActive ? 'active' : ''}`}>
            <p className="mono kicker">N°04 — Atelier Fitting</p>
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
