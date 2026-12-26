import { create } from 'zustand'
import { DRONE_MODAL } from '@/constants'

let droneExitTimer = 0

function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Centralized state store coordinating UI interactions with 3D scenes.
 */
export const useSceneStore = create((set, get) => ({
  droneModalPhase: 'closed', // 'closed' | 'open' | 'leaving'
  labsPhase: 'idle', // 'idle' | 'entering' | 'inside'

  // First-person lab state
  isPointerLocked: false,
  headBobEnabled: true,
  focusedStation: null,
  activeStation: null,

  openDroneModal: () => {
    window.clearTimeout(droneExitTimer)
    set({ droneModalPhase: 'open' })
  },

  closeDroneModal: () => {
    window.clearTimeout(droneExitTimer)
    if (get().droneModalPhase !== 'open') {
      set({ droneModalPhase: 'closed' })
      return
    }
    if (prefersReducedMotion()) {
      set({ droneModalPhase: 'closed' })
      return
    }
    set({ droneModalPhase: 'leaving' })
    droneExitTimer = window.setTimeout(
      () => set({ droneModalPhase: 'closed' }),
      DRONE_MODAL.exitDurationMs
    )
  },

  setLabsPhase: (labsPhase) => set({ labsPhase }),
  enterLabs: () => {
    if (get().labsPhase === 'idle') set({ labsPhase: 'entering' })
  },
  exitLabs: () =>
    set({
      labsPhase: 'idle',
      isPointerLocked: false,
      focusedStation: null,
      activeStation: null,
    }),

  setPointerLocked: (isPointerLocked) => set({ isPointerLocked }),
  toggleHeadBob: () => set((s) => ({ headBobEnabled: !s.headBobEnabled })),
  setFocusedStation: (focusedStation) => {
    if (get().focusedStation?.id !== focusedStation?.id) {
      set({ focusedStation })
    }
  },
  openStation: (station) => {
    if (!station) return
    if (document.pointerLockElement) document.exitPointerLock()
    set({ activeStation: station, isPointerLocked: false })
  },
  closeStation: () => set({ activeStation: null }),
}))
