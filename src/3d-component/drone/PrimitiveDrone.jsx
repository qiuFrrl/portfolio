import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { DRONE_COLORS, DRONE_MOTION } from '@/constants'
import { updateDroneRootTransform } from '@/utils'

const ARM_ROTATIONS = [Math.PI / 4, -Math.PI / 4, (3 * Math.PI) / 4, (-3 * Math.PI) / 4]
const MOTOR_POSITIONS = [
  [-0.95, 0.08, 0.95],
  [0.95, 0.08, 0.95],
  [-0.95, 0.08, -0.95],
  [0.95, 0.08, -0.95],
]

/**
 * Procedural quadcopter fallback with spinning propellers and scroll/modal flight.
 */
export function PrimitiveDrone({ progressRef, modalPhase, reducedMotion }) {
  const rootRef = useRef(null)
  const smoothedRef = useRef(0)
  const modeRef = useRef('hero')
  const propRefs = useRef([])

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

    if (!reducedMotion) {
      propRefs.current.forEach((prop, idx) => {
        if (prop) {
          prop.rotation.y += DRONE_MOTION.propSpinSpeed * delta * (idx % 2 === 0 ? 1 : -1)
        }
      })
    }
  })

  return (
    <group ref={rootRef}>
      <group name="frame">
        <mesh>
          <boxGeometry args={[0.72, 0.12, 0.92]} />
          <meshStandardMaterial color={DRONE_COLORS.frame} metalness={0.65} roughness={0.35} />
        </mesh>
        {ARM_ROTATIONS.map((rot, idx) => (
          <mesh key={idx} rotation={[0, rot, 0]}>
            <boxGeometry args={[0.1, 0.06, 2.75]} />
            <meshStandardMaterial color={DRONE_COLORS.frameAccent} metalness={0.6} roughness={0.4} />
          </mesh>
        ))}
      </group>

      <group position={[0, 0.14, 0]}>
        <mesh>
          <boxGeometry args={[0.42, 0.06, 0.42]} />
          <meshStandardMaterial color={DRONE_COLORS.navy} metalness={0.4} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.04, 0.12]}>
          <boxGeometry args={[0.14, 0.02, 0.04]} />
          <meshStandardMaterial color={DRONE_COLORS.navyGlow} emissive={DRONE_COLORS.navyGlow} emissiveIntensity={1.6} />
        </mesh>
      </group>

      <mesh position={[0, -0.14, -0.05]}>
        <boxGeometry args={[0.46, 0.14, 0.68]} />
        <meshStandardMaterial color={DRONE_COLORS.mutedSilver} metalness={0.5} roughness={0.35} />
      </mesh>

      <group position={[0, -0.06, 0.48]}>
        <mesh>
          <boxGeometry args={[0.24, 0.2, 0.22]} />
          <meshStandardMaterial color={DRONE_COLORS.cameraLens} metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.04, 20]} />
          <meshStandardMaterial color={DRONE_COLORS.silver} metalness={0.85} roughness={0.2} />
        </mesh>
      </group>

      {MOTOR_POSITIONS.map((pos, idx) => (
        <group key={idx}>
          <mesh position={pos}>
            <cylinderGeometry args={[0.12, 0.13, 0.14, 20]} />
            <meshStandardMaterial color={DRONE_COLORS.navy} metalness={0.75} roughness={0.25} />
          </mesh>
          <group ref={(el) => (propRefs.current[idx] = el)} position={[pos[0], pos[1] + 0.12, pos[2]]}>
            <mesh>
              <boxGeometry args={[0.92, 0.015, 0.09]} />
              <meshStandardMaterial color={DRONE_COLORS.silver} metalness={0.4} roughness={0.3} transparent opacity={0.85} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  )
}
