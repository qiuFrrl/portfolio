import { useCallback, useEffect, useRef } from 'react'
import { PointerLockControls } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { FP_CONFIG } from '@/constants'
import { useSceneStore } from '@/store'
import { useFirstPersonInput } from '@/3d-component/first-person/useFirstPersonInput'

const FORWARD = new THREE.Vector3()
const RIGHT = new THREE.Vector3()
const MOVE_DIR = new THREE.Vector3()
const UP = new THREE.Vector3(0, 1, 0)
const CENTER = new THREE.Vector2(0, 0)
const LOCK_ENABLED_SELECTOR = '#fp-canvas-wrap'
const LOCK_DISABLED_SELECTOR = '#fp-lock-disabled'

function findStationMeta(object) {
  let curr = object
  while (curr) {
    if (curr.userData?.station) return curr.userData.station
    curr = curr.parent
  }
  return null
}

/**
 * First-person camera & flat XZ grounded movement controller.
 * Keeps PointerLockControls callbacks stable to avoid re-bind flicker.
 */
export function FirstPersonController({
  isTouch,
  reducedMotion,
  joystickRef,
  lookDeltaRef,
  stationsGroupRef,
  colliders = [],
}) {
  const { camera, scene } = useThree()
  const controlsRef = useRef(null)
  const bodyPosRef = useRef(new THREE.Vector3(...FP_CONFIG.spawnPosition))
  const velYRef = useRef(0)
  const jumpHeightRef = useRef(0)
  const bobTimeRef = useRef(0)
  const raycasterRef = useRef(new THREE.Raycaster())
  const rayFrameRef = useRef(0)
  const eulerRef = useRef(new THREE.Euler(0, 0, 0, 'YXZ'))
  const initRef = useRef(false)

  const activeStation = useSceneStore((s) => s.activeStation)
  const setPointerLocked = useSceneStore((s) => s.setPointerLocked)
  const setFocusedStation = useSceneStore((s) => s.setFocusedStation)
  const openStation = useSceneStore((s) => s.openStation)

  const canMove = !activeStation

  const handleLock = useCallback(() => setPointerLocked(true), [setPointerLocked])
  const handleUnlock = useCallback(() => setPointerLocked(false), [setPointerLocked])
  const handleInteract = useCallback(() => {
    const state = useSceneStore.getState()
    if (!state.activeStation && state.focusedStation) {
      openStation(state.focusedStation)
    }
  }, [openStation])

  const keysRef = useFirstPersonInput({ enabled: canMove, onInteract: handleInteract })

  // Guard against Chromium/Windows pointer-lock mousemove spikes that cause camera flicks
  useEffect(() => {
    if (isTouch) return undefined
    const filterSpike = (event) => {
      if (!document.pointerLockElement) return
      if (Math.abs(event.movementX) > 120 || Math.abs(event.movementY) > 120) {
        event.stopImmediatePropagation()
      }
    }
    document.addEventListener('mousemove', filterSpike, true)
    return () => document.removeEventListener('mousemove', filterSpike, true)
  }, [isTouch])

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)

    if (!initRef.current) {
      initRef.current = true
      camera.position.set(bodyPosRef.current.x, FP_CONFIG.eyeHeight, bodyPosRef.current.z)
      eulerRef.current.setFromQuaternion(camera.quaternion, 'YXZ')
    }

    // On desktop, PointerLockControls owns rotation & cleanly clamps polar angles.
    // On mobile touch, apply right-side swipe look deltas directly.
    if (isTouch && canMove) {
      const { dx, dy } = lookDeltaRef.current
      if (dx !== 0 || dy !== 0) {
        eulerRef.current.y -= dx * FP_CONFIG.touchLookSensitivity
        eulerRef.current.x = THREE.MathUtils.clamp(
          eulerRef.current.x - dy * FP_CONFIG.touchLookSensitivity,
          -FP_CONFIG.maxPitch,
          FP_CONFIG.maxPitch
        )
        camera.quaternion.setFromEuler(eulerRef.current)
        lookDeltaRef.current.dx = 0
        lookDeltaRef.current.dy = 0
      }
    }

    // Horizontal movement input (keyboard + touch joystick)
    const keys = keysRef.current
    const joy = joystickRef.current
    const moveZ = (keys.forward ? 1 : 0) - (keys.backward ? 1 : 0) + (canMove ? joy.y : 0)
    const moveX = (keys.right ? 1 : 0) - (keys.left ? 1 : 0) + (canMove ? joy.x : 0)

    let movingFactor = 0
    if (canMove && (moveX !== 0 || moveZ !== 0)) {
      camera.getWorldDirection(FORWARD)
      FORWARD.y = 0
      if (FORWARD.lengthSq() > 0.0001) FORWARD.normalize()
      RIGHT.crossVectors(FORWARD, UP).normalize()

      MOVE_DIR.set(0, 0, 0).addScaledVector(FORWARD, moveZ).addScaledVector(RIGHT, moveX)
      const len = MOVE_DIR.length()
      if (len > 1) MOVE_DIR.divideScalar(len)
      movingFactor = Math.min(1, len)

      bodyPosRef.current.addScaledVector(MOVE_DIR, FP_CONFIG.walkSpeed * delta)
    }

    // Resolve horizontal collisions (circle or AABB box) so player cannot walk through props
    for (let i = 0; i < colliders.length; i += 1) {
      const col = colliders[i]
      if (col.type === 'box') {
        const cx = THREE.MathUtils.clamp(bodyPosRef.current.x, col.x - col.halfX, col.x + col.halfX)
        const cz = THREE.MathUtils.clamp(bodyPosRef.current.z, col.z - col.halfZ, col.z + col.halfZ)
        const dx = bodyPosRef.current.x - cx
        const dz = bodyPosRef.current.z - cz
        const distSq = dx * dx + dz * dz
        const r = FP_CONFIG.playerRadius
        if (distSq < r * r) {
          const dist = Math.sqrt(distSq)
          if (dist > 0.0001) {
            bodyPosRef.current.x = cx + (dx / dist) * r
            bodyPosRef.current.z = cz + (dz / dist) * r
          } else {
            bodyPosRef.current.z = col.z + col.halfZ + r
          }
        }
        continue
      }

      const target = col?.posRef?.current
      if (!target) continue
      const dx = bodyPosRef.current.x - target.x
      const dz = bodyPosRef.current.z - target.z
      const distSq = dx * dx + dz * dz
      const minDist = FP_CONFIG.playerRadius + col.radius
      if (distSq < minDist * minDist) {
        const dist = Math.sqrt(distSq)
        if (dist > 0.0001) {
          const push = minDist / dist
          bodyPosRef.current.x = target.x + dx * push
          bodyPosRef.current.z = target.z + dz * push
        } else {
          bodyPosRef.current.z = target.z + minDist
        }
      }
    }

    const b = FP_CONFIG.roomHalfBound
    bodyPosRef.current.x = THREE.MathUtils.clamp(bodyPosRef.current.x, -b, b)
    bodyPosRef.current.z = THREE.MathUtils.clamp(bodyPosRef.current.z, -b, b)

    // Jump & gravity on vertical axis (Space)
    if (canMove && keys.jump && jumpHeightRef.current === 0) {
      velYRef.current = FP_CONFIG.jumpVelocity
    }
    if (jumpHeightRef.current > 0 || velYRef.current > 0) {
      velYRef.current -= FP_CONFIG.gravity * delta
      jumpHeightRef.current += velYRef.current * delta
      if (jumpHeightRef.current <= 0) {
        jumpHeightRef.current = 0
        velYRef.current = 0
      }
    }

    const headBobEnabled = useSceneStore.getState().headBobEnabled
    let bobOffset = 0
    if (headBobEnabled && !reducedMotion && movingFactor > 0.05 && jumpHeightRef.current === 0) {
      bobTimeRef.current += delta * FP_CONFIG.headBobFreq * movingFactor
      bobOffset = Math.sin(bobTimeRef.current) * FP_CONFIG.headBobAmp * movingFactor
    } else {
      bobTimeRef.current = 0
    }

    const targetY = FP_CONFIG.eyeHeight + jumpHeightRef.current + bobOffset
    camera.position.set(
      bodyPosRef.current.x,
      jumpHeightRef.current > 0 ? targetY : THREE.MathUtils.lerp(camera.position.y, targetY, 0.25),
      bodyPosRef.current.z
    )

    // Center crosshair raycast (throttled, no re-render of this controller)
    rayFrameRef.current += 1
    if (rayFrameRef.current % 4 === 0) {
      const targetRoot = stationsGroupRef?.current || scene
      raycasterRef.current.setFromCamera(CENTER, camera)
      raycasterRef.current.far = FP_CONFIG.interactDistance
      const hits = raycasterRef.current.intersectObjects(targetRoot.children, true)
      const meta = hits.length > 0 ? findStationMeta(hits[0].object) : null
      setFocusedStation(meta)
    }
  })

  if (isTouch) return null

  return (
    <PointerLockControls
      ref={controlsRef}
      makeDefault={false}
      minPolarAngle={FP_CONFIG.minPolarAngle}
      maxPolarAngle={FP_CONFIG.maxPolarAngle}
      selector={canMove ? LOCK_ENABLED_SELECTOR : LOCK_DISABLED_SELECTOR}
      onLock={handleLock}
      onUnlock={handleUnlock}
    />
  )
}
