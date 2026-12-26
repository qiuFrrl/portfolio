import { ContactShadows, OrbitControls } from '@react-three/drei'
import { DomoreModel } from '@/3d-component/domore'

/**
 * Infinite pure-white studio scene with real cast shadows and soft contact AO.
 */
export function InsideWorldScene({ reducedMotion }) {
  return (
    <>
      <color attach="background" args={['#ffffff']} />
      <fog attach="fog" args={['#ffffff', 12, 34]} />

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
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
      />
      <directionalLight position={[-5, 3, -4]} intensity={0.65} color="#e2e8f0" />

      {/* Grounded Domore standing firmly at y = 0 */}
      <DomoreModel position={[0, 0, 0]} scale={1.15} reducedMotion={reducedMotion} />

      {/* Seamless infinite shadow-receiving floor (stays pure white) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <shadowMaterial transparent opacity={0.18} color="#0f172a" />
      </mesh>

      {/* Soft ambient occlusion right where objects meet the floor */}
      <ContactShadows
        position={[0, 0.002, 0]}
        opacity={0.24}
        scale={10}
        blur={2.4}
        far={4}
        color="#0f172a"
      />

      <OrbitControls
        target={[0, 0.85, 0]}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        minDistance={3.2}
        maxDistance={9.5}
        maxPolarAngle={Math.PI / 2 - 0.04}
      />
    </>
  )
}
