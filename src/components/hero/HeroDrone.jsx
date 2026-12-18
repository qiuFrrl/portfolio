import { Canvas } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { useHeroScrollProgress } from '@/hooks'
import { DroneScene } from '@/components/hero/DroneScene'

/**
 * Fixed transparent 3D drone overlay positioned between Hero background and text.
 */
export function HeroDrone() {
  const { progressRef, isActive } = useHeroScrollProgress()
  const reducedMotion = Boolean(useReducedMotion())

  // Unmount canvas saat scroll melewati Hero (p >= 1) agar tidak membebani GPU
  if (!isActive) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5]"
    >
      <Canvas
        frameloop={isActive ? 'always' : 'never'}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.5, 5.2], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <DroneScene
          progressRef={progressRef}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  )
}

export default HeroDrone
