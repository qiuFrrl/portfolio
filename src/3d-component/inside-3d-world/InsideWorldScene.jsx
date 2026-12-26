import { useRef } from 'react'
import { ContactShadows } from '@react-three/drei'
import { LAB_STATIONS } from '@/data'
import { DomoreModel } from '@/3d-component/domore'
import { FirstPersonController } from '@/3d-component/first-person'

/**
 * Infinite pure-white first-person studio scene with real cast shadows and grounded Domore.
 */
export function InsideWorldScene({ isTouch, reducedMotion, joystickRef, lookDeltaRef }) {
  const stationsGroupRef = useRef(null)
  const domoreStation = LAB_STATIONS[0]

  return (
    <>
      <color attach="background" args={['#ffffff']} />
      <fog attach="fog" args={['#ffffff', 14, 38]} />

      <ambientLight intensity={0.85} />
      <directionalLight
        castShadow
        position={[5, 8, 6]}
        intensity={1.75}
        color="#ffffff"
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-radius={4}
        shadow-camera-near={1}
        shadow-camera-far={28}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <directionalLight position={[-5, 3, -4]} intensity={0.65} color="#e2e8f0" />

      {/* Interactable stations group (raycasted from center crosshair) */}
      <group ref={stationsGroupRef}>
        <group userData={{ station: domoreStation }}>
          <DomoreModel position={[0, 0, 1.4]} scale={0.32} reducedMotion={reducedMotion} />
        </group>
      </group>

      {/* Matte light-slate floor so horizon & depth read clearly against white sky */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#e5e9f0" roughness={0.95} metalness={0} />
      </mesh>

      <ContactShadows
        position={[0, 0.002, 1.4]}
        opacity={0.22}
        scale={7}
        blur={2.1}
        far={2.5}
        color="#0f172a"
      />

      <FirstPersonController
        isTouch={isTouch}
        reducedMotion={reducedMotion}
        joystickRef={joystickRef}
        lookDeltaRef={lookDeltaRef}
        stationsGroupRef={stationsGroupRef}
      />
    </>
  )
}
