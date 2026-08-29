# ALL PRESET AM AZRYL

> Website katalog dan kumpulan preset Alight Motion (AM) modern bertema futuristik cyber-terminal dengan link download format 5MB & XML, video review, panel admin terproteksi, autentikasi aman, popup Saluran WhatsApp, dan promo AM Premium 500P.

---

## ⚡ Fitur Utama

1. **User Authentication & Authorization**:
   - Register & Login hanya dengan **Username** dan **Password** (tanpa data nomor HP berlebih).
   - Password dienkripsi dengan algoritma kriptografis **SHA-256 with Salt** (tidak pernah disimpan dalam plain text).
   - Role-based Access Control (**Admin** vs **User**).
   - Session login otomatis tersimpan di browser.

2. **Katalog Preset Alight Motion**:
   - Tampilan Card futuristik dengan icon resmi Alight Motion, badge "PRESET", dan spesifikasi `5MB • XML`.
   - Tombol **Lihat Video** (membuka Video Review Modal responsif YouTube/TikTok/Direct MP4).
   - Tombol **Download 5MB** (link project Alight Link langsung dengan efek selebrasi confetti).
   - Tombol **Download XML** (link file XML Google Drive/MediaFire).
   - Indikator live total unduhan dan kategori preset.

3. **Pencarian Realtime & Filter**:
   - Instant search bar tanpa reload halaman.
   - Filter Kategori: *Jedag Jedug, Velocity, 3D Smooth, Typography, Aesthetic, Color Grading, Transitions*.
   - Filter urutan: *Terpopuler, Terbaru, Paling Banyak Didownload*.
   - State ramah: *"Preset tidak ditemukan."* dengan tombol reset & request.

4. **Protected Admin Dashboard (`/admin` atau `#admin`)**:
   - Proteksi route berbasis role admin asli.
   - Statistik dashboard: Total Preset, Total User, Total Download, Total Video.
   - **Form Tambah Preset**: Nama, Deskripsi, Video URL, Link 5MB, Link XML, Thumbnail Cover, Kategori, Status Publish.
   - **Kelola Preset**: Edit data preset, hapus preset dengan modal konfirmasi, publish/unpublish.
   - **Kelola Pengguna**: Promosi/demosi user menjadi admin.

5. **WhatsApp Channel Popup**:
   - Popup promosi saluran WhatsApp AZRYL muncul otomatis beberapa detik setelah kunjungan.
   - Menyimpan status dismiss di `localStorage` agar tidak mengganggu pengguna berulang kali.
   - Tombol cepat **JOIN CHANNEL**.

6. **Promosi AM Premium Cuma 500P**:
   - Banner eksklusif dengan aksen neon border glowing.
   - Akses cepat untuk order via WhatsApp Admin AZRYL.

---

## 🔑 Akun Demo Bawaan

| Role | Username | Password | Keterangan |
|------|----------|----------|------------|
| **Super Admin** | `azryl` | `azryl123` | Akses penuh Admin Panel & kelola preset |
| **Admin Backup** | `admin` | `admin123` | Akses penuh Admin Panel |
| **User Biasa** | `editor_am` | `editor123` | Akses user biasa & unduh preset |

---

## 🛠️ Struktur Project

```
├── index.html                  # Entry point HTML dengan font & SEO
├── metadata.json               # Metadata aplikasi
├── package.json                # Dependencies & scripts
├── firestore.rules             # Security rules Firestore
├── src/
│   ├── main.tsx                # React root mount
│   ├── App.tsx                 # Main layout, routing, modal orchestrator
│   ├── index.css               # Tailwind CSS & futuristic terminal theme
│   ├── types/
│   │   └── index.ts            # TypeScript interface definitions
│   ├── services/
│   │   ├── firebase.ts         # Firebase & Firestore config
│   │   ├── authService.ts      # Authentication & SHA-256 security
│   │   └── presetService.ts    # Preset CRUD & download counters
│   └── components/
│       ├── AlightMotionLogo.tsx # Custom SVG logo Alight Motion
│       ├── Navbar.tsx           # Futuristic HUD Navigation Bar
│       ├── HeroSection.tsx      # Terminal Hero section
│       ├── SearchAndFilter.tsx  # Search & Category pills
│       ├── PresetCard.tsx       # Preset item card dengan 3 tombol
│       ├── VideoModal.tsx       # Video preview modal player
│       ├── WhatsAppPopup.tsx    # Saluran WhatsApp modal popup
│       ├── PremiumPromoCard.tsx # Banner promo AM Premium 500P
│       ├── AuthModals.tsx       # Login & Register modal terminal
│       ├── AdminPanel.tsx       # Full protected Admin dashboard
│       └── Footer.tsx           # Legal disclaimer & footer
└── README.md
```

---

## 🚀 Menjalankan Secara Lokal

1. Install dependensi:
   ```bash
   npm install
   ```

2. Jalankan development server:
   ```bash
   npm run dev
   ```

3. Build untuk produksi:
   ```bash
   npm run build
   ```

---

## 🔒 Keamanan Database (Firestore Security Rules)

File `firestore.rules` sudah disediakan untuk memastikan:
- User publik hanya dapat membaca preset yang berstatus `published: true`.
- Hanya user dengan role `admin` di database yang dapat menambah, mengubah, atau menghapus preset.
- Password user tidak pernah disimpan dalam plain text.

---

© 2026 **ALL PRESET AM AZRYL** — Dibuat untuk Komunitas Kreator Alight Motion Indonesia.
