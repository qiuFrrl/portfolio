export const LABS_DATA = {
  title: 'My Labs (BETA)',
  subtitle:
    'An experimental 3D space for upcoming robotics simulations, hardware prototypes, and interactive builds.',
  hint: 'Click the gate to enter',
  enterLabel: 'Enter Lab',
  returnLabel: 'Return to Portfolio',
  roomTitle: 'Zero-G Tech Lab',
  roomHint: 'Click Domore to change expression · Click modules to push · Drag to orbit',
  pulseLabel: 'Pulse',
}

// EDIT: Tambah atau ubah modul hardware/tech yang mengambang di Zero-G Tech Lab
export const ZERO_G_MODULES = [
  { id: 'esp32', label: 'ESP32', tag: 'MCU', position: [-2.6, 1.1, 0.3], size: [1.5, 0.72, 0.42], accent: 'navy' },
  { id: 'mpu6050', label: 'MPU6050', tag: 'IMU', position: [0.1, 1.5, -0.4], size: [1.45, 0.68, 0.4], accent: 'silver' },
  { id: 'servo', label: 'MG90S', tag: 'SERVO', position: [2.7, 0.9, 0.2], size: [1.38, 0.68, 0.42], accent: 'navy' },
  { id: 'oled', label: 'SH1106', tag: 'OLED', position: [-1.8, -0.9, 0.5], size: [1.42, 0.68, 0.38], accent: 'silver' },
  { id: 'espnow', label: 'ESP-NOW', tag: 'RF', position: [1.5, -1.1, -0.2], size: [1.52, 0.68, 0.4], accent: 'navy' },
  { id: 'cpp', label: 'C / C++', tag: 'CODE', position: [-0.2, -1.6, 0.9], size: [1.38, 0.64, 0.38], accent: 'silver' },
  { id: 'react', label: 'React', tag: 'WEB', position: [2.2, -0.1, -0.9], size: [1.32, 0.64, 0.38], accent: 'navy' },
  { id: 'firebase', label: 'Firebase', tag: 'DB', position: [-3.1, -0.2, -0.7], size: [1.46, 0.66, 0.38], accent: 'silver' },
]
