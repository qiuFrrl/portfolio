export const PROJECTS_SECTION_DATA = {
  title: 'Projects',
  subtitle:
    'Selected systems across web platforms and autonomous robotics. Select any project to inspect specifications.',
}

/**
 * Tambah proyek baru cukup dengan menambahkan 1 objek ke array PROJECTS di bawah.
 * Isi field `image` dengan link gambar nanti (kosongkan '' jika belum ada).
 */
export const PROJECTS = [
  {
    id: 'autonomous-rover-nav',
    name: 'Autonomous Rover Navigation',
    summary:
      'ROS2-based differential drive rover with LiDAR SLAM and real-time obstacle avoidance.',
    description:
      'An autonomous ground vehicle engineered for indoor mapping and waypoint navigation. Combines 2D LiDAR SLAM, IMU odometry fusion, and a custom web telemetry bridge for live mission monitoring.',
    image: '', // TARUH LINK GAMBAR PROYEK DI SINI
    category: 'Robotics',
    specs: [
      { label: 'Middleware', value: 'ROS2 Humble' },
      { label: 'Compute', value: 'Jetson Orin Nano + ESP32' },
      { label: 'Sensors', value: '2D RPLiDAR, 9-DOF IMU' },
    ],
    techStack: ['ROS2', 'C++', 'Python', 'ESP32', 'WebSockets'],
    demoUrl: '',
    githubUrl: 'https://github.com/username/autonomous-rover-nav',
  },
  {
    id: 'telemetry-ground-station',
    name: 'Telemetry Ground Station',
    summary:
      'Low-latency web dashboard for live drone and rover telemetry, attitude, and mission control.',
    description:
      'A browser-based ground control interface built for field robotics operators. Streams real-time attitude, battery health, and GPS waypoints over WebSockets with dark-room contrast optimization.',
    image: '', // TARUH LINK GAMBAR PROYEK DI SINI
    category: 'Web',
    specs: [
      { label: 'Latency', value: '< 45ms WebSocket stream' },
      { label: 'Architecture', value: 'React + Canvas HUD' },
      { label: 'Protocol', value: 'MAVLink / JSON Bridge' },
    ],
    techStack: ['React', 'Tailwind CSS', 'WebSockets', 'Node.js'],
    demoUrl: 'https://example.com/telemetry-demo',
    githubUrl: 'https://github.com/username/telemetry-ground-station',
  },
  {
    id: 'vision-arm-controller',
    name: '6-DOF Vision Arm Controller',
    summary:
      'Inverse kinematics pipeline and stereo camera pick-and-place system for a 6-axis robotic arm.',
    description:
      'Integrates OpenCV object pose estimation with an analytical inverse kinematics solver to guide a 6-DOF desktop manipulator in real time.',
    image: '', // TARUH LINK GAMBAR PROYEK DI SINI
    category: 'Robotics',
    specs: [
      { label: 'Degrees of Freedom', value: '6-Axis Serial Bus' },
      { label: 'Vision', value: 'OpenCV Pose Estimation' },
      { label: 'Control Loop', value: '100 Hz Kinematics' },
    ],
    techStack: ['Python', 'OpenCV', 'C++', 'STM32', 'React'],
    demoUrl: '',
    githubUrl: 'https://github.com/username/vision-arm-controller',
  },
]
