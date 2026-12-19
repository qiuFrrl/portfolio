// EDIT: Palet elegan pintu krem gading + trim champagne di ruang semesta gelap
export const PORTAL_COLORS = {
  background: '#03050c',
  fog: '#040712',
  frame: '#d8cfc0',
  frameTrim: '#b8a484',
  doorSurface: '#e6dfd3',
  doorRelief: '#b5a07e',
  innerArch: '#5e564b',
  pathStone: '#151822',
  pathTrim: '#c9bfae',
  pathSeam: '#0b0e16',
  coreWhite: '#ffffff',
  warmKey: '#fff5e4',
  cosmicRim: '#4f73b8',
  starColor: '#eef2ff',
}

// EDIT: Kecepatan animasi daun pintu terbuka & transisi kamera saat masuk
export const PORTAL_MOTION = {
  doorOpenAngle: 1.45,
  doorLerpSpeed: 3.4,
  cameraLerpSpeed: 2.6,
  swaySpeed: 0.32,
  swayAmount: 0.12,
  enterDelayMs: 1200,
}

// EDIT: Posisi kamera menghadap pintu & target masuk menembus cahaya putih
export const PORTAL_CAMERA = {
  basePosition: [0, 1.95, 8.2],
  enterPosition: [0, 2.0, 0.25],
  lookTarget: [0, 1.95, 0],
  fov: 42,
}
