/**
 * Machined tripod ball joint mount with socket housing, locking knob, and top plate.
 */
export function BallJoint({ position = [0, 1.42, 0] }) {
  return (
    <group position={position}>
      {/* Socket base housing */}
      <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.095, 0.085, 0.1, 24]} />
        <meshStandardMaterial color="#1f242e" roughness={0.42} metalness={0.68} />
      </mesh>

      {/* Recessed cup rim */}
      <mesh position={[0, 0.095, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
        <torusGeometry args={[0.072, 0.016, 12, 24]} />
        <meshStandardMaterial color="#2a3140" roughness={0.38} metalness={0.72} />
      </mesh>

      {/* Side locking thumbscrew knob */}
      <mesh position={[0.105, 0.045, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.016, 0.016, 0.055, 12]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.3} metalness={0.82} />
      </mesh>
      <mesh position={[0.14, 0.045, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.032, 0.032, 0.026, 16]} />
        <meshStandardMaterial color="#1e3a8a" roughness={0.42} metalness={0.5} />
      </mesh>

      {/* Precision steel ball */}
      <mesh position={[0, 0.115, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.072, 28, 24]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.2} metalness={0.9} />
      </mesh>

      {/* Top mounting neck & quick-release plate */}
      <mesh position={[0, 0.195, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.022, 0.026, 0.05, 16]} />
        <meshStandardMaterial color="#1f242e" roughness={0.4} metalness={0.7} />
      </mesh>
      <mesh position={[0, 0.228, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.14, 0.022, 0.14]} />
        <meshStandardMaterial color="#27303f" roughness={0.44} metalness={0.65} />
      </mesh>
    </group>
  )
}
