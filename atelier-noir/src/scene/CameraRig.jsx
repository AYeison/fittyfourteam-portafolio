import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scroll, drag, dragTarget, pointer, zoom, zoomTarget } from './state.js'

const CAM_KEYS = [
  { p: 0.0, pos: [0.0, 0.35, 5.4], look: [-0.7, 0.1, 0] },
  { p: 0.28, pos: [2.7, 0.9, 3.7], look: [0.35, 0.2, 0] },
  { p: 0.55, pos: [-2.3, 0.15, 3.5], look: [-0.25, 0.05, 0] },
  { p: 0.75, pos: [0, 0.5, 3.3], look: [0, 0.15, 0] },
  { p: 1.0, pos: [0, 0.25, 6.2], look: [0, 0, 0] },
]

const smooth = (t) => t * t * (3 - 2 * t)

function sampleCameras(p) {
  let i = 0
  while (i < CAM_KEYS.length - 2 && p > CAM_KEYS[i + 1].p) i++
  const a = CAM_KEYS[i]
  const b = CAM_KEYS[i + 1]
  const t = smooth(THREE.MathUtils.clamp((p - a.p) / (b.p - a.p), 0, 1))
  return {
    pos: a.pos.map((v, k) => THREE.MathUtils.lerp(v, b.pos[k], t)),
    look: a.look.map((v, k) => THREE.MathUtils.lerp(v, b.look[k], t)),
  }
}

export default function CameraRig() {
  const cam = useRef()
  const look = useMemo(() => new THREE.Vector3(), [])
  const desired = useMemo(() => new THREE.Vector3(), [])

  useFrame((state, delta) => {
    const k = 1 - Math.pow(0.001, delta)
    const { pos, look: lk } = sampleCameras(scroll.current)

    zoom.current = THREE.MathUtils.lerp(zoom.current, zoomTarget.current, k)

    desired.set(pos[0], pos[1], pos[2])
    desired.z = THREE.MathUtils.clamp(desired.z - zoom.current, 2.1, 6.5)
    desired.x += pointer.x * 0.35
    desired.y += pointer.y * 0.22

    cam.current ??= state.camera
    state.camera.position.lerp(desired, k)
    look.set(lk[0], lk[1], lk[2])
    state.camera.lookAt(look)
  })

  return null
}

export { drag, dragTarget }
