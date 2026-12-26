import { Component, Suspense, useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { FP_CONFIG } from '@/constants'
import { useMediaQuery } from '@/hooks'
import { CrosshairHUD, TouchControls } from '@/3d-component/first-person'
import { InsideWorldScene } from '@/3d-component/inside-3d-world/InsideWorldScene'

class WorldErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center bg-white px-6 text-center text-[#0f172a]">
          <p className="font-heading text-xl font-semibold">3D World Unavailable</p>
          <p className="mt-2 max-w-[46ch] text-sm text-[#475569]">
            {this.state.error.message || 'Unable to initialize WebGL scene.'}
          </p>
        </div>
      )
    }
    return this.props.children
  }
}

/**
 * Fullscreen infinite white first-person 3D world overlay.
 */
export function InsideWorld({ onExit }) {
  const reducedMotion = Boolean(useReducedMotion())
  const isTouch = useMediaQuery('(pointer: coarse)')
  const joystickRef = useRef({ x: 0, y: 0 })
  const lookDeltaRef = useRef({ dx: 0, dy: 0 })

  useEffect(() => () => {
    document.body.style.cursor = 'default'
    if (document.pointerLockElement) document.exitPointerLock()
  }, [])

  return (
    <div className="fixed inset-0 z-[90] bg-white text-[#0f172a]">
      <div id="fp-canvas-wrap" className="h-full w-full">
        <WorldErrorBoundary>
          <Canvas
            shadows="percentage"
            dpr={[1, 2]}
            camera={{
              position: [FP_CONFIG.spawnPosition[0], FP_CONFIG.eyeHeight, FP_CONFIG.spawnPosition[2]],
              fov: 60,
              near: 0.25,
              far: 140,
            }}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
            onCreated={({ camera }) => {
              camera.rotation.order = 'YXZ'
            }}
          >
            <Suspense fallback={null}>
              <InsideWorldScene
                isTouch={isTouch}
                reducedMotion={reducedMotion}
                joystickRef={joystickRef}
                lookDeltaRef={lookDeltaRef}
              />
            </Suspense>
          </Canvas>
        </WorldErrorBoundary>
      </div>

      <CrosshairHUD isTouch={isTouch} onExit={onExit} />
      {isTouch && (
        <TouchControls joystickRef={joystickRef} lookDeltaRef={lookDeltaRef} />
      )}
    </div>
  )
}

export default InsideWorld
