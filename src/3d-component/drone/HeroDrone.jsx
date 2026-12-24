import { Canvas } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { useHeroScrollProgress } from '@/hooks'
import { useSceneStore } from '@/store'
import { DroneScene } from '@/3d-component/drone/DroneScene'

/**
 * Fixed transparent 3D drone overlay for Hero scroll and drone project modal.
 */
export function HeroDrone() {
  const { progressRef, isActive } = useHeroScrollProgress()
  const reducedMotion = Boolean(useReducedMotion())
  const modalPhase = useSceneStore((state) => state.droneModalPhase)

  const isVisible = isActive || modalPhase !== 'closed'
  const zClass = modalPhase !== 'closed' ? 'z-[60]' : 'z-[5]'

  return (
    <div
      aria-hidden="true"
      style={{ visibility: isVisible ? 'visible' : 'hidden', pointerEvents: 'none' }}
      className={`pointer-events-none fixed inset-0 ${zClass}`}
    >
      <Canvas
        frameloop={isVisible ? 'always' : 'never'}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.5, 5.2], fov: 42 }}
        style={{ pointerEvents: 'none' }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.domElement.style.pointerEvents = 'none'
        }}
      >
        <DroneScene
          progressRef={progressRef}
          modalPhase={modalPhase}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  )
}

export default HeroDrone
