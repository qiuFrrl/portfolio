import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { DRONE_MODEL_PATH, DRONE_MOTION } from '@/constants'
import { updateDroneRootTransform } from '@/utils'

/**
 * Loads /public/models/drone.glb and applies scroll flight + rotor spin.
 */
export function GltfDrone({ progressRef, reducedMotion }) {
  const rootRef = useRef(null)
  const smoothedRef = useRef(0)
  const { scene } = useGLTF(DRONE_MODEL_PATH)
  const clonedScene = useMemo(() => scene.clone(), [scene])

  useFrame((state, delta) => {
    updateDroneRootTransform(
      rootRef.current,
      smoothedRef,
      progressRef.current,
      state.clock.elapsedTime,
      delta,
      reducedMotion
    )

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
