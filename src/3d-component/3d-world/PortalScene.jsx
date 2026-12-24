import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { PORTAL_CAMERA, PORTAL_COLORS, PORTAL_MOTION } from '@/constants'
import { useMediaQuery } from '@/hooks'
import { DoorGate } from '@/3d-component/3d-door'
import { CelestialPath } from '@/3d-component/3d-world/CelestialPath'
import { NebulaBackdrop } from '@/3d-component/3d-world/NebulaBackdrop'
import { Starfield } from '@/3d-component/3d-world/Starfield'
import { PortalEffects } from '@/3d-component/effects'

/**
 * Cosmic starry scene with understated celestial pathway and cream arched door.
 */
export function PortalScene({ isHovered, isEntering, reducedMotion, onHover, onEnter }) {
  const { camera } = useThree()
  const isMobile = useMediaQuery('(max-width: 767px)')

  useFrame((state, delta) => {
    const target = isEntering ? PORTAL_CAMERA.enterPosition : PORTAL_CAMERA.basePosition
    const alpha = reducedMotion
      ? 1
      : 1 - Math.exp(-PORTAL_MOTION.cameraLerpSpeed * Math.min(delta, 0.05))

    const swayX =
      reducedMotion || isEntering
        ? 0
        : Math.sin(state.clock.elapsedTime * PORTAL_MOTION.swaySpeed) * PORTAL_MOTION.swayAmount

    camera.position.lerp(new THREE.Vector3(target[0] + swayX, target[1], target[2]), alpha)
    camera.lookAt(...PORTAL_CAMERA.lookTarget)
  })

  return (
    <>
      <color attach="background" args={[PORTAL_COLORS.background]} />
      <fog attach="fog" args={[PORTAL_COLORS.fog, 14, 42]} />

      <ambientLight intensity={0.42} />
      <directionalLight position={[4, 7, 6]} intensity={2.0} color={PORTAL_COLORS.warmKey} />
      <directionalLight position={[-5, 3, -4]} intensity={0.9} color={PORTAL_COLORS.cosmicRim} />
      <pointLight
        position={[0, 2.1, 1.5]}
        intensity={isEntering ? 18 : isHovered ? 9 : 4.5}
        distance={14}
        color={PORTAL_COLORS.coreWhite}
      />

      <NebulaBackdrop reducedMotion={reducedMotion} />
      <Starfield reducedMotion={reducedMotion} />
      <CelestialPath />
      <DoorGate
        isHovered={isHovered}
        isEntering={isEntering}
        reducedMotion={reducedMotion}
        onHover={onHover}
        onEnter={onEnter}
      />
      <PortalEffects enabled={!isMobile && !reducedMotion} />
    </>
  )
}
