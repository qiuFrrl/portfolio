import { motion, useReducedMotion } from 'motion/react'
import { VIEWPORT_ONCE, fadeUp } from '@/constants'

/**
 * Viewport-triggered motion wrapper that respects reduced-motion preferences.
 */
export function Reveal({
  children,
  variants = fadeUp,
  delay = 0,
  className,
}) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={variants}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
