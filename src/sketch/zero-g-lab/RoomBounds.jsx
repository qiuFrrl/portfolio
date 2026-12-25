import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { ZERO_G_COLORS, ZERO_G_PHYSICS } from '@/constants'

/**
 * Invisible Rapier room boundaries paired with a minimal hairline reference grid.
 */
export function RoomBounds() {
  const { roomHalfWidth: hw, roomHalfHeight: hh, roomHalfDepth: hd } = ZERO_G_PHYSICS
  const t = 0.25

  return (
    <group>
      <RigidBody type="fixed" restitution={ZERO_G_PHYSICS.restitution}>
        {/* Floor & ceiling */}
        <CuboidCollider args={[hw + t, t, hd + t]} position={[0, -hh - t, 0]} />
        <CuboidCollider args={[hw + t, t, hd + t]} position={[0, hh + t, 0]} />
        {/* Left & right walls */}
        <CuboidCollider args={[t, hh + t, hd + t]} position={[-hw - t, 0, 0]} />
        <CuboidCollider args={[t, hh + t, hd + t]} position={[hw + t, 0, 0]} />
        {/* Back & front walls */}
        <CuboidCollider args={[hw + t, hh + t, t]} position={[0, 0, -hd - t]} />
        <CuboidCollider args={[hw + t, hh + t, t]} position={[0, 0, hd + t]} />
      </RigidBody>

      {/* Subtle architectural floor grid for spatial depth */}
      <gridHelper
        args={[hw * 2.2, 12, ZERO_G_COLORS.gridAccent, ZERO_G_COLORS.gridLine]}
        position={[0, -hh, 0]}
      />
    </group>
  )
}
