import { useState } from 'react'
import { RoundedBox } from '@react-three/drei'
import { DOMORE_EXPRESSIONS } from '@/3d-component/domore/domoreFaces'
import { DomoreScreen } from '@/3d-component/domore/DomoreScreen'

/**
 * 3D Domore desktop companion inspired by Dasai Mochi:
 * soft-cornered matte charcoal cube standing firmly grounded at y = 0.
 */
export function DomoreModel({
  position = [0, 0, 0],
  scale = 1,
  reducedMotion = false,
}) {
  const [exprIndex, setExprIndex] = useState(0)

  const handleClick = (event) => {
    event.stopPropagation()
    setExprIndex((prev) => (prev + 1) % DOMORE_EXPRESSIONS.length)
  }

  // Body height is 1.42, centered at y = 0.71 so bottom sits exactly at y = 0
  return (
    <group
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
      <RoundedBox
        args={[1.52, 1.42, 1.42]}
        radius={0.22}
        smoothness={5}
        position={[0, 0.71, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#262932" roughness={0.52} metalness={0.14} />
      </RoundedBox>

      {/* Dark recessed OLED bezel frame (front sits at z = 0.725) */}
      <RoundedBox
        args={[1.28, 0.76, 0.06]}
        radius={0.07}
        smoothness={3}
        position={[0, 0.73, 0.695]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#0b0c10" roughness={0.28} metalness={0.35} />
      </RoundedBox>

      {/* Pure-black OLED face (sits cleanly in front at z = 0.732) */}
      <DomoreScreen
        expression={DOMORE_EXPRESSIONS[exprIndex]}
        reducedMotion={reducedMotion}
      />

      {/* Subtle top touch sensor pad */}
      <RoundedBox
        args={[0.38, 0.025, 0.38]}
        radius={0.01}
        smoothness={2}
        position={[0, 1.42, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#323642" roughness={0.42} metalness={0.25} />
      </RoundedBox>

      {/* Minimal rear USB-C port detail */}
      <RoundedBox
        args={[0.24, 0.08, 0.04]}
        radius={0.02}
        smoothness={2}
        position={[0, 0.26, -0.7]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#111318" roughness={0.4} metalness={0.6} />
      </RoundedBox>
    </group>
  )
}
