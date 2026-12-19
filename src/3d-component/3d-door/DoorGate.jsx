import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { PORTAL_COLORS } from '@/constants'
import { ArchDoorFrame } from '@/3d-component/3d-door/ArchDoorFrame'
import { DoorLeaves } from '@/3d-component/3d-door/DoorLeaves'

/**
 * Clickable sculpted arched door opening into a bright white light portal.
 */
export function DoorGate({ isHovered, isEntering, reducedMotion, onHover, onEnter }) {
  const glowRef = useRef(null)
  const floorGlowRef = useRef(null)

  useFrame(() => {
    const targetGlow = isEntering ? 1 : isHovered ? 0.96 : 0.85
    if (glowRef.current) {
      glowRef.current.material.opacity = THREE.MathUtils.lerp(
        glowRef.current.material.opacity,
        targetGlow,
        0.1
      )
    }
    const targetFloor = isEntering ? 0.65 : isHovered ? 0.36 : 0.18
    if (floorGlowRef.current) {
      floorGlowRef.current.material.opacity = THREE.MathUtils.lerp(
        floorGlowRef.current.material.opacity,
        targetFloor,
        0.1
      )
    }
  })

  return (
    <group
      onClick={onEnter}
      onPointerOver={() => onHover(true)}
      onPointerOut={() => onHover(false)}
    >
      {/* White light core behind the arched doors */}
      <mesh ref={glowRef} position={[0, 1.9, -0.18]}>
        <planeGeometry args={[2.15, 3.7]} />
        <meshBasicMaterial
          color={PORTAL_COLORS.coreWhite}
          transparent
          opacity={0.85}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      <ArchDoorFrame />
      <DoorLeaves
        isHovered={isHovered}
        isEntering={isEntering}
        reducedMotion={reducedMotion}
      />

      {/* Minimal threshold step */}
      <mesh position={[0, -0.02, 0.25]}>
        <boxGeometry args={[3.45, 0.12, 0.95]} />
        <meshStandardMaterial color={PORTAL_COLORS.frame} metalness={0.08} roughness={0.62} />
      </mesh>

      {/* Light spill onto the dark floor when door peeks/opens */}
      <mesh ref={floorGlowRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, 2.3]}>
        <planeGeometry args={[2.6, 4.6]} />
        <meshBasicMaterial
          color={PORTAL_COLORS.coreWhite}
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}
