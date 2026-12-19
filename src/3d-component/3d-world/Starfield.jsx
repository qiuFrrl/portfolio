import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { PORTAL_COLORS } from '@/constants'

function createStarTexture() {
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const half = size / 2
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.22, 'rgba(235,242,255,0.85)')
  grad.addColorStop(0.5, 'rgba(180,205,255,0.2)')
  grad.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)
  return new THREE.CanvasTexture(canvas)
}

function buildStars(count, seedOffset, minRadius = 13, maxRadius = 36) {
  const arr = new Float32Array(count * 3)
  for (let i = 0; i < count; i += 1) {
    const s1 = Math.sin((i + 1 + seedOffset) * 12.9898) * 43758.5453
    const s2 = Math.sin((i + 1 + seedOffset) * 78.233) * 24634.6345
    const s3 = Math.sin((i + 1 + seedOffset) * 45.164) * 19531.1234
    const r1 = s1 - Math.floor(s1)
    const r2 = s2 - Math.floor(s2)
    const r3 = s3 - Math.floor(s3)

    const radius = minRadius + r3 * (maxRadius - minRadius)
    const theta = (r1 - 0.5) * Math.PI * 1.45
    const phi = (r2 - 0.3) * Math.PI * 0.92

    arr[i * 3] = Math.sin(theta) * Math.cos(phi) * radius
    arr[i * 3 + 1] = Math.sin(phi) * radius + 3.0
    arr[i * 3 + 2] = -Math.abs(Math.cos(theta) * Math.cos(phi) * radius) - 2.5
  }
  return arr
}

/**
 * Multi-layered glowing cosmic starfield with gentle asynchronous twinkle.
 */
export function Starfield({ reducedMotion }) {
  const dustMatRef = useRef(null)
  const midMatRef = useRef(null)
  const brightMatRef = useRef(null)

  const starTex = useMemo(() => createStarTexture(), [])
  const layers = useMemo(
    () => ({
      dust: buildStars(340, 1, 16, 38),
      mid: buildStars(220, 419, 13, 30),
      bright: buildStars(48, 887, 12, 24),
    }),
    []
  )

  useFrame((state) => {
    if (reducedMotion) return
    const t = state.clock.elapsedTime
    if (dustMatRef.current) dustMatRef.current.opacity = 0.55 + Math.sin(t * 0.8) * 0.12
    if (midMatRef.current) midMatRef.current.opacity = 0.72 + Math.sin(t * 1.7 + 0.9) * 0.24
    if (brightMatRef.current) brightMatRef.current.opacity = 0.82 + Math.cos(t * 2.2 + 2.1) * 0.18
  })

  return (
    <group>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[layers.dust, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={dustMatRef}
          map={starTex}
          color={PORTAL_COLORS.starColor}
          size={0.14}
          transparent
          opacity={0.58}
          sizeAttenuation
          depthWrite={false}
          fog={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[layers.mid, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={midMatRef}
          map={starTex}
          color={PORTAL_COLORS.starColor}
          size={0.26}
          transparent
          opacity={0.82}
          sizeAttenuation
          depthWrite={false}
          fog={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[layers.bright, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={brightMatRef}
          map={starTex}
          color={PORTAL_COLORS.warmKey}
          size={0.44}
          transparent
          opacity={0.92}
          sizeAttenuation
          depthWrite={false}
          fog={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}
