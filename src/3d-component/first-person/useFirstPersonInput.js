import { useEffect, useRef } from 'react'

const KEY_MAP = {
  KeyW: 'forward',
  ArrowUp: 'forward',
  KeyS: 'backward',
  ArrowDown: 'backward',
  KeyA: 'left',
  ArrowRight: 'right',
  KeyD: 'right',
  ArrowLeft: 'left',
  Space: 'jump',
}

/**
 * Tracks WASD/Arrow/Space input in a ref and fires onInteract when E is pressed.
 */
export function useFirstPersonInput({ enabled, onInteract }) {
  const keysRef = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
    jump: false,
  })

  useEffect(() => {
    const clearAll = () => {
      keysRef.current.forward = false
      keysRef.current.backward = false
      keysRef.current.left = false
      keysRef.current.right = false
      keysRef.current.jump = false
    }

    if (!enabled) {
      clearAll()
      return undefined
    }

    const onKeyDown = (event) => {
      const dir = KEY_MAP[event.code]
      if (dir) {
        if (event.code === 'Space') event.preventDefault()
        keysRef.current[dir] = true
        return
      }
      if (event.code === 'KeyE' && !event.repeat) {
        onInteract?.()
      }
    }

    const onKeyUp = (event) => {
      const dir = KEY_MAP[event.code]
      if (dir) keysRef.current[dir] = false
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', clearAll)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', clearAll)
    }
  }, [enabled, onInteract])

  return keysRef
}
