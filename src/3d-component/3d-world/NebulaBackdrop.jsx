import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function createNebulaTexture(innerColor, midColor) {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const half = size / 2
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half)
  grad.addColorStop(0, innerColor)
  grad.addColorStop(0.45, midColor)
  grad.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)
  return new THREE.CanvasTexture(canvas)
}

/**
 * Understated layered cosmic nebula clouds and faint Milky Way dust band.
 */
export function NebulaBackdrop({ reducedMotion }) {
  const bandRef = useRef(null)
  const driftRef = useRef(null)

  const textures = useMemo(
    () => ({
      sapphire: createNebulaTexture('rgba(37, 99, 235, 0.34)', 'rgba(23, 37, 84, 0.16)'),
      indigo: createNebulaTexture('rgba(79, 70, 145, 0.28)', 'rgba(30, 27, 75, 0.12)'),
      champagne: createNebulaTexture('rgba(196, 173, 138, 0.22)', 'rgba(82, 71, 59, 0.08)'),
      mist: createNebulaTexture('rgba(148, 163, 210, 0.2)', 'rgba(30, 41, 79, 0.08)'),
    }),
    []
  )

  useFrame((state) => {
    if (reducedMotion) return
    const t = state.clock.elapsedTime
    if (driftRef.current) {
      driftRef.current.position.x = Math.sin(t * 0.08) * 0.65
      driftRef.current.position.y = Math.cos(t * 0.06) * 0.35
    }
    if (bandRef.current) {
      bandRef.current.rotation.z = -0.38 + Math.sin(t * 0.05) * 0.015
    }
  })

  return (
    <group position={[0, 2.2, -16]}>
      {/* Faint diagonal Milky Way band */}
      <group ref={bandRef} rotation={[0, 0, -0.38]}>
        <mesh scale={[28, 7.5, 1]}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={textures.mist}
            transparent
            opacity={0.55}
            depthWrite={false}
            fog={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh position={[-5, 0.4, 0.2]} scale={[16, 6.2, 1]}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={textures.sapphire}
            transparent
            opacity={0.65}
            depthWrite={false}
            fog={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh position={[5.5, -0.3, 0.3]} scale={[15, 6.5, 1]}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={textures.indigo}
            transparent
            opacity={0.6}
            depthWrite={false}
            fog={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Soft drifting accent clouds framing the arched door */}
      <group ref={driftRef}>
        <mesh position={[-7.2, 2.8, 1]} scale={[13, 9.5, 1]}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={textures.sapphire}
            transparent
            opacity={0.58}
            depthWrite={false}
            fog={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh position={[6.8, 1.8, 1.2]} scale={[12.5, 9, 1]}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={textures.indigo}
            transparent
            opacity={0.54}
            depthWrite={false}
            fog={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh position={[0, -0.4, 1.5]} scale={[11, 7.2, 1]}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={textures.champagne}
            transparent
            opacity={0.65}
            depthWrite={false}
            fog={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>
    </group>
  )
}
