import { useRef, useState } from 'react'
import { Hand, Smartphone } from 'lucide-react'
import { LABS_DATA } from '@/data'
import { useMediaQuery } from '@/hooks'
import { useSceneStore } from '@/store'

const JOY_RADIUS = 44

/**
 * Mobile touch controls: left virtual joystick, right swipe look area,
 * interact button, and landscape orientation prompt.
 */
export function TouchControls({ joystickRef, lookDeltaRef }) {
  const isPortrait = useMediaQuery('(orientation: portrait)')
  const focusedStation = useSceneStore((s) => s.focusedStation)
  const activeStation = useSceneStore((s) => s.activeStation)
  const openStation = useSceneStore((s) => s.openStation)

  const joyCenterRef = useRef({ x: 0, y: 0, pointerId: null })
  const lookPointerRef = useRef({ x: 0, y: 0, pointerId: null })
  const [knob, setKnob] = useState({ x: 0, y: 0 })

  if (activeStation) return null

  if (isPortrait) {
    return (
      <div className="fixed inset-0 z-30 flex flex-col items-center justify-center bg-white/95 px-6 text-center text-[#0f172a] backdrop-blur-sm">
        <Smartphone size={40} className="rotate-90 text-[#1e3a8a]" aria-hidden="true" />
        <h4 className="mt-4 font-heading text-xl font-semibold">
          {LABS_DATA.rotateTitle}
        </h4>
        <p className="mt-2 max-w-[34ch] text-sm text-[#475569]">
          {LABS_DATA.rotateMessage}
        </p>
      </div>
    )
  }

  const onJoyDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    const rect = e.currentTarget.getBoundingClientRect()
    joyCenterRef.current = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      pointerId: e.pointerId,
    }
  }

  const onJoyMove = (e) => {
    const c = joyCenterRef.current
    if (c.pointerId !== e.pointerId) return
    const dx = e.clientX - c.x
    const dy = e.clientY - c.y
    const dist = Math.hypot(dx, dy)
    const clamped = Math.min(dist, JOY_RADIUS)
    const angle = Math.atan2(dy, dx)
    const kx = Math.cos(angle) * clamped
    const ky = Math.sin(angle) * clamped
    setKnob({ x: kx, y: ky })
    joystickRef.current.x = kx / JOY_RADIUS
    joystickRef.current.y = -ky / JOY_RADIUS
  }

  const onJoyEnd = () => {
    joyCenterRef.current.pointerId = null
    setKnob({ x: 0, y: 0 })
    joystickRef.current.x = 0
    joystickRef.current.y = 0
  }

  const onLookDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    lookPointerRef.current = { x: e.clientX, y: e.clientY, pointerId: e.pointerId }
  }

  const onLookMove = (e) => {
    const p = lookPointerRef.current
    if (p.pointerId !== e.pointerId) return
    lookDeltaRef.current.dx += e.clientX - p.x
    lookDeltaRef.current.dy += e.clientY - p.y
    p.x = e.clientX
    p.y = e.clientY
  }

  const onLookEnd = () => {
    lookPointerRef.current.pointerId = null
  }

  return (
    <>
      {/* Right-half swipe area for looking around without pointer lock */}
      <div
        onPointerDown={onLookDown}
        onPointerMove={onLookMove}
        onPointerUp={onLookEnd}
        onPointerCancel={onLookEnd}
        className="fixed inset-y-0 right-0 left-1/2 z-10 touch-none"
      />

      {/* Left virtual joystick */}
      <div
        onPointerDown={onJoyDown}
        onPointerMove={onJoyMove}
        onPointerUp={onJoyEnd}
        onPointerCancel={onJoyEnd}
        aria-label="Movement joystick"
        className="fixed bottom-6 left-8 z-20 flex h-28 w-28 touch-none items-center justify-center rounded-full border border-slate-300/80 bg-white/55 backdrop-blur-md"
      >
        <div
          style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }}
          className="h-11 w-11 rounded-full bg-[#0f172a]/80 shadow-sm"
        />
      </div>

      {/* Mobile interact button */}
      {focusedStation && (
        <button
          type="button"
          onClick={() => openStation(focusedStation)}
          className="fixed right-8 bottom-10 z-20 inline-flex items-center gap-2 rounded-full bg-[#1e3a8a] px-5 py-3 text-sm font-medium text-white shadow-md"
        >
          <Hand size={16} aria-hidden="true" />
          {LABS_DATA.mobileInteractLabel}
        </button>
      )}
    </>
  )
}
