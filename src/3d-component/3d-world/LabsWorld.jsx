import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { PORTAL_CAMERA } from '@/constants'
import { useSceneStore } from '@/store'
import { PortalScene } from '@/3d-component/3d-world/PortalScene'

/**
 * Interactive 3D world canvas that expands fullscreen when entering the gate.
 */
export function LabsWorld() {
  const containerRef = useRef(null)
  const reducedMotion = Boolean(useReducedMotion())
  const labsPhase = useSceneStore((state) => state.labsPhase)
  const enterLabs = useSceneStore((state) => state.enterLabs)
  const [isInView, setIsInView] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const isEntering = labsPhase === 'entering'

  useEffect(() => {
    const el = containerRef.current
    if (!el) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const shouldRender = (isInView && labsPhase !== 'inside') || isEntering

  return (
    <div
      ref={containerRef}
      className={
        isEntering
          ? 'fixed inset-0 z-[70] h-screen w-screen bg-[#03050c]'
          : `relative h-[420px] w-full overflow-hidden rounded-[12px] border border-white/10 bg-[#03050c] sm:h-[520px] lg:h-[580px] ${
              isHovered ? 'cursor-pointer' : 'cursor-default'
            }`
      }
    >
      <Canvas
        frameloop={shouldRender ? 'always' : 'never'}
        dpr={[1, 1.5]}
        camera={{ position: PORTAL_CAMERA.basePosition, fov: PORTAL_CAMERA.fov }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <PortalScene
          isHovered={isHovered}
          isEntering={isEntering}
          reducedMotion={reducedMotion}
          onHover={setIsHovered}
          onEnter={enterLabs}
        />
      </Canvas>
    </div>
  )
}

export default LabsWorld
