# Dokumentasi Penggunaan AI

Dokumen ini merangkum proses pembuatan web portofolio (*Web & Robotics Engineering*) menggunakan bantuan AI Agent secara bertahap, mulai dari perancangan sistem desain hingga finalisasi dan perbaikan bug.

---

## 1. Skill Agent yang Digunakan

Selama pengembangan proyek ini, AI Agent menggunakan dua skill utama dari `.agents/skills/`:

1. **`frontend-design`** (`.agents/skills/frontend-design/SKILL.md`)
   - Menetapkan arah visual yang terinspirasi dari **dji.com** (*precision industrial minimalism*: dominan gelap, ruang negatif luas, hero fullscreen, dan gerak yang terkendali).
   - Memilih pasangan tipografi **Space Grotesk** (display/heading) dan **Inter** (body/UI) serta menghindari dekorasi berlebihan atau pola tampilan generik.

2. **`ui-ux-pro-max`** (`.agents/skills/ui-ux-pro-max/SKILL.md`)
   - Menjalankan pencarian sistem desain (`scripts/search.py`) untuk referensi gaya minimalis (*Minimalism & Swiss Style*) dan pairing tipografi.
   - Menerapkan standar UX & aksesibilitas: dukungan `prefers-reduced-motion`, fokus keyboard (`:focus-visible`), target sentuh minimal `44×44px` pada tombol navigasi/kontrol, HTML semantik, dan kontras teks yang jelas di mode gelap.

---

## 2. Aturan Arsitektur yang Diterapkan

Seluruh kode dibangun mengikuti aturan berikut:
- **Satu file = satu tanggung jawab** (ringkas dan mudah dibaca).
- **Satu komponen per file** dengan penamaan `PascalCase`.
- **Section hanya merakit sub-komponen kecil** (`src/sections/`).
- **Pemisahan data**: seluruh teks, profil, daftar proyek, tech stack, dan kontak disimpan di `src/data/` tanpa hardcode di komponen.
- **Pemisahan logika**: logika scroll, `IntersectionObserver`, media query, scroll lock, dan animasi marquee dipisah ke custom hooks di `src/hooks/`.
- **Konstanta animasi terpusat** di `src/constants/` (`transitions.js` & `variants.js`).
- **Barrel export (`index.js`)** di setiap folder dan **absolute import (`@/*`)**.

---

## 3. Ringkasan Percakapan & Tahapan Pengembangan

### Tahap 0 — Perencanaan & Design System
- **Klarifikasi kebutuhan**:
  - Bahasa konten ditetapkan menggunakan **Bahasa Inggris**.
  - Palet warna: **Pure Obsidian (`#000000`)**, **Deep Carbon (`#0A0C10`)**, **Monochrome Silver (`#E4E4E7`)**, dan aksen **Navy Blue (`#1E3A8A` / `#2563EB`)**.
  - Interaksi kartu proyek: membuka **Modal Detail** (spesifikasi, tech stack, link demo opsional, dan GitHub).
  - Field tahun pengerjaan pada proyek dihapus, dan slot gambar disiapkan kosong terlebih dahulu agar mudah diisi link/aset gambar sendiri.
- Menyusun pohon folder lengkap beserta tanggung jawab setiap file sebelum menulis kode.

### Tahap 1 — Setup Dasar
- Mengonfigurasi absolute import `@/*` di `jsconfig.json` dan `vite.config.js`.
- Memasang Google Fonts (`Space Grotesk` & `Inter`) di `index.html` dan token tema di `src/styles/tokens.css` & `base.css`.
- Membuat custom hooks (`useScrollPosition`, `useActiveSection`, `useMediaQuery` berbasis `useSyncExternalStore`, `useBodyScrollLock`) dan komponen UI dasar (`Container`, `SectionHeading`, `Button`, `Badge`, `Reveal`).

### Tahap 2 — Layout & Hero Section
- Membangun `Navbar` (transparan di atas, glassmorphic saat di-scroll), `NavLinks`, `MobileMenu`, `Footer`, dan `HeroSection` fullscreen dengan scroll cue.
- **Revisi**: Menghapus logo/ikon brand pada header sehingga hanya menampilkan teks brand minimalis.

### Tahap 3 — Profile Section
- Membangun `ProfileSection` dengan `ProfileBio` dan slot foto profil.
- **Revisi**: Menghapus 2 kartu fokus bidang agar lebih ringkas, menambahkan field `name` pada `src/data/profile.js`, dan menempatkan bingkai foto profil bulat kecil (`ProfileAvatar`) di pojok kanan atas section.

### Tahap 4 — Projects Section
- Membangun `src/data/projects.js` sehingga penambahan proyek baru cukup dengan menambah 1 objek ke array `PROJECTS`.
- Membangun `ProjectCard`, `ProjectModal`, dan `ProjectSpecs` (mengganti ikon `Github` yang tidak tersedia di `lucide-react` versi terpasang menjadi `GitBranch`).
- **Revisi 1 (Marquee)**: Mengubah tata letak kartu proyek menjadi **marquee horizontal** yang bergerak pelan dan looping tanpa putus, dipisahkan ke hook generik `useMarquee` (`src/hooks/useMarquee.js`) dan komponen reusable `Marquee` (`src/components/ui/Marquee.jsx`) dengan:
  - Efek fade di tepi kiri & kanan (`mask-image`).
  - Pause otomatis saat hover (desktop) atau sentuh (mobile).
  - Dukungan drag/swipe manual lalu lanjut auto-scroll.
  - Tombol kontrol langkah `<` dan `>`.
- **Revisi 2**: Menghapus filter kategori proyek (`All`, `Web`, dll) agar langsung menampilkan seluruh proyek dari array.

### Tahap 5 — Tech Stack Section
- **Revisi**: Mengubah section *Skills* menjadi **Tech Stack** tanpa kotak card (`SkillGroup` & `SkillItem` berbentuk pill berikon `lucide-react`).
- Mengisi daftar teknologi sesuai stack yang digunakan: `C++`, `C`, `Python`, `JavaScript`, `HTML`, `CSS`, `React`, `Tailwind CSS`, `Node.js`, `MySQL`, `Supabase`, `ESP32`, `Arduino`, `PlatformIO`, `Git`, `GitHub`, dan `VS Code`.

### Tahap 6 — Contact Section & Finalisasi
- **Revisi**: Menyederhanakan section kontak agar tidak menggunakan card besar; menampilkan status ketersediaan, lokasi, serta daftar tautan teks sederhana (`ContactLinks.jsx`) dengan `href` untuk Email (`mailto:`), GitHub, LinkedIn, dan Instagram.
- Menghapus tombol CTA *Get in Touch* di `Navbar` dan `MobileMenu`.

### Perbaikan Bug Warna Deskripsi Modal (`text-base` vs `--color-base`)
- **Masalah**: Teks deskripsi di `ProjectModal` tampak hitam di atas latar gelap saat dilihat di browser.
- **Penyebab**: Token `--color-base: var(--bg-base)` (`#000000`) di `src/styles/tokens.css` otomatis menghasilkan utility warna `text-base` di Tailwind CSS v4, sehingga menimpa utility ukuran font `text-base` / `sm:text-base` menjadi `color: #000000`.
- **Solusi**: Mengganti nama token `--color-base` menjadi `--color-obsidian` di seluruh komponen terkait, serta menggunakan warna `text-silver` (`#E4E4E7`) untuk deskripsi di `ProjectModal.jsx`.

### Penambahan Drone 3D di Hero Section (`HeroDrone`)
- **Teknologi**: `@react-three/fiber`, `@react-three/drei`, dan `three` yang di-lazy-load di `src/sections/HeroSection.jsx` tanpa mengubah layout atau komponen lain.
- **Arsitektur**:
  - `src/constants/heroDrone.js`: Konfigurasi path model (`/models/drone.glb`), warna tema (Obsidian, Silver, Navy Blue), kecepatan idle/lerp, dan lintasan terbang.
  - `src/hooks/useHeroScrollProgress.js`: Menghitung progres scroll `clamp(window.scrollY / heroHeight, 0, 1)` dan status `isActive` (`p < 1`).
  - `src/utils/droneAnimation.js`: Mengatur lerp halus animasi idle (melayang pelan) dan lintasan terbang saat scroll.
  - `src/components/hero/` (`HeroDrone.jsx`, `DroneScene.jsx`, `GltfDrone.jsx`, `PrimitiveDrone.jsx`): `<Canvas>` `fixed`, transparan, `pointer-events-none`, di antara background dan teks Hero (`z-[5]`), dengan fallback quadcopter prosedural jika `/public/models/drone.glb` belum ada.
- **Performa & Aksesibilitas**:
  - Unmount `<Canvas>` saat `p >= 1` agar tidak membebani GPU di luar Hero.
  - Mendukung `prefers-reduced-motion` (drone tampil statis tanpa rotasi/gerak).
- **Revisi 1**: Menghapus animasi pecah komponen (*explode*) dan menggantinya dengan lintasan **terbang menjauh ke kejauhan sambil berbelok/miring (*banking*) dari kiri ke kanan** saat halaman di-scroll.
- **Revisi 2 (Interaksi Modal Proyek Drone & Perbaikan Bug)**:
  - Memperbaiki bug klik terhalang dengan menerapkan `pointerEvents: 'none'` pada `<Canvas>` dan `gl.domElement`.
  - Memperbaiki bug web sempat membeku saat animasi dimulai dengan mempertahankan `<Canvas>` tetap terpasang menggunakan `frameloop={isVisible ? 'always' : 'never'}` dan `visibility: hidden` (menghentikan render frame GPU saat idle di luar Hero tanpa re-create WebGL context).

### Audit, Brand Name & Reorganisasi Komponen 3D
- **Audit web**: Mengevaluasi bug kecil (`from-base` yang belum diganti di `HeroSection.jsx`, meta title, ukuran gambar `Nemubarang.png`, serta konsistensi copywriting).
- **Identitas Brand**: Mengubah `BRAND_NAME` di `src/data/navigation.js` dan `<title>` di `index.html` dari `Portfolio` menjadi **`Farrel`**.
- **Folder `src/3d-component/`**: Memindahkan seluruh komponen 3D dari `src/components/hero/` ke folder terpusat `src/3d-component/` (dengan subfolder `drone/`, `3d-door/`, dan `3d-world/`) agar mudah menambah model/scene 3D baru ke depannya.

### Section `My Labs` (`3d-door` & `3d-world`)
- **Lokasi**: Ditambahkan tepat di bawah `ProjectsSection` (`src/sections/LabsSection.jsx`) dengan teks terpisah di `src/data/labs.js` dan konfigurasi di `src/constants/labsPortal.js`.
- **Evolusi & Revisi Desain**:
  1. **Versi awal**: Gerbang cahaya putih monolitik di dalam `src/3d-component/3d-world/`.
  2. **Referensi gerbang lengkung**: Sempat dibuat menyerupai referensi gerbang langit penuh (langit biru, pilar, jembatan, emas).
  3. **Pemisahan `3d-door` & penyederhanaan tema**: Nuansa celestial penuh dihapus; hanya siluet lengkung berukirnya yang diadaptasi ke folder baru **`src/3d-component/3d-door/`** (`ArchDoorFrame.jsx`, `DoorLeaves.jsx`, `DoorGate.jsx`) dengan `ExtrudeGeometry` dan dua daun pintu berengsel yang terbuka ke cahaya putih.
  4. **Pintu Krem Elegan & Alam Semesta Kosmik**:
     - Warna pintu diubah ke krem gading matte (`#d8cfc0` / `#e6dfd3`) dengan trim champagne (`#b8a484`).
     - Menambahkan **`CelestialPath.jsx`** (jalanan batu slate gelap dengan lis krem tipis dan pelataran segi delapan yang kalem, tidak norak).
     - Menambahkan **`Starfield.jsx`** (3 lapisan bintang berbasis sprite radial glow `CanvasTexture` yang berkilau lembut dengan `fog={false}`) dan **`NebulaBackdrop.jsx`** (pita *Milky Way* diagonal dan awan nebula tipis bernuansa sapphire, indigo, slate mist, serta sentuhan champagne hangat).
  5. **Transisi Fullscreen**: Saat pintu atau tombol **Enter Lab** ditekan, `<Canvas>` melebar **fullscreen (`fixed inset-0`)**, pintu terbuka, layar memudar putih, lalu masuk ke tampilan fullscreen **Under Development** (dengan `useBodyScrollLock` dan dukungan tombol `Esc` / **Return to Portfolio**).
- **Performa & Aksesibilitas**: `IntersectionObserver` pada `LabsWorld.jsx` otomatis mematikan render (`frameloop="never"`) saat section berada di luar layar, lazy-loaded via `React.lazy`, dan menghormati `prefers-reduced-motion`.

---

## 4. Verifikasi Kualitas

Setiap tahap dan revisi diverifikasi menggunakan perintah berikut hingga lolos tanpa error:
- `npm run build` (Vite production build)
- `npm run lint` (ESLint check)
