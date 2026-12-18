import * as THREE from 'three'
import { DRONE_FLIGHT, DRONE_MODAL, DRONE_MOTION } from '@/constants'

const clamp01 = (v) => Math.min(1, Math.max(0, v))

function getModalCorner(viewport) {
  const x = -Math.min(viewport.width * 0.34, 2.05)
  const y = Math.min(viewport.height * 0.36, 1.48)
  return [x, y, 0.6]
}

/**
 * Updates drone transform for hero scroll flight or modal corner perch/exit.
 */
export function updateDroneRootTransform({
  root,
  smoothedRef,
  modeRef,
  targetProgress,
  modalPhase,
  viewport,
  elapsed,
  delta,
  reducedMotion,
}) {
  if (!root) return

  const alpha = 1 - Math.exp(-DRONE_MOTION.scrollLerpSpeed * Math.min(delta, 0.05))
  const [cx, cy, cz] = getModalCorner(viewport)

  if (modalPhase === 'open') {
    if (modeRef.current !== 'open') {
      modeRef.current = 'open'
      if (!reducedMotion) {
        root.position.set(...DRONE_MODAL.entryPosition)
        root.scale.setScalar(0.85)
      }
    }
    if (reducedMotion) {
      root.position.set(cx, cy, cz)
      root.rotation.set(...DRONE_MODAL.cornerRotation)
      root.scale.setScalar(DRONE_MODAL.cornerScale)
      return
    }
    root.position.lerp(new THREE.Vector3(cx, cy, cz), alpha)
    root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, DRONE_MODAL.cornerRotation[0], alpha)
    root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, DRONE_MODAL.cornerRotation[1], alpha)
    root.rotation.z = THREE.MathUtils.lerp(root.rotation.z, DRONE_MODAL.cornerRotation[2], alpha)
    const nextScale = THREE.MathUtils.lerp(root.scale.x, DRONE_MODAL.cornerScale, alpha)
    root.scale.setScalar(nextScale)
    return
  }

  if (modalPhase === 'leaving') {
    modeRef.current = 'leaving'
    const [ex, ey, ez] = DRONE_MODAL.exitOffset
    root.position.lerp(new THREE.Vector3(cx + ex, cy + ey, ez), alpha * 0.75)
    root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, -1.1, alpha)
    root.rotation.z = THREE.MathUtils.lerp(root.rotation.z, -0.5, alpha)
    const nextScale = THREE.MathUtils.lerp(root.scale.x, 0.001, alpha)
    root.scale.setScalar(Math.max(0.001, nextScale))
    return
  }

  modeRef.current = 'hero'
  if (reducedMotion) {
    smoothedRef.current = 0
    root.position.set(...DRONE_FLIGHT.basePosition)
    root.rotation.set(...DRONE_FLIGHT.baseRotation)
    root.scale.setScalar(1)
    return
  }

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
  root.rotation.set(rx + tilt + tx * ease, ry + ty * ease, rz + tilt + Math.sin(p * Math.PI) * tz)
  root.scale.setScalar(Math.max(0.001, 1 - ease * 0.75))
}
