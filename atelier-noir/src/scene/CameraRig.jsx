import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import {
  mode, heroP, pieceP, drag, dragTarget, pointer, zoom, zoomTarget, REDUCED,
} from './state.js'

// Posiciones de cámara por sección. En "piece" el orbital depende de pieceP.
const CAMS = {
  hero: { pos: [0.0, 0.4, 5.2], look: [-0.65, 0.1, 0] },
  piece: { pos: [0.0, 0.45, 3.6], look: [0, 0.1, 0] },
  stage: { pos: [0, 0.15, 3.4], look: [0, -0.05, 0] },
  outro: { pos: [0, 0.35, 6.4], look: [0, 0, 0] },
}

export default function CameraRig() {
  const desired = useMemo(() => new THREE.Vector3(), [])
  const look = useMemo(() => new THREE.Vector3(), [])
  const lookTarget = useMemo(() => new THREE.Vector3(), [])

  useFrame((state, delta) => {
    const cam = state.camera
    const k = 1 - Math.pow(0.0015, delta)

    zoom.current = THREE.MathUtils.lerp(zoom.current, zoomTarget.current, k)

    const m = CAMS[mode.current] ?? CAMS.hero
    let px = m.pos[0], py = m.pos[1], pz = m.pos[2]
    let lx = m.look[0], ly = m.look[1], lz = m.look[2]

    // Órbita narrativa dentro de la sección pinned (pieceP 0→1: derecha → frente → izquierda)
    if (mode.current === 'piece' && !REDUCED) {
      const a = (pieceP.current - 0.5) * 1.6
      px = Math.sin(a) * 3.1
      pz = Math.cos(a) * 3.1
      py = 0.45 - pieceP.current * 0.35
      lx = 0; ly = 0.05; lz = 0
    }

    desired.set(px, py, pz)
    // Zoom del escenario de pruebas: acercar a lo largo del eje de vista
    if (mode.current === 'stage') {
      desired.multiplyScalar(THREE.MathUtils.clamp(1 - zoom.current * 0.35, 0.62, 1.3))
    }

    // Parallax sutil de ratón (desactivado con reduced motion)
    if (!REDUCED) {
      desired.x += pointer.x * 0.3
      desired.y += pointer.y * 0.18
    }

    cam.position.lerp(desired, k)
    lookTarget.set(lx, ly, lz)
    look.lerp(lookTarget, k)
    cam.lookAt(look)
  })

  return null
}
