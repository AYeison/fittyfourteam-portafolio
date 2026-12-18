import { Canvas } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import CameraRig from './CameraRig.jsx'
import GarmentRig, { VARIANTS } from './GarmentRig.jsx'

// Iluminación de estudio: key cálida, fill cobre, rim frío
function StudioLights() {
  return (
    <>
      <ambientLight intensity={0.14} />
      <spotLight
        position={[4.5, 6, 4]}
        angle={0.5}
        penumbra={1}
        intensity={320}
        color="#f5f0e8"
      />
      <pointLight position={[-4.5, 0.5, 3]} intensity={12} color="#b87333" />
      <spotLight position={[-3, 5, -5.5]} angle={0.6} penumbra={1} intensity={150} color="#9aa7b8" />
    </>
  )
}

export default function AtelierScene({ variantIndex }) {
  return (
    <Canvas
      camera={{ position: [0, 0.4, 5.2], fov: 36, near: 0.1, far: 40 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: false, toneMapping: THREE.ACESFilmicToneMapping }}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = 1.12
        document.querySelector('.scene-layer')?.classList.add('ready')
      }}
    >
      <color attach="background" args={['#0a0a0a']} />
      <fog attach="fog" args={['#0a0a0a', 9, 17]} />
      <StudioLights />
      <CameraRig />
      <GarmentRig variantIndex={variantIndex} />
      <ContactShadows position={[0, -2.05, 0]} opacity={0.55} scale={10} blur={2.8} far={3.2} color="#000000" />
    </Canvas>
  )
}

export { VARIANTS }
