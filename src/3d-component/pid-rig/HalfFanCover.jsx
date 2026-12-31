import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

const INNER_R = 0.34
const OUTER_R = 0.39
const DEPTH = 0.24
const RIB_ANGLES = [Math.PI * 0.25, Math.PI * 0.5, Math.PI * 0.75]

function createHalfShroudGeometry() {
  const s = new THREE.Shape()
  // Bottom-facing semicircular cover (open upward like a half fan guard / shroud)
  s.absarc(0, 0, OUTER_R, Math.PI, Math.PI * 2, false)
  s.lineTo(INNER_R, 0)
  s.absarc(0, 0, INNER_R, Math.PI * 2, Math.PI, true)
  s.closePath()

  return new THREE.ExtrudeGeometry(s, {
    depth: DEPTH,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 2,
    curveSegments: 36,
  })
}

/**
 * Thick semicircular half fan cover (cover kipas setengah) mounted atop the tripod.
 */
export function HalfFanCover({ position = [0, 1.78, 0] }) {
  const shroudGeo = useMemo(() => createHalfShroudGeometry(), [])

  useEffect(() => () => shroudGeo.dispose(), [shroudGeo])

  return (
    <group position={position}>
      {/* Curved half-cylinder shell */}
      <mesh geometry={shroudGeo} position={[0, 0, -DEPTH / 2]} castShadow receiveShadow>
        <meshStandardMaterial color="#27303f" roughness={0.44} metalness={0.42} />
      </mesh>

      {/* Silver top rim cap strips on both open ends */}
      <mesh position={[-0.365, 0.005, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.052, 0.02, DEPTH + 0.02]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.3} metalness={0.75} />
      </mesh>
      <mesh position={[0.365, 0.005, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.052, 0.02, DEPTH + 0.02]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.3} metalness={0.75} />
      </mesh>

      {/* Minimal radial stiffening ribs on the curved outer underside */}
      {RIB_ANGLES.map((angle, idx) => {
        const r = OUTER_R + 0.01
        const x = Math.cos(Math.PI + angle) * r
        const y = Math.sin(Math.PI + angle) * r
        return (
          <mesh
            key={idx}
            position={[x, y, 0]}
            rotation={[0, 0, angle]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.03, 0.024, DEPTH + 0.016]} />
            <meshStandardMaterial color="#1e3a8a" roughness={0.45} metalness={0.45} />
          </mesh>
        )
      })}

      {/* Small pivot bracket linking shroud underside to tripod top */}
      <mesh position={[0, -OUTER_R - 0.015, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.12, 0.05, 0.14]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.32} metalness={0.78} />
      </mesh>
    </group>
  )
}
