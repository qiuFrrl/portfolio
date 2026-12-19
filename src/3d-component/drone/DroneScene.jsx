import { Component, Suspense, useEffect, useState } from 'react'
import { DRONE_COLORS, DRONE_MODEL_PATH } from '@/constants'
import { GltfDrone } from '@/3d-component/drone/GltfDrone'
import { PrimitiveDrone } from '@/3d-component/drone/PrimitiveDrone'

class ModelErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

/**
 * 3D lighting rig and GLB-with-primitive-fallback drone switcher.
 */
export function DroneScene({ progressRef, modalPhase, reducedMotion }) {
  const [hasGltf, setHasGltf] = useState(false)

  useEffect(() => {
    let mounted = true
    fetch(DRONE_MODEL_PATH, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || ''
        if (mounted && res.ok && !type.includes('text/html')) {
          setHasGltf(true)
        }
      })
      .catch(() => {})
    return () => {
      mounted = false
    }
  }, [])

  const fallback = (
    <PrimitiveDrone
      progressRef={progressRef}
      modalPhase={modalPhase}
      reducedMotion={reducedMotion}
    />
  )

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color={DRONE_COLORS.silver} />
      <directionalLight position={[-5, -2, -3]} intensity={1.4} color={DRONE_COLORS.navyGlow} />
      <pointLight position={[0, 2, 3]} intensity={1.1} color={DRONE_COLORS.navyGlow} />

      {hasGltf ? (
        <ModelErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <GltfDrone
              progressRef={progressRef}
              modalPhase={modalPhase}
              reducedMotion={reducedMotion}
            />
          </Suspense>
        </ModelErrorBoundary>
      ) : (
        fallback
      )}
    </>
  )
}
