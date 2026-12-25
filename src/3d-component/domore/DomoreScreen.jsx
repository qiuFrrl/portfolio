import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { drawDomoreFace } from '@/3d-component/domore/domoreFaces'

function makeFaceTexture(expression, isBlinking) {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 128
  drawDomoreFace(c.getContext('2d'), expression, isBlinking)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/**
 * Pure-black OLED screen displaying Domore's blinking white facial expression.
 */
export function DomoreScreen({ expression, reducedMotion }) {
  const blinkRef = useRef({ nextAt: 2.6, endAt: 0, active: false })
  const [isBlinking, setIsBlinking] = useState(false)

  const openTex = useMemo(() => makeFaceTexture(expression, false), [expression])
  const blinkTex = useMemo(() => makeFaceTexture(expression, true), [expression])

  useEffect(() => () => openTex.dispose(), [openTex])
  useEffect(() => () => blinkTex.dispose(), [blinkTex])

  useFrame((state) => {
    if (reducedMotion || expression === 'happy') return
    const t = state.clock.elapsedTime
    const b = blinkRef.current

    if (!b.active && t >= b.nextAt) {
      b.active = true
      b.endAt = t + 0.13
      setIsBlinking(true)
    } else if (b.active && t >= b.endAt) {
      b.active = false
      b.nextAt = t + 2.8 + Math.random() * 2.4
      setIsBlinking(false)
    }
  })

  const activeTex = isBlinking && expression !== 'happy' ? blinkTex : openTex

  return (
    <mesh position={[0, 0.02, 0.722]}>
      <planeGeometry args={[1.18, 0.6]} />
      <meshStandardMaterial
        map={activeTex}
        emissive="#ffffff"
        emissiveMap={activeTex}
        emissiveIntensity={0.85}
        roughness={0.22}
        metalness={0.1}
      />
    </mesh>
  )
}
