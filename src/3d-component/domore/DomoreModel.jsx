import { useRef, useState } from 'react'
import { RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { DOMORE_EXPRESSIONS } from '@/3d-component/domore/domoreFaces'
import { DomoreScreen } from '@/3d-component/domore/DomoreScreen'

const HOP_RADIUS = 1.4
const HOP_DURATION = 0.42
const HOP_HEIGHT = 0.24
const IDLE_MIN = 1.4
const IDLE_MAX = 2.8

/**
 * 3D Domore pet-sized desktop companion inspired by Dasai Mochi:
 * soft-cornered charcoal cube that sits grounded at y = 0 and hops playfully.
 */
export function DomoreModel({
  position = [0, 0, 0],
  scale = 0.32,
  reducedMotion = false,
  enableHop = true,
  positionRef,
}) {
  const rootRef = useRef(null)
  const squashRef = useRef(null)
  const [exprIndex, setExprIndex] = useState(0)

  const hopRef = useRef({
    state: 'idle', // 'idle' | 'hopping'
    timer: 1.2,
    elapsed: 0,
    startX: position[0],
    startZ: position[2],
    targetX: position[0],
    targetZ: position[2],
    targetYaw: 0,
  })

  const handleClick = (event) => {
    event.stopPropagation()
    setExprIndex((prev) => (prev + 1) % DOMORE_EXPRESSIONS.length)
  }

  useFrame((_, rawDelta) => {
    const root = rootRef.current
    const squash = squashRef.current
    if (!root) return

    // Sync live world XZ position for player collision checks
    if (positionRef?.current) {
      positionRef.current.x = root.position.x
      positionRef.current.z = root.position.z
    }

    if (!squash || reducedMotion || !enableHop) return

    const dt = Math.min(rawDelta, 0.05)
    const h = hopRef.current

    if (h.state === 'idle') {
      h.timer -= dt
      // Return smoothly to grounded neutral scale
      squash.scale.x = THREE.MathUtils.lerp(squash.scale.x, 1, 0.18)
      squash.scale.y = THREE.MathUtils.lerp(squash.scale.y, 1, 0.18)
      squash.scale.z = THREE.MathUtils.lerp(squash.scale.z, 1, 0.18)
      root.position.y = THREE.MathUtils.lerp(root.position.y, position[1], 0.2)

      if (h.timer <= 0) {
        const angle = Math.random() * Math.PI * 2
        const dist = 0.4 + Math.random() * (HOP_RADIUS - 0.4)
        h.startX = root.position.x
        h.startZ = root.position.z
        h.targetX = position[0] + Math.cos(angle) * dist
        h.targetZ = position[2] + Math.sin(angle) * dist
        h.targetYaw = Math.atan2(h.targetX - h.startX, h.targetZ - h.startZ)
        h.elapsed = 0
        h.state = 'hopping'
      }
      return
    }

    // Playful parabolic hop + subtle squash-and-stretch
    h.elapsed += dt
    const t = Math.min(1, h.elapsed / HOP_DURATION)
    const arc = Math.sin(t * Math.PI)

    root.position.x = THREE.MathUtils.lerp(h.startX, h.targetX, t)
    root.position.z = THREE.MathUtils.lerp(h.startZ, h.targetZ, t)
    root.position.y = position[1] + arc * HOP_HEIGHT
    root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, h.targetYaw, 0.22)

    const stretch = 1 + (arc - 0.35) * 0.18
    const side = 1 / Math.sqrt(Math.max(0.75, stretch))
    squash.scale.set(side, stretch, side)

    if (t >= 1) {
      h.state = 'idle'
      h.timer = IDLE_MIN + Math.random() * (IDLE_MAX - IDLE_MIN)
      root.position.y = position[1]
      squash.scale.set(1.12, 0.86, 1.12) // Cute landing squash
    }
  })

  // Body height is 1.42, centered at y = 0.71 so bottom sits exactly at y = 0
  return (
    <group
      ref={rootRef}
      position={position}
      scale={scale}
      onClick={handleClick}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'default'
      }}
    >
      <group ref={squashRef}>
        <RoundedBox
          args={[1.52, 1.42, 1.42]}
          radius={0.22}
          smoothness={5}
          position={[0, 0.71, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#262932" roughness={0.52} metalness={0.14} />
        </RoundedBox>

        <RoundedBox
          args={[1.28, 0.76, 0.06]}
          radius={0.07}
          smoothness={3}
          position={[0, 0.73, 0.695]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#0b0c10" roughness={0.28} metalness={0.35} />
        </RoundedBox>

        <DomoreScreen
          expression={DOMORE_EXPRESSIONS[exprIndex]}
          reducedMotion={reducedMotion}
        />

        <RoundedBox
          args={[0.38, 0.025, 0.38]}
          radius={0.01}
          smoothness={2}
          position={[0, 1.42, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#323642" roughness={0.42} metalness={0.25} />
        </RoundedBox>

        <RoundedBox
          args={[0.24, 0.08, 0.04]}
          radius={0.02}
          smoothness={2}
          position={[0, 0.26, -0.7]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#111318" roughness={0.4} metalness={0.6} />
        </RoundedBox>
      </group>
    </group>
  )
}
