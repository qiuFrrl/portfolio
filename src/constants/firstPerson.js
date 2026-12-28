// EDIT: Pengaturan kamera, gerak, head bob, dan interaksi mode First Person
export const FP_CONFIG = {
  eyeHeight: 1.62,
  walkSpeed: 4.2,
  spawnPosition: [0, 0, 5.2],
  // Batas sudut pandang atas-bawah (radian) agar kamera mentok halus tanpa terbalik
  minPolarAngle: 0.08,
  maxPolarAngle: Math.PI - 0.08,
  maxPitch: Math.PI / 2 - 0.08,
  // Fisika lompat (Space)
  jumpVelocity: 5.4,
  gravity: 15,
  // Head bob halus saat berjalan
  headBobFreq: 9.2,
  headBobAmp: 0.042,
  // Sensitivitas geser layar kanan di HP (radian per piksel)
  touchLookSensitivity: 0.0048,
  // Jarak maksimal interaksi (E) ke stasiun
  interactDistance: 4.8,
  // Radius tabrakan (bidang datar XZ) supaya karakter tidak tembus Domore
  playerRadius: 0.42,
  domoreRadius: 0.34,
  // Batas area jalan di ruangan putih tak terbatas
  roomHalfBound: 18,
}
