import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { MARQUEE_CONFIG } from '@/constants'

function wrapOffset(value, halfWidth) {
  if (!halfWidth) return 0
  let next = value % halfWidth
  if (next > 0) next -= halfWidth
  return next
}

/**
 * Manages continuous marquee auto-scroll, hover/touch pause, drag, and < / > stepping.
 */
export function useMarquee(speedPxPerSec = MARQUEE_CONFIG.speedPxPerSec) {
  const trackRef = useRef(null)
  const offsetRef = useRef(0)
  const dragRef = useRef({ active: false, startX: 0, startOffset: 0, moved: false })
  const [isPaused, setIsPaused] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return undefined
    let frameId = 0
    let lastTime = performance.now()

    const tick = (now) => {
      const dt = (now - lastTime) / 1000
      lastTime = now
      const track = trackRef.current
      if (track && !isPaused && !dragRef.current.active) {
        const halfWidth = track.scrollWidth / 2
        offsetRef.current = wrapOffset(offsetRef.current - speedPxPerSec * dt, halfWidth)
        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`
      }
      frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [isPaused, speedPxPerSec, prefersReducedMotion])

  const stepBy = (deltaPx) => {
    const track = trackRef.current
    if (!track) return
    const halfWidth = track.scrollWidth / 2
    offsetRef.current = wrapOffset(offsetRef.current + deltaPx, halfWidth)
    track.style.transition = 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)'
    track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`
    setTimeout(() => {
      if (trackRef.current) trackRef.current.style.transition = ''
    }, 320)
  }

  const onPointerDown = (event) => {
    dragRef.current = { active: true, startX: event.clientX, startOffset: offsetRef.current, moved: false }
    setIsDragging(true)
    setIsPaused(true)
  }

  const onPointerMove = (event) => {
    const track = trackRef.current
    if (!dragRef.current.active || !track) return
    const dx = event.clientX - dragRef.current.startX
    if (Math.abs(dx) > MARQUEE_CONFIG.dragThresholdPx) dragRef.current.moved = true
    offsetRef.current = wrapOffset(dragRef.current.startOffset + dx, track.scrollWidth / 2)
    track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`
  }

  const endDrag = () => {
    dragRef.current.active = false
    setIsDragging(false)
    setIsPaused(false)
  }

  const onClickCapture = (event) => {
    if (!dragRef.current.moved) return
    event.stopPropagation()
    event.preventDefault()
    dragRef.current.moved = false
  }

  return {
    trackRef,
    isDragging,
    stepPrev: () => stepBy(MARQUEE_CONFIG.stepPx),
    stepNext: () => stepBy(-MARQUEE_CONFIG.stepPx),
    handlers: {
      onMouseEnter: () => setIsPaused(true),
      onMouseLeave: () => !dragRef.current.active && setIsPaused(false),
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onClickCapture,
    },
  }
}
