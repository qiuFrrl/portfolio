import { useEffect, useRef, useState } from 'react'

const clamp01 = (value) => Math.min(1, Math.max(0, value))

/**
 * Tracks normalized scroll progress (0..1) relative to #hero height.
 * Returns a mutable ref for 60fps useFrame reading and `isActive` (true while p < 1).
 */
export function useHeroScrollProgress() {
  const progressRef = useRef(0)
  const [isActive, setIsActive] = useState(true)

  useEffect(() => {
    const update = () => {
      const heroEl = document.getElementById('hero')
      const heroHeight = heroEl?.offsetHeight || window.innerHeight || 1
      const next = clamp01(window.scrollY / heroHeight)
      progressRef.current = next
      setIsActive(next < 1)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return { progressRef, isActive }
}
