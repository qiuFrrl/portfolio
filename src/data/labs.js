export const LABS_DATA = {
  title: 'My Labs (BETA)',
  subtitle:
    'An experimental 3D space for upcoming robotics simulations, hardware prototypes, and interactive builds.',
  hint: 'Click the gate to enter',
  enterLabel: 'Enter Lab',
  returnLabel: 'Return to Portfolio',
  roomTitle: 'Explore Labs',
  desktopHint: 'Click screen to look · WASD to move · Space to jump · E to interact · Esc to release',
  lockHint: 'Click anywhere to look around',
  interactPrompt: 'Press E to interact',
  mobileInteractLabel: 'Interact',
  headBobOn: 'Head Bob: On',
  headBobOff: 'Head Bob: Off',
  rotateTitle: 'Rotate Your Phone',
  rotateMessage: 'Use landscape mode for the best first-person lab experience.',
}

// EDIT: Daftar stasiun interaktif di dalam ruangan (nanti tinggal tambah/ubah untuk stasiun proyek)
export const LAB_STATIONS = [
  {
    id: 'domore',
    title: 'Domore',
    category: 'Companion Prototype',
    description:
      'A compact ESP32-C3 desktop companion inspired by Dasai Mochi. In a future update, Domore will guide you across interactive project stations inside this lab.',
    status: 'Placeholder — station details coming soon.',
  },
]
