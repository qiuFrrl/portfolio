import { useEffect, useMemo, useRef, useState } from 'react'
import { RigidBody } from '@react-three/rapier'
import * as THREE from 'three'
import { ZERO_G_COLORS, ZERO_G_PHYSICS } from '@/constants'

function createModuleLabelTexture(label, tag, accent) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 256
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = ZERO_G_COLORS.moduleBody
  ctx.fillRect(0, 0, 512, 256)

  ctx.fillStyle = accent === 'navy' ? ZERO_G_COLORS.navy : '#0f172a'
  ctx.fillRect(0, 0, 512, 12)

  ctx.fillStyle = accent === 'navy' ? ZERO_G_COLORS.navyGlow : ZERO_G_COLORS.moduleTag
  ctx.font = '600 28px Inter, system-ui, sans-serif'
  ctx.fillText(tag, 38, 86)

  ctx.fillStyle = ZERO_G_COLORS.moduleText
  ctx.font = '700 72px "Space Grotesk", Inter, system-ui, sans-serif'
  ctx.fillText(label, 38, 178)

  ctx.strokeStyle = ZERO_G_COLORS.moduleBorder
  ctx.lineWidth = 4
  ctx.strokeRect(2, 2, 508, 252)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

/**
 * Interactive floating hardware/tech module powered by Rapier rigid-body physics.
 */
export function FloatingModule({ module, pulseNonce, reducedMotion }) {
  const bodyRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  const labelTex = useMemo(
    () => createModuleLabelTexture(module.label, module.tag, module.accent),
    [module.label, module.tag, module.accent]
  )

  useEffect(() => () => labelTex.dispose(), [labelTex])

  useEffect(() => {
    const body = bodyRef.current
    if (!body || !pulseNonce || reducedMotion) return
    const dir = new THREE.Vector3(...module.position).normalize()
    const k = ZERO_G_PHYSICS.pulseImpulse
    body.applyImpulse(
      {
        x: dir.x * k + (Math.random() - 0.5) * 1.4,
        y: dir.y * k + (Math.random() - 0.5) * 1.4,
        z: (Math.random() - 0.5) * 1.2,
      },
      true
    )
    body.applyTorqueImpulse(
      {
        x: (Math.random() - 0.5) * 0.4,
        y: (Math.random() - 0.5) * 0.5,
        z: (Math.random() - 0.5) * 0.4,
      },
      true
    )
  }, [pulseNonce, module.position, reducedMotion])

  const handleClick = (event) => {
    event.stopPropagation()
    const body = bodyRef.current
    if (!body || reducedMotion) return
    const k = ZERO_G_PHYSICS.clickImpulse
    body.applyImpulse(
      { x: (Math.random() - 0.5) * k, y: (Math.random() - 0.5) * k, z: -k * 0.55 },
      true
    )
    body.applyTorqueImpulse(
      {
        x: (Math.random() - 0.5) * 0.6,
        y: (Math.random() - 0.5) * 0.8,
        z: (Math.random() - 0.5) * 0.5,
      },
      true
    )
  }

  const edgeColor = hovered ? '#cbd5e1' : ZERO_G_COLORS.moduleEdge
  const topColor = module.accent === 'navy' ? ZERO_G_COLORS.navy : '#0f172a'

  return (
    <RigidBody
      ref={bodyRef}
      position={module.position}
      linearDamping={ZERO_G_PHYSICS.linearDamping}
      angularDamping={ZERO_G_PHYSICS.angularDamping}
      restitution={ZERO_G_PHYSICS.restitution}
      colliders="cuboid"
    >
      <mesh
        onClick={handleClick}
        onPointerOver={() => {
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHovered(false)
          document.body.style.cursor = 'default'
        }}
      >
        <boxGeometry args={module.size} />
        <meshStandardMaterial attach="material-0" color={edgeColor} roughness={0.45} metalness={0.08} />
        <meshStandardMaterial attach="material-1" color={edgeColor} roughness={0.45} metalness={0.08} />
        <meshStandardMaterial attach="material-2" color={topColor} roughness={0.35} metalness={0.18} />
        <meshStandardMaterial attach="material-3" color={edgeColor} roughness={0.45} metalness={0.08} />
        <meshStandardMaterial attach="material-4" map={labelTex} roughness={0.4} metalness={0.05} />
        <meshStandardMaterial attach="material-5" map={labelTex} roughness={0.4} metalness={0.05} />
      </mesh>
    </RigidBody>
  )
}
