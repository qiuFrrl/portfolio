import { useEffect, useMemo } from 'react'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

function createWoodTexture() {
  const w = 1024
  const h = 512
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')

  // Warm natural oak base tone
  ctx.fillStyle = '#b98b5b'
  ctx.fillRect(0, 0, w, h)

  // Subtle plank bands
  const planks = 4
  const plankH = h / planks
  const plankTones = ['#bc8e5e', '#b28252', '#c19465', '#af7f50']
  for (let p = 0; p < planks; p += 1) {
    const y0 = p * plankH
    ctx.fillStyle = plankTones[p % plankTones.length]
    ctx.fillRect(0, y0, w, plankH)

    // Layered organic wood grain streaks
    for (let i = 0; i < 42; i += 1) {
      const seed = (p + 1) * 131 + i * 17
      const y = y0 + ((Math.sin(seed) * 0.5 + 0.5) * (plankH - 6)) + 3
      const dark = i % 3 === 0
      ctx.strokeStyle = dark ? 'rgba(92, 58, 28, 0.14)' : 'rgba(235, 200, 155, 0.12)'
      ctx.lineWidth = 1 + (i % 3) * 0.9
      ctx.beginPath()
      ctx.moveTo(0, y)
      for (let x = 0; x <= w; x += 64) {
        const wave = Math.sin(x * 0.012 + seed) * 2.8 + Math.cos(x * 0.005 + i) * 1.6
        ctx.lineTo(x, y + wave)
      }
      ctx.stroke()
    }

    // Fine plank seam
    if (p > 0) {
      ctx.strokeStyle = 'rgba(72, 44, 20, 0.28)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(0, y0)
      ctx.lineTo(w, y0)
      ctx.stroke()
    }
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.anisotropy = 8
  return tex
}

const LEG_POSITIONS = [
  [-1.24, 0.37, -0.46],
  [1.24, 0.37, -0.46],
  [-1.24, 0.37, 0.46],
  [1.24, 0.37, 0.46],
]

/**
 * Minimalist oak-textured wooden table grounded cleanly at y = 0.
 * Total size: 2.8w × 0.78h × 1.2d.
 */
export function WoodenTable({ position = [0, 0, -1.8] }) {
  const woodTex = useMemo(() => createWoodTexture(), [])

  useEffect(() => () => woodTex.dispose(), [woodTex])

  return (
    <group position={position}>
      {/* Beveled wooden tabletop (top surface at y = 0.78) */}
      <RoundedBox
        args={[2.8, 0.08, 1.2]}
        radius={0.025}
        smoothness={3}
        position={[0, 0.74, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial map={woodTex} roughness={0.62} metalness={0.04} />
      </RoundedBox>

      {/* Subtle under-frame apron */}
      <mesh position={[0, 0.68, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.52, 0.045, 0.96]} />
        <meshStandardMaterial color="#1f242e" roughness={0.48} metalness={0.55} />
      </mesh>

      {/* Four slender matte dark-steel legs grounded at y = 0 */}
      {LEG_POSITIONS.map((pos, idx) => (
        <mesh key={idx} position={pos} castShadow receiveShadow>
          <cylinderGeometry args={[0.032, 0.024, 0.74, 16]} />
          <meshStandardMaterial color="#1f242e" roughness={0.45} metalness={0.6} />
        </mesh>
      ))}
    </group>
  )
}
