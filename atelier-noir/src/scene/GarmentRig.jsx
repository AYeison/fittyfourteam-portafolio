import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mode, pieceP, drag, dragTarget, pointer, REDUCED } from './state.js'

export const VARIANTS = [
  { name: 'Noir', hex: '#161514', sheen: '#3d3a35' },
  { name: 'Ivoire', hex: '#ded5c2', sheen: '#f5f0e8' },
  { name: 'Cuivre', hex: '#7c5426', sheen: '#c9924e' },
  { name: 'Ardoise', hex: '#34383e', sheen: '#6a7078' },
]

// Silueta escultórica: radio (x) por altura (y), de la baja (y=-1.75) al cuello (y=1.22)
const GOWN_PROFILE = [
  [0.02, 1.22], [0.09, 1.18], [0.2, 1.0], [0.29, 0.6], [0.25, 0.2],
  [0.32, -0.2], [0.5, -0.8], [0.72, -1.4], [0.84, -1.7], [0.78, -1.75],
]

// Capa exterior (abrigo): dos mitades con hueco al frente; phi=0 mira a cámara (+Z)
const SHELL_PROFILE = [
  [0.16, 1.1], [0.3, 0.92], [0.4, 0.48], [0.37, 0.08], [0.45, -0.28], [0.52, -0.7],
]

function lathe(profile, segments, phiStart = 0, phiLength = Math.PI * 2) {
  const pts = profile.map(([r, y]) => new THREE.Vector2(r, y))
  return new THREE.LatheGeometry(pts, segments, phiStart, phiLength)
}

// Pliegues de tela por ángulo + caída, con twist asimétrico hacia la baja
function sculptCloth(geometry) {
  const pos = geometry.attributes.position
  const v = new THREE.Vector3()
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    const hem = THREE.MathUtils.smoothstep(-v.y, 0.3, 1.75)
    const angle = Math.atan2(v.z, v.x)
    const n =
      Math.sin(angle * 6 + v.y * 2.0) * 0.5 +
      Math.sin(angle * 11 - v.y * 3.1) * 0.3 +
      Math.sin(v.y * 1.7 + 1.2) * 0.2
    const s = 1 + n * 0.06 * (0.25 + hem * 0.95)
    const twist = hem * 0.28
    const cos = Math.cos(twist), sin = Math.sin(twist)
    const x = v.x * cos - v.z * sin
    const z = v.x * sin + v.z * cos
    pos.setXYZ(i, x * s, v.y + n * 0.015 * hem, z * s)
  }
  geometry.computeVertexNormals()
  return geometry
}

function ClothMaterial({ matRef, roughness }) {
  return (
    <meshPhysicalMaterial
      ref={matRef}
      color={VARIANTS[0].hex}
      sheen={1}
      sheenColor={VARIANTS[0].sheen}
      sheenRoughness={0.55}
      roughness={roughness}
      metalness={0.04}
      side={THREE.DoubleSide}
    />
  )
}

export default function GarmentRig({ variantIndex }) {
  const group = useRef()
  const mats = [useRef(), useRef(), useRef()]

  const gownGeo = useMemo(() => sculptCloth(lathe(GOWN_PROFILE, 128)), [])
  const shellA = useMemo(() => lathe(SHELL_PROFILE, 96, 0.6, Math.PI - 1.2), [])
  const shellB = useMemo(() => lathe(SHELL_PROFILE, 96, Math.PI + 0.6, Math.PI - 1.2), [])

  const target = useMemo(() => new THREE.Color(), [])
  const sheen = useMemo(() => new THREE.Color(), [])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const k = 1 - Math.pow(0.002, delta)

    // Transición de color hacia la variante activa
    target.set(VARIANTS[variantIndex].hex)
    sheen.set(VARIANTS[variantIndex].sheen)
    for (const m of mats) {
      m.current.color.lerp(target, k)
      m.current.sheenColor.lerp(sheen, k)
    }

    // Rotación: giro en reposo + arrastre 360° (todo sumado al modo actual)
    drag.current = THREE.MathUtils.lerp(drag.current, dragTarget.current, k)
    const idle = REDUCED ? 0 : t * 0.08
    const base = idle + drag.current + (mode.current === 'piece' ? 0 : pieceP.current * 0)
    group.current.rotation.y = base
    if (!REDUCED) {
      group.current.rotation.z = Math.sin(t * 0.4) * 0.012 + pointer.x * 0.02
      group.current.position.y = -0.25 + Math.sin(t * 0.55) * 0.04
    }

    // "Revelado": las mitades del abrigo se separan con el avance del pin
    const open = REDUCED ? 0.3 : THREE.MathUtils.smoothstep(pieceP.current, 0.15, 0.65)
    group.current.children[0].rotation.y = open * 0.6
    group.current.children[1].rotation.y = -open * 0.6
  })

  return (
    <group ref={group} position={[0, -0.25, 0]}>
      <group>
        <mesh geometry={shellA}>
          <ClothMaterial matRef={mats[0]} roughness={0.66} />
        </mesh>
      </group>
      <group>
        <mesh geometry={shellB}>
          <ClothMaterial matRef={mats[1]} roughness={0.66} />
        </mesh>
      </group>
      <mesh geometry={gownGeo}>
        <ClothMaterial matRef={mats[2]} roughness={0.72} />
      </mesh>
      {/* Firma: cinturón de cobre que corta la tela */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.2, 0]}>
        <torusGeometry args={[0.27, 0.013, 12, 72]} />
        <meshStandardMaterial color="#b87333" metalness={0.85} roughness={0.35} />
      </mesh>
    </group>
  )
}
