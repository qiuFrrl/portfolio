import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

function createCeramicTileTexture() {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  // Subtle off-white / pure-white ceramic tiles so floor separates cleanly from sky
  const cells = 2
  const step = size / cells
  const tones = ['#fafbfc', '#f5f7fa', '#f6f8fb', '#fcfdff']

  for (let row = 0; row < cells; row += 1) {
    for (let col = 0; col < cells; col += 1) {
      ctx.fillStyle = tones[(row * cells + col) % tones.length]
      ctx.fillRect(col * step, row * step, step, step)
    }
  }

  // Soft hairline grout lines (subtle, anti-aliased so they don't harsh-moiré)
  ctx.strokeStyle = '#dde3eb'
  ctx.lineWidth = 4
  for (let i = 0; i <= cells; i += 1) {
    const pos = i * step
    ctx.beginPath()
    ctx.moveTo(pos, 0)
    ctx.lineTo(pos, size)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(0, pos)
    ctx.lineTo(size, pos)
    ctx.stroke()
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(42, 42)
  tex.anisotropy = 8
  tex.minFilter = THREE.LinearMipmapLinearFilter
  tex.magFilter = THREE.LinearFilter
  return tex
}

/**
 * Clean white ceramic tile studio floor with anisotropic filtering to avoid moiré flicker.
 */
export function CeramicFloor() {
  const tileTex = useMemo(() => createCeramicTileTexture(), [])

  useEffect(() => () => tileTex.dispose(), [tileTex])

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[160, 160]} />
      <meshStandardMaterial
        map={tileTex}
        color="#ffffff"
        roughness={0.42}
        metalness={0.04}
      />
    </mesh>
  )
}
