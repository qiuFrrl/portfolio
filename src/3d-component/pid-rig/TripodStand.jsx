import { useMemo } from 'react'
import * as THREE from 'three'

const HUB_Y = 0.92
const FOOT_RADIUS = 0.56
const FOOT_Y = 0.02
const LEG_ANGLES = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3]
const UP = new THREE.Vector3(0, 1, 0)

function computeLegTransform(angle) {
  const start = new THREE.Vector3(Math.cos(angle) * 0.06, HUB_Y, Math.sin(angle) * 0.06)
  const end = new THREE.Vector3(Math.cos(angle) * FOOT_RADIUS, FOOT_Y, Math.sin(angle) * FOOT_RADIUS)
  const dir = new THREE.Vector3().subVectors(end, start)
  const length = dir.length()
  const midpoint = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5)
  const quaternion = new THREE.Quaternion().setFromUnitVectors(UP, dir.normalize())
  return { midpoint, length, quaternion, foot: end }
}

/**
 * Three-legged matte steel tripod grounded at y = 0 with a center mast and pivot collar.
 */
export function TripodStand() {
  const legs = useMemo(() => LEG_ANGLES.map(computeLegTransform), [])

  return (
    <group>
      {legs.map((leg, idx) => (
        <group key={idx}>
          <mesh
            position={leg.midpoint}
            quaternion={leg.quaternion}
            castShadow
            receiveShadow
          >
            <cylinderGeometry args={[0.026, 0.022, leg.length, 14]} />
            <meshStandardMaterial color="#1f242e" roughness={0.45} metalness={0.62} />
          </mesh>
          <mesh position={[leg.foot.x, 0.02, leg.foot.z]} castShadow receiveShadow>
            <cylinderGeometry args={[0.036, 0.044, 0.04, 14]} />
            <meshStandardMaterial color="#0f1218" roughness={0.85} metalness={0.1} />
          </mesh>
        </group>
      ))}

      {/* Central tripod hub */}
      <mesh position={[0, HUB_Y, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.09, 0.09, 0.11, 20]} />
        <meshStandardMaterial color="#2a3140" roughness={0.4} metalness={0.65} />
      </mesh>

      {/* Telescoping vertical mast */}
      <mesh position={[0, 1.08, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.034, 0.038, 0.62, 18]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.28} metalness={0.82} />
      </mesh>

      {/* Height lock collar */}
      <mesh position={[0, 1.12, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.058, 0.058, 0.07, 18]} />
        <meshStandardMaterial color="#1e3a8a" roughness={0.42} metalness={0.5} />
      </mesh>

      {/* Top pivot mount base */}
      <mesh position={[0, 1.38, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.14, 0.08, 0.16]} />
        <meshStandardMaterial color="#1f242e" roughness={0.42} metalness={0.65} />
      </mesh>
    </group>
  )
}
