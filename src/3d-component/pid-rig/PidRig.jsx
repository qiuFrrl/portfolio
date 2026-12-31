import { BallJoint } from '@/3d-component/pid-rig/BallJoint'
import { TripodStand } from '@/3d-component/pid-rig/TripodStand'

/**
 * Minimalist PID test rig tripod topped with a machined ball joint mount.
 */
export function PidRig({ position = [5.2, 0, -3.2], rotation = [0, -0.55, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <TripodStand />
      <BallJoint position={[0, 1.4, 0]} />
    </group>
  )
}
