const EVENT_NAME = 'hero-drone-modal'

/**
 * Notifies HeroDrone when a drone project modal opens or closes.
 * @param {boolean} isOpen
 */
export function notifyDroneModal(isOpen) {
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { isOpen } }))
}

/**
 * Subscribes to drone project modal open/close events.
 * @param {(isOpen: boolean) => void} callback
 * @returns {() => void}
 */
export function subscribeDroneModal(callback) {
  const handler = (event) => callback(Boolean(event.detail?.isOpen))
  window.addEventListener(EVENT_NAME, handler)
  return () => window.removeEventListener(EVENT_NAME, handler)
}
