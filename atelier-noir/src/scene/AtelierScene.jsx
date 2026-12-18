import { Canvas } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import CameraRig from './CameraRig.jsx'
import GarmentRig, { VARIANTS } from './GarmentRig.jsx'

function StudioLights() {
  return (
    <>
      {/* Luz de estudio: key cálida frontal-derecha, fill cobre por la izquierda, rim trasero */}
      <ambientLight intensity={0.12} />
      <spotLight
        position={[4, 6.5, 4.5]}
        angle={0.5}
        penumbra={1}
        intensity={260}
        color="#f5f0e8"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-5, 1.2, 2.5]} intensity={14} color="#b87333" />
      <spotLight position={[-3, 4, -5]} angle={0.6} penumbra={1} intensity={90} color="#8a94a6" />
    </>
  )
}

export default function AtelierScene({ variantIndex }) {
  return (
    <Canvas
      camera={{ position: [0, 0.35, 5.4], fov: 38, near: 0.1, far: 40 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: false, toneMapping: THREE.ACESFilmicToneMapping }}
    >
      <color attach="background" args={['#0a0a0a']} />
      <fog attach="fog" args={['#0a0a0a', 9, 17]} />
      <StudioLights />
      <CameraRig />
      <GarmentRig variantIndex={variantIndex} />
      <ContactShadows position={[0, -2.05, 0]} opacity={0.6} scale={10} blur={2.8} far={3.2} color="#000000" />
    </Canvas>
  )
}

export { VARIANTS }
