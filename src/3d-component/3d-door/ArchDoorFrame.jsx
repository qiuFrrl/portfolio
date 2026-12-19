import { useMemo } from 'react'
import * as THREE from 'three'
import { PORTAL_COLORS } from '@/constants'

function createOuterArchShape() {
  const s = new THREE.Shape()
  // Flared base -> stepped side -> shoulder curve -> grand crown arch
  s.moveTo(-1.68, 0)
  s.lineTo(-1.42, 0.55)
  s.lineTo(-1.42, 2.55)
  s.quadraticCurveTo(-1.58, 2.9, -1.25, 3.2)
  s.quadraticCurveTo(-0.98, 3.45, -0.78, 3.82)
  s.quadraticCurveTo(0, 4.38, 0.78, 3.82)
  s.quadraticCurveTo(0.98, 3.45, 1.25, 3.2)
  s.quadraticCurveTo(1.58, 2.9, 1.42, 2.55)
  s.lineTo(1.42, 0.55)
  s.lineTo(1.68, 0)
  s.closePath()

  // Arched inner doorway cutout
  const hole = new THREE.Path()
  hole.moveTo(-1.02, 0.08)
  hole.lineTo(-1.02, 2.68)
  hole.absarc(0, 2.68, 1.02, Math.PI, 0, true)
  hole.lineTo(1.02, 0.08)
  hole.closePath()
  s.holes.push(hole)
  return s
}

function createInnerArchTrim() {
  const t = new THREE.Shape()
  t.moveTo(-1.12, 0.06)
  t.lineTo(-1.12, 2.68)
  t.absarc(0, 2.68, 1.12, Math.PI, 0, true)
  t.lineTo(1.12, 0.06)
  t.closePath()

  const hole = new THREE.Path()
  hole.moveTo(-1.02, 0.08)
  hole.lineTo(-1.02, 2.68)
  hole.absarc(0, 2.68, 1.02, Math.PI, 0, true)
  hole.lineTo(1.02, 0.08)
  hole.closePath()
  t.holes.push(hole)
  return t
}

/**
 * Sculpted arched door frame inspired by the reference silhouette in dark metallic finish.
 */
export function ArchDoorFrame() {
  const frameGeo = useMemo(() => {
    const shape = createOuterArchShape()
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.48,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 3,
      curveSegments: 24,
    })
  }, [])

  const trimGeo = useMemo(() => {
    const shape = createInnerArchTrim()
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.06,
      bevelEnabled: false,
      curveSegments: 24,
    })
  }, [])

  return (
    <group>
      <mesh geometry={frameGeo} position={[0, 0, -0.24]}>
        <meshStandardMaterial
          color={PORTAL_COLORS.frame}
          metalness={0.08}
          roughness={0.62}
        />
      </mesh>
      <mesh geometry={trimGeo} position={[0, 0, 0.25]}>
        <meshStandardMaterial
          color={PORTAL_COLORS.frameTrim}
          metalness={0.48}
          roughness={0.38}
        />
      </mesh>
      <mesh geometry={trimGeo} position={[0, 0, -0.28]}>
        <meshStandardMaterial
          color={PORTAL_COLORS.innerArch}
          metalness={0.12}
          roughness={0.65}
        />
      </mesh>
    </group>
  )
}
