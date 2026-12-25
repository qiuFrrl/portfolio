import { Component, Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ArrowLeft, Zap } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { ZERO_G_CAMERA } from '@/constants'
import { LABS_DATA } from '@/data'
import { ZeroGLabScene } from '@/sketch/zero-g-lab/ZeroGLabScene'

class LabErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#f8fafc] px-6 text-center text-[#0f172a]">
          <p className="font-heading text-xl font-semibold">
            3D Physics Unavailable
          </p>
          <p className="mt-2 max-w-[46ch] text-sm text-[#475569]">
            {this.state.error.message || 'Unable to initialize WebGL or Rapier physics.'}
          </p>
        </div>
      )
    }
    return this.props.children
  }
}

/**
 * Fullscreen white minimalist Zero-G Tech Lab overlay with lazy-loaded Rapier physics.
 */
export function ZeroGLab({ onExit }) {
  const reducedMotion = Boolean(useReducedMotion())
  const [pulseNonce, setPulseNonce] = useState(0)

  useEffect(() => () => {
    document.body.style.cursor = 'default'
  }, [])

  return (
    <div className="fixed inset-0 z-[90] bg-[#f8fafc] text-[#0f172a]">
      <LabErrorBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: ZERO_G_CAMERA.position, fov: ZERO_G_CAMERA.fov }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <ZeroGLabScene pulseNonce={pulseNonce} reducedMotion={reducedMotion} />
          </Suspense>
        </Canvas>
      </LabErrorBoundary>

      {/* Top minimal HUD */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-10 flex items-center justify-between gap-4 px-6 py-5 sm:px-10">
        <div>
          <h3 className="font-heading text-lg font-semibold text-[#0f172a] sm:text-xl">
            {LABS_DATA.roomTitle}
          </h3>
          <p className="mt-0.5 text-xs text-[#64748b]">{LABS_DATA.roomHint}</p>
        </div>

        <button
          type="button"
          onClick={onExit}
          className="pointer-events-auto inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-xs font-medium text-[#0f172a] shadow-sm backdrop-blur-md transition-colors hover:bg-slate-100 sm:px-5 sm:py-2.5 sm:text-sm"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          {LABS_DATA.returnLabel}
        </button>
      </div>

      {/* Bottom Pulse trigger */}
      <div className="pointer-events-none fixed inset-x-0 bottom-6 z-10 flex justify-center">
        <button
          type="button"
          onClick={() => setPulseNonce((n) => n + 1)}
          className="pointer-events-auto inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0f172a] px-5 py-2.5 text-xs font-medium text-white shadow-sm transition-opacity hover:opacity-85 sm:text-sm"
        >
          <Zap size={15} aria-hidden="true" />
          {LABS_DATA.pulseLabel}
        </button>
      </div>
    </div>
  )
}

export default ZeroGLab
