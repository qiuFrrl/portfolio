import { useMemo, useRef } from 'react'
import { FP_CONFIG } from '@/constants'
import { LAB_STATIONS } from '@/data'
import { DomoreModel } from '@/3d-component/domore'
import { FirstPersonController } from '@/3d-component/first-person'
import { PidRig } from '@/3d-component/pid-rig'
import { CeramicFloor } from '@/3d-component/inside-3d-world/CeramicFloor'
import { WoodenTable } from '@/3d-component/inside-3d-world/WoodenTable'

/**
 * Pure-white minimalist first-person studio scene with ceramic tile floor
 * and crisp flicker-free shadows.
 */
export function InsideWorldScene({ isTouch, reducedMotion, joystickRef, lookDeltaRef }) {
  const stationsGroupRef = useRef(null)
  const domorePosRef = useRef({ x: 0, z: 1.4 })
  const pidRigPosRef = useRef({ x: 5.2, z: -3.2 })
  const colliders = useMemo(
    () => [
      { posRef: domorePosRef, radius: FP_CONFIG.domoreRadius },
      { posRef: pidRigPosRef, radius: 0.65 },
      { type: 'box', x: 0, z: -1.8, halfX: 1.4, halfZ: 0.6 },
    ],
    []
  )
  const domoreStation = LAB_STATIONS[0]

  return (
    <>
      <color attach="background" args={['#ffffff']} />
      <fog attach="fog" args={['#ffffff', 24, 72]} />

      <ambientLight intensity={0.92} />
      <directionalLight
        castShadow
        position={[5, 8, 6]}
        intensity={1.55}
        color="#ffffff"
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
        shadow-normalBias={0.03}
        shadow-radius={3}
        shadow-camera-near={1}
        shadow-camera-far={28}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <directionalLight position={[-5, 3, -4]} intensity={0.6} color="#e2e8f0" />

      {/* Interactable stations group (raycasted from center crosshair) */}
      <group ref={stationsGroupRef}>
        <group userData={{ station: domoreStation }}>
          <DomoreModel
            position={[0, 0, 1.4]}
            scale={0.32}
            reducedMotion={reducedMotion}
            positionRef={domorePosRef}
          />
        </group>
      </group>

      <WoodenTable position={[0, 0, -1.8]} />
      <PidRig position={[5.2, 0, -3.2]} rotation={[0, -0.55, 0]} />
      <CeramicFloor />

      <FirstPersonController
        isTouch={isTouch}
        reducedMotion={reducedMotion}
        joystickRef={joystickRef}
        lookDeltaRef={lookDeltaRef}
        stationsGroupRef={stationsGroupRef}
        colliders={colliders}
      />
    </>
  )
}
