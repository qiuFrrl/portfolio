// EDIT: Warna & pencahayaan ruangan Zero-G Tech Lab (tema putih bersih & minimalis)
export const ZERO_G_COLORS = {
  background: '#f8fafc',
  fog: '#f8fafc',
  moduleBody: '#ffffff',
  moduleEdge: '#e2e8f0',
  moduleText: '#0f172a',
  moduleTag: '#475569',
  moduleBorder: 'rgba(15, 23, 42, 0.14)',
  silver: '#64748b',
  navy: '#1e3a8a',
  navyGlow: '#2563eb',
  gridLine: '#e2e8f0',
  gridAccent: '#cbd5e1',
}

// EDIT: Batas ruangan (colliders tak terlihat) & parameter fisika micro-gravity
export const ZERO_G_PHYSICS = {
  gravity: [0, 0, 0],
  roomHalfWidth: 5.8,
  roomHalfHeight: 3.4,
  roomHalfDepth: 3.2,
  linearDamping: 0.45,
  angularDamping: 0.35,
  restitution: 0.82,
  clickImpulse: 4.5,
  pulseImpulse: 3.6,
}

// EDIT: Posisi kamera & OrbitControls di dalam Zero-G Lab
export const ZERO_G_CAMERA = {
  position: [0, 0.4, 9.2],
  fov: 46,
}
