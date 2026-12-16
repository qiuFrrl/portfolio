export const DURATION = {
  fast: 0.2,
  base: 0.45,
  slow: 0.7,
}

export const EASING = {
  precision: [0.22, 1, 0.36, 1],
  standard: [0.4, 0, 0.2, 1],
}

export const SPRING = {
  snappy: { type: 'spring', stiffness: 360, damping: 30 },
  smooth: { type: 'spring', stiffness: 220, damping: 28 },
}

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
}

export const MARQUEE_CONFIG = {
  speedPxPerSec: 36,
  dragThresholdPx: 6,
  stepPx: 380,
}
