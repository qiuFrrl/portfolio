import { HalfFanCover } from '@/3d-component/pid-rig/HalfFanCover'
import { TripodStand } from '@/3d-component/pid-rig/TripodStand'

/**
 * Minimalist PID test rig assembly: tripod stand topped with a half fan cover.
 */
export function PidRig({ position = [5.2, 0, -3.2], rotation = [0, -0.55, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <TripodStand />
      <HalfFanCover position={[0, 1.81, 0]} />
    </group>
  )
}
