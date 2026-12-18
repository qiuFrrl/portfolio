import drone from '@/assets/images/Drone.jpg'
import domore from '@/assets/images/Domore.jpg'
import quadruped from '@/assets/images/quadRuped.jpeg'
import nemubarang from '@/assets/images/Nemubarang.png'
import domoreweb from '@/assets/images/WebDomore.png'

export const PROJECTS_SECTION_DATA = {
  title: 'Projects',
  subtitle:
    'Selected systems across web platforms and robotics. Select any project to inspect specifications.',
}

/**
 * Tambah proyek baru cukup dengan menambahkan 1 objek ke array PROJECTS di bawah.
 * Isi field `image` dengan link gambar nanti (kosongkan '' jika belum ada).
 */
export const PROJECTS = [
  {
    id: 'gesture-control-drone',
    name: 'Gesture Control Drone',
    summary:
      'A drone controlled by hand gestures.',
    description:
      'A DIY gesture-controlled quadcopter project exploring alternative approaches to drone control. Built around an ESP32 and MPU6050, the system aims to translate hand gestures into flight commands through a custom wireless controller. Currently under development, with a focus on flight stabilization, sensor integration, and gesture-based control.',

    image: drone, 
    category: 'Robotics',
    specs: [
      { label: 'Flight Controller', value: 'ESP32 DevKit V1' },
      { label: 'Sensors', value: 'MPU6050 (6-Axis IMU)' },
      { label: 'Control', value: 'Wireless Gesture Control (ESP-NOW)' },
    ],
    techStack: ['C++', 'ESP32', 'ESP-NOW'],
    demoUrl: '',
    githubUrl: 'https://github.com/qiuFrrl/QuadcopterF450',
  },
  {
    id: 'domore',
    name: 'Domore',
    summary:
      'Desktop Companion reference from Dasai Mochi',
    description:
      'A compact ESP32-C3 desktop companion featuring an animated OLED interface, touch-based interaction, and Wi-Fi connectivity. Designed to be ur friend and simple interactions into a small embedded device.',
    image: domore,
    category: 'Robotics',
    specs: [
      { label: 'Microcontroller', value: 'ESP32-C3 SuperMini' },
      { label: 'Display', value: '1.3" SH1106 OLED' },
      { label: 'Connectivity', value: 'Wi-Fi (2.4 GHz)' },
    ],
    techStack: ['C', 'C++', 'Firebase'],
    demoUrl: '',
    githubUrl: 'https://github.com/qiuFrrl/Domore',
  },
  {
    id: '8dof-quadruped',
    name: 'QuadRuped (SOON)',
    summary:
      'SOON',
    description:
      'SOON',
    image: quadruped, 
    category: 'Robotics',
    specs: [
      { label: 'Actuators', value: '8× MG90S Servo Motors' },
      { label: 'Degrees of Freedom', value: '8 DOF' },
    ],
    techStack: ['C++'],
    demoUrl: '',
    githubUrl: '',
  },
   {
    id: 'nemubarang',
    name: 'Nemu Barang',
    summary:
      'Lost and Found website',
    description:
      'This website is a platform for finding lost and found items. In this website, users can post lost and found items, and other users can help find them.',
    image: nemubarang, 
    category: 'Web',
    specs: [
      { label: 'Frontend', value: 'React + Tailwind CSS' },
      { label: 'Backend', value: 'Supabase' },
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Deployment', value: 'Vercel' },
    ],
    techStack: ['React', 'Tailwind CSS', 'Supabase'],
    demoUrl: 'https://nemubarang.vercel.app',
    githubUrl: 'https://github.com/qiuFrrl/nemubarang',
  },
  { 
    id: 'domoreweb',
    name: 'Domore Web',
    summary:
      'A website for Domore',
    description:
      'A website for Domore, send ur wifi and password and etc',
    image: domoreweb,
    category: 'Web',
    specs: [
      { label: 'Frontend', value: 'React + Tailwind CSS' },
      { label: 'Backend', value: 'Firebase' },
      { label: 'Database', value: 'NoSQL' },
      { label: 'Deployment', value: 'Vercel' },
    ],
    techStack: ['React', 'Tailwind CSS', 'Firebase'],
    demoUrl: 'https://domoredesk.vercel.app',
    githubUrl: 'https://github.com/qiuFrrl/DomoreWeb',
  }, 
]
