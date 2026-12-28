export const DRONE_MODEL_PATH = '/models/drone.glb'

export const DRONE_COLORS = {
  frame: '#12161f',
  frameAccent: '#1e2433',
  silver: '#e4e4e7',
  mutedSilver: '#9499a6',
  navy: '#1e3a8a',
  navyGlow: '#2563eb',
  cameraLens: '#0a0c10',
}

export const DRONE_MOTION = {
  idleBobSpeed: 1.4,
  idleBobAmp: 0.08,
  idleTiltAmp: 0.03,
  propSpinSpeed: 22,
  scrollLerpSpeed: 7,
}

export const DRONE_FLIGHT = {
  basePosition: [-0.8, -0.15, 0],
  baseRotation: [0.18, 0.35, 0.04],
  flyTargetOffset: [5.4, 1.8, -7.5],
  flyTurnRotation: [0.22, -1.15, -0.45],
}

export const DRONE_MODAL = {
  entryPosition: [-4.5, 2.4, 1.2],
  cornerScale: 0.36,
  cornerRotation: [0.25, 0.5, -0.06],
  exitOffset: [5.2, 2.4, -6.5],
  exitDurationMs: 850,
}
