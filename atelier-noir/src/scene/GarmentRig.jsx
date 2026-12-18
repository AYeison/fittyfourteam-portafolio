import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scroll, drag, dragTarget, pointer } from './state.js'

export const VARIANTS = [
  { name: 'Noir', hex: '#161514', sheen: '#3d3a35' },
  { name: 'Ivoire', hex: '#ded5c2', sheen: '#f5f0e8' },
  { name: 'Cuivre', hex: '#7c5426', sheen: '#c9924e' },
  { name: 'Ardoise', hex: '#34383e', sheen: '#6a7078' },
]

// Silueta escultórica: radio (x) en función de la altura (y), de la baja (y=-1.73) al cuello (y=1.18)
const GOWN_PROFILE = [
  [0.02, 1.18], [0.1, 1.15], [0.22, 0.95], [0.3, 0.55], [0.26, 0.15],
  [0.34, -0.25], [0.55, -0.85], [0.78, -1.45], [0.86, -1.68], [0.8, -1.73],
]

// Capa exterior (abrigo): dos mitades con hueco al frente, se abren con el scroll
const SHELL_PROFILE = [
  [0.17, 1.08], [0.31, 0.9], [0.41, 0.45], [0.38, 0.05], [0.46, -0.3], [0.52, -0.58],
]

function lathe(profile, segments, phiStart, phiLength) {
  const pts = profile.map(([r, y]) => new THREE.Vector2(r, y))
  return new THREE.LatheGeometry(pts, segments, phiStart, phiLength)
}

function displaceCloth(geometry) {
  // Pliegues de tela: ruido senoidal radial, más fuerte hacia la baja
  const pos = geometry.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i)
    const hem = THREE.MathUtils.smoothstep(-y, 0.4, 1.7)
    const n = Math.sin(x * 4.1 + y * 2.3) * Math.sin(z * 3.7 - y * 1.9) * Math.sin(y * 2.7 + 1.2)
    const s = 1 + n * 0.07 * (0.35 + hem)
    pos.setXYZ(i, x * s, y, z * s)
  }
  geometry.computeVertexNormals()
  return geometry
}

function useVariant(variantIndex, refs) {
  const target = useMemo(() => new THREE.Color(), [])
  const sheen = useMemo(() => new THREE.Color(), [])
  return (delta) => {
    const k = 1 - Math.pow(0.005, delta)
    target.set(VARIANTS[variantIndex].hex)
    sheen.set(VARIANTS[variantIndex].sheen)
    for (const m of refs) {
      m.color.lerp(target, k)
      m.sheenColor.lerp(sheen, k)
    }
  }
}

export default function GarmentRig({ variantIndex }) {
  const group = useRef()
  const gownMat = useRef()
  const shellMatA = useRef()
  const shellMatB = useRef()
  const lerpVariant = useVariant(variantIndex, [
    gownMat, shellMatA, shellMatB,
  ])

  const gownGeo = useMemo(() => displaceCloth(lathe(GOWN_PROFILE, 96, 0, Math.PI * 2)), [])
  const shellGeoA = useMemo(() => lathe(SHELL_PROFILE, 72, 0.55, Math.PI - 0.55), [])
  const shellGeoB = useMemo(() => lathe(SHELL_PROFILE, 72, Math.PI + 0.55, Math.PI - 0.55), [])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const p = scroll.current
    const k = 1 - Math.pow(0.002, delta)

    // Rotación: giro lento en reposo + barrido narrativo con el scroll + arrastre 360° del usuario
    drag.current = THREE.MathUtils.lerp(drag.current, dragTarget.current, k)
    group.current.rotation.y = t * 0.1 + p * 2.1 + drag.current
    group.current.rotation.z = Math.sin(t * 0.4) * 0.015 + pointer.x * 0.03
    group.current.position.y = Math.sin(t * 0.55) * 0.05 - 0.25

    // "Revelado": las mitades del abrigo se separan con el scroll (p 0.15 → 0.5)
    const open = THREE.MathUtils.smoothstep(p, 0.15, 0.5)
    group.current.children[0].rotation.y = open * 0.55
    group.current.children[1].rotation.y = -open * 0.55

    lerpVariant(delta)
  })

  return (
    <group ref={group} position={[0, -0.25, 0]}>
      <group>
        <mesh geometry={shellGeoA}>
          <meshPhysicalMaterial
            ref={shellMatA}
            color={VARIANTS[0].hex}
            sheen={1}
            sheenColor={VARIANTS[0].sheen}
            sheenRoughness={0.5}
            roughness={0.66}
            metalness={0.04}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
      <group>
        <mesh geometry={shellGeoB}>
          <meshPhysicalMaterial
            ref={shellMatB}
            color={VARIANTS[0].hex}
            sheen={1}
            sheenColor={VARIANTS[0].sheen}
            sheenRoughness={0.5}
            roughness={0.66}
            metalness={0.04}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
      <mesh geometry={gownGeo}>
        <meshPhysicalMaterial
          ref={gownMat}
          color={VARIANTS[0].hex}
          sheen={1}
          sheenColor={VARIANTS[0].sheen}
          sheenRoughness={0.55}
          roughness={0.72}
          metalness={0.04}
        />
      </mesh>
    </group>
  )
}
