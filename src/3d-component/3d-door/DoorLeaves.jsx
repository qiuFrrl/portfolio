import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { PORTAL_COLORS, PORTAL_MOTION } from '@/constants'

function createLeafGeometry(side) {
  const s = new THREE.Shape()
  const w = 1.01
  if (side === 'left') {
    s.moveTo(0, 0.08)
    s.lineTo(0, 2.68)
    s.absarc(w, 2.68, w, Math.PI, Math.PI / 2, true)
    s.lineTo(w, 0.08)
  } else {
    s.moveTo(0, 0.08)
    s.lineTo(0, 2.68)
    s.absarc(-w, 2.68, w, 0, Math.PI / 2, false)
    s.lineTo(-w, 0.08)
  }
  s.closePath()
  return new THREE.ExtrudeGeometry(s, {
    depth: 0.1,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.01,
    bevelSegments: 2,
    curveSegments: 24,
  })
}

/**
 * Hinged arched double doors with minimal silver crest relief that open into white light.
 */
export function DoorLeaves({ isHovered, isEntering, reducedMotion }) {
  const leftRef = useRef(null)
  const rightRef = useRef(null)
  const leftGeo = useMemo(() => createLeafGeometry('left'), [])
  const rightGeo = useMemo(() => createLeafGeometry('right'), [])

  useFrame((_, delta) => {
    const target = isEntering ? PORTAL_MOTION.doorOpenAngle : isHovered ? 0.16 : 0
    const alpha = reducedMotion
      ? 1
      : 1 - Math.exp(-PORTAL_MOTION.doorLerpSpeed * Math.min(delta, 0.05))

    if (leftRef.current) {
      leftRef.current.rotation.y = THREE.MathUtils.lerp(leftRef.current.rotation.y, -target, alpha)
    }
    if (rightRef.current) {
      rightRef.current.rotation.y = THREE.MathUtils.lerp(rightRef.current.rotation.y, target, alpha)
    }
  })

  return (
    <group position={[0, 0, 0.02]}>
      <group ref={leftRef} position={[-1.01, 0, 0]}>
        <mesh geometry={leftGeo}>
          <meshStandardMaterial color={PORTAL_COLORS.doorSurface} metalness={0.05} roughness={0.66} />
        </mesh>
        <mesh position={[0.98, 1.85, 0.115]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.26, 0.26, 0.02]} />
          <meshStandardMaterial color={PORTAL_COLORS.doorRelief} metalness={0.5} roughness={0.38} />
        </mesh>
        <mesh position={[0.99, 1.85, 0.115]}>
          <boxGeometry args={[0.025, 2.95, 0.02]} />
          <meshStandardMaterial color={PORTAL_COLORS.doorRelief} metalness={0.5} roughness={0.38} />
        </mesh>
      </group>

      <group ref={rightRef} position={[1.01, 0, 0]}>
        <mesh geometry={rightGeo}>
          <meshStandardMaterial color={PORTAL_COLORS.doorSurface} metalness={0.05} roughness={0.66} />
        </mesh>
        <mesh position={[-0.98, 1.85, 0.115]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.26, 0.26, 0.02]} />
          <meshStandardMaterial color={PORTAL_COLORS.doorRelief} metalness={0.5} roughness={0.38} />
        </mesh>
        <mesh position={[-0.99, 1.85, 0.115]}>
          <boxGeometry args={[0.025, 2.95, 0.02]} />
          <meshStandardMaterial color={PORTAL_COLORS.doorRelief} metalness={0.5} roughness={0.38} />
        </mesh>
      </group>
    </group>
  )
}
