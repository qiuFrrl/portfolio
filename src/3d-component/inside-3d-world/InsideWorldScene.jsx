import { ContactShadows, OrbitControls } from '@react-three/drei'
import { DomoreModel } from '@/3d-component/domore'

/**
 * Infinite pure-white studio scene with no grid lines and grounded 3D Domore.
 */
export function InsideWorldScene({ reducedMotion }) {
  return (
    <>
      <color attach="background" args={['#ffffff']} />
      <fog attach="fog" args={['#ffffff', 12, 34]} />

      <ambientLight intensity={1.1} />
      <directionalLight position={[5, 8, 6]} intensity={1.65} color="#ffffff" />
      <directionalLight position={[-5, 3, -4]} intensity={0.7} color="#e2e8f0" />

      {/* Grounded Domore standing firmly at y = 0 */}
      <DomoreModel position={[0, 0, 0]} scale={1.15} reducedMotion={reducedMotion} />

      {/* Soft grounded studio shadow (no grid/axes lines) */}
      <ContactShadows
        position={[0, 0.002, 0]}
        opacity={0.28}
        scale={10}
        blur={2.4}
        far={4}
        color="#0f172a"
      />

      <OrbitControls
        target={[0, 0.85, 0]}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        minDistance={3.2}
        maxDistance={9.5}
        maxPolarAngle={Math.PI / 2 - 0.04}
      />
    </>
  )
}
