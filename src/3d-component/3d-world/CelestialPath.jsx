import { PORTAL_COLORS } from '@/constants'

const SLAB_Z = [1.4, 2.8, 4.2, 5.6, 7.0, 8.4]

/**
 * Understated floating celestial stone walkway leading straight to the arched door.
 */
export function CelestialPath() {
  return (
    <group position={[0, -0.08, 0]}>
      {/* Dark sculpted walkway deck */}
      <mesh position={[0, -0.18, 4.9]}>
        <boxGeometry args={[2.7, 0.36, 10.6]} />
        <meshStandardMaterial color={PORTAL_COLORS.pathStone} roughness={0.58} metalness={0.22} />
      </mesh>

      {/* Subtle cream marble edge trim rails */}
      <mesh position={[-1.38, 0.02, 4.9]}>
        <boxGeometry args={[0.1, 0.08, 10.6]} />
        <meshStandardMaterial color={PORTAL_COLORS.pathTrim} roughness={0.68} metalness={0.08} />
      </mesh>
      <mesh position={[1.38, 0.02, 4.9]}>
        <boxGeometry args={[0.1, 0.08, 10.6]} />
        <meshStandardMaterial color={PORTAL_COLORS.pathTrim} roughness={0.68} metalness={0.08} />
      </mesh>

      {/* Minimal hairline slab seams */}
      {SLAB_Z.map((z) => (
        <mesh key={z} position={[0, 0.006, z]}>
          <boxGeometry args={[2.62, 0.012, 0.035]} />
          <meshStandardMaterial color={PORTAL_COLORS.pathSeam} roughness={0.85} />
        </mesh>
      ))}

      {/* Subtle stepped landing platform right under the door */}
      <mesh position={[0, -0.16, 0.25]} rotation={[0, Math.PI / 8, 0]}>
        <cylinderGeometry args={[2.55, 2.38, 0.32, 8]} />
        <meshStandardMaterial color={PORTAL_COLORS.pathStone} roughness={0.56} metalness={0.22} />
      </mesh>
      <mesh position={[0, 0.015, 0.25]} rotation={[0, Math.PI / 8, 0]}>
        <cylinderGeometry args={[2.58, 2.58, 0.04, 8]} />
        <meshStandardMaterial color={PORTAL_COLORS.pathTrim} roughness={0.7} metalness={0.08} />
      </mesh>
    </group>
  )
}
