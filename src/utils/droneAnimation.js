import * as THREE from 'three'
import { DRONE_FLIGHT, DRONE_MOTION } from '@/constants'

const clamp01 = (v) => Math.min(1, Math.max(0, v))

/**
 * Updates smoothed scroll progress and flies the drone away while banking left-to-right.
 */
export function updateDroneRootTransform(
  root,
  smoothedRef,
  targetProgress,
  elapsed,
  delta,
  reducedMotion
) {
  if (!root) return

  if (reducedMotion) {
    smoothedRef.current = 0
    root.position.set(...DRONE_FLIGHT.basePosition)
    root.rotation.set(...DRONE_FLIGHT.baseRotation)
    root.scale.setScalar(1)
    return
  }

  const alpha = 1 - Math.exp(-DRONE_MOTION.scrollLerpSpeed * Math.min(delta, 0.05))
  const p = THREE.MathUtils.lerp(smoothedRef.current, clamp01(targetProgress), alpha)
  smoothedRef.current = p

  const ease = p * p * (3 - 2 * p)
  const curveX = Math.sin(p * Math.PI * 0.5)
  const idleWeight = 1 - ease
  const bob = Math.sin(elapsed * DRONE_MOTION.idleBobSpeed) * DRONE_MOTION.idleBobAmp * idleWeight
  const tilt = Math.cos(elapsed * DRONE_MOTION.idleBobSpeed * 0.7) * DRONE_MOTION.idleTiltAmp * idleWeight

  const [bx, by, bz] = DRONE_FLIGHT.basePosition
  const [fx, fy, fz] = DRONE_FLIGHT.flyTargetOffset
  root.position.set(bx + fx * curveX, by + bob + fy * ease, bz + fz * ease)

  const [rx, ry, rz] = DRONE_FLIGHT.baseRotation
  const [tx, ty, tz] = DRONE_FLIGHT.flyTurnRotation
  const bankRoll = Math.sin(p * Math.PI) * tz
  root.rotation.set(rx + tilt + tx * ease, ry + ty * ease, rz + tilt + bankRoll)

  const scale = Math.max(0.001, 1 - ease * 0.75)
  root.scale.setScalar(scale)
}
