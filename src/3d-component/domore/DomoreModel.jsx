import { useRef, useState } from 'react'
import { RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { DOMORE_EXPRESSIONS } from '@/3d-component/domore/domoreFaces'
import { DomoreScreen } from '@/3d-component/domore/DomoreScreen'

/**
 * 3D Domore desktop companion inspired by Dasai Mochi:
 * soft-cornered charcoal cube with pure-black OLED screen and white face.
 */
export function DomoreModel({
  position = [0, 0, 0],
  scale = 1,
  reducedMotion = false,
}) {
  const groupRef = useRef(null)
  const [exprIndex, setExprIndex] = useState(0)

  const handleClick = (event) => {
    event.stopPropagation()
    setExprIndex((prev) => (prev + 1) % DOMORE_EXPRESSIONS.length)
  }

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return
    const t = state.clock.elapsedTime
    groupRef.current.position.y = position[1] + Math.sin(t * 1.4) * 0.08
    groupRef.current.rotation.y = Math.sin(t * 0.55) * 0.14
  })

  return (
    <group
      ref={groupRef}
      position={position}
      scale={scale}
      onClick={handleClick}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'default'
      }}
    >
      {/* Main soft-cornered charcoal body ("hitam yang ga terlalu hitam") */}
      <RoundedBox args={[1.52, 1.42, 1.42]} radius={0.22} smoothness={5}>
        <meshStandardMaterial color="#262932" roughness={0.52} metalness={0.14} />
      </RoundedBox>

      {/* Dark recessed OLED bezel frame */}
      <RoundedBox args={[1.32, 0.74, 0.06]} radius={0.08} smoothness={3} position={[0, 0.02, 0.695]}>
        <meshStandardMaterial color="#0b0c10" roughness={0.3} metalness={0.35} />
      </RoundedBox>

      {/* Animated black-background white OLED face */}
      <DomoreScreen
        expression={DOMORE_EXPRESSIONS[exprIndex]}
        reducedMotion={reducedMotion}
      />

      {/* Subtle top touch sensor pad */}
      <RoundedBox args={[0.38, 0.025, 0.38]} radius={0.01} smoothness={2} position={[0, 0.71, 0]}>
        <meshStandardMaterial color="#323642" roughness={0.42} metalness={0.25} />
      </RoundedBox>

      {/* Minimal rear USB-C port detail */}
      <RoundedBox args={[0.24, 0.08, 0.04]} radius={0.02} smoothness={2} position={[0, -0.45, -0.7]}>
        <meshStandardMaterial color="#111318" roughness={0.4} metalness={0.6} />
      </RoundedBox>
    </group>
  )
}
