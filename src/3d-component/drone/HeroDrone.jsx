import { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { DRONE_MODAL } from '@/constants'
import { useHeroScrollProgress } from '@/hooks'
import { subscribeDroneModal } from '@/utils'
import { DroneScene } from '@/3d-component/drone/DroneScene'

/**
 * Fixed transparent 3D drone overlay for Hero scroll and drone project modal.
 */
export function HeroDrone() {
  const { progressRef, isActive } = useHeroScrollProgress()
  const reducedMotion = Boolean(useReducedMotion())
  const [modalPhase, setModalPhase] = useState('closed')

  useEffect(() => {
    let timer = 0
    const unsubscribe = subscribeDroneModal((isOpen) => {
      clearTimeout(timer)
      if (isOpen) {
        setModalPhase('open')
        return
      }
      setModalPhase((prev) => {
        if (prev !== 'open') return 'closed'
        if (reducedMotion) return 'closed'
        timer = window.setTimeout(() => setModalPhase('closed'), DRONE_MODAL.exitDurationMs)
        return 'leaving'
      })
    })
    return () => {
      clearTimeout(timer)
      unsubscribe()
    }
  }, [reducedMotion])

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
