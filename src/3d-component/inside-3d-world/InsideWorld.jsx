import { Component, Suspense, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { ArrowLeft } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { LABS_DATA } from '@/data'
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
 * Fullscreen infinite white 3D world overlay displaying grounded prototypes.
 */
export function InsideWorld({ onExit }) {
  const reducedMotion = Boolean(useReducedMotion())

  useEffect(() => () => {
    document.body.style.cursor = 'default'
  }, [])

  return (
    <div className="fixed inset-0 z-[90] bg-white text-[#0f172a]">
      <WorldErrorBoundary>
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [0.4, 1.45, 4.9], fov: 42 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <InsideWorldScene reducedMotion={reducedMotion} />
          </Suspense>
        </Canvas>
      </WorldErrorBoundary>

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
    </div>
  )
}

export default InsideWorld
