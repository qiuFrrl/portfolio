import { OrbitControls } from '@react-three/drei'
import { Physics } from '@react-three/rapier'
import { ZERO_G_COLORS, ZERO_G_PHYSICS } from '@/constants'
import { ZERO_G_MODULES } from '@/data'
import { DomoreModel } from '@/3d-component/domore'
import { FloatingModule } from '@/sketch/zero-g-lab/FloatingModule'
import { RoomBounds } from '@/sketch/zero-g-lab/RoomBounds'

/**
 * Clean white studio Rapier micro-gravity physics scene.
 */
export function ZeroGLabScene({ pulseNonce, reducedMotion }) {
  return (
    <>
      <color attach="background" args={[ZERO_G_COLORS.background]} />
      <fog attach="fog" args={[ZERO_G_COLORS.fog, 13, 28]} />

      <ambientLight intensity={1.1} />
      <directionalLight position={[6, 8, 7]} intensity={1.4} color="#ffffff" />
      <directionalLight position={[-6, -2, -4]} intensity={0.6} color="#dbeafe" />

      <DomoreModel position={[0, 0.05, 0]} scale={1.3} reducedMotion={reducedMotion} />

      <Physics gravity={ZERO_G_PHYSICS.gravity} paused={reducedMotion}>
        <RoomBounds />
        {ZERO_G_MODULES.map((module) => (
          <FloatingModule
            key={module.id}
            module={module}
            pulseNonce={pulseNonce}
            reducedMotion={reducedMotion}
          />
        ))}
      </Physics>

      <OrbitControls
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        minDistance={5.5}
        maxDistance={13.5}
      />
    </>
  )
}
