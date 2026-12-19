import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { DRONE_MODEL_PATH, DRONE_MOTION } from '@/constants'
import { updateDroneRootTransform } from '@/utils'

/**
 * Loads /public/models/drone.glb and applies scroll/modal flight + rotor spin.
 */
export function GltfDrone({ progressRef, modalPhase, reducedMotion }) {
  const rootRef = useRef(null)
  const smoothedRef = useRef(0)
  const modeRef = useRef('hero')
  const { scene } = useGLTF(DRONE_MODEL_PATH)
  const clonedScene = useMemo(() => scene.clone(), [scene])

  useFrame((state, delta) => {
    updateDroneRootTransform({
      root: rootRef.current,
      smoothedRef,
      modeRef,
      targetProgress: progressRef.current,
      modalPhase,
      viewport: state.viewport,
      elapsed: state.clock.elapsedTime,
      delta,
      reducedMotion,
    })

    if (!reducedMotion && rootRef.current) {
      rootRef.current.traverse((child) => {
        if (child.name.toLowerCase().includes('propeller')) {
          child.rotation.y += DRONE_MOTION.propSpinSpeed * delta
        }
      })
    }
  })

  return (
    <group ref={rootRef}>
      <primitive object={clonedScene} />
    </group>
  )
}
