# Sistem Pelanggaran Siswa SMK YAPINKTEK

Dashboard interaktif untuk sistem poin pelanggaran siswa berbasis Simple Additive Weighting (SAW).

## Cara Install

### 1. Extract File ZIP
```bash
unzip sistem-pelanggaran-siswa.zip
cd sistem-pelanggaran-siswa
```

### 2. Install Dependencies
Menggunakan npm:
```bash
npm install
```

Atau menggunakan bun:
```bash
bun install
```

### 3. Setup Database (Opsional)
```bash
npx prisma generate
npx prisma db push
```

### 4. Jalankan Project
```bash
npm run dev
```
Buka browser di http://localhost:3000

## Login Credentials

| Role | Username | Password |
|------|----------|----------|
| Admin | admin | admin123 |
| Guru BK | guru | guru123 |
| Guru BK | guru_bk | guru123 |

## Struktur Project

```
├── src/
│   ├── app/
│   │   ├── page.tsx           # Halaman utama (router)
│   │   ├── layout.tsx         # Layout wrapper
│   │   └── globals.css        # Styling global
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx     # Header dengan logo & user menu
│   │   │   ├── Sidebar.tsx    # Navigasi sidebar
│   │   │   └── MainLayout.tsx # Layout wrapper
│   │   │
│   │   ├── pages/
│   │   │   ├── LoginPage.tsx         # Halaman login
│   │   │   ├── BerandaPage.tsx       # Dashboard utama
│   │   │   ├── KelolaSiswaPage.tsx   # Manajemen siswa
│   │   │   ├── KelolaKelasPage.tsx   # Manajemen kelas
│   │   │   ├── KelolaKriteriaPage.tsx# Manajemen kriteria
│   │   │   ├── KelolaPenggunaPage.tsx# Manajemen pengguna
│   │   │   ├── LaporanPage.tsx       # Laporan pelanggaran
│   │   │   ├── MonitoringPage.tsx    # Monitoring real-time
│   │   │   └── RingkasanPage.tsx     # Ringkasan pelanggaran
│   │   │
│   │   ├── modals/
│   │   │   ├── TambahSiswaModal.tsx    # Modal tambah siswa
│   │   │   ├── TambahKelasModal.tsx    # Modal tambah kelas
│   │   │   ├── TambahKriteriaModal.tsx # Modal tambah kriteria
│   │   │   └── TambahPenggunaModal.tsx # Modal tambah pengguna
│   │   │
│   │   ├── dashboard/
│   │   │   ├── MetricCard.tsx  # Kartu statistik
│   │   │   ├── Charts.tsx      # Grafik (Pie & Line)
│   │   │   └── Tables.tsx      # Tabel data
│   │   │
│   │   └── ui/                 # Komponen shadcn/ui
│   │
│   ├── store/
│   │   └── useAppStore.ts      # State management (Zustand)
│   │
│   ├── data/
│   │   └── sampleData.ts       # Data contoh (siswa, kelas, dll)
│   │
│   ├── lib/
│   │   ├── utils.ts            # Utility functions
│   │   └── db.ts               # Database connection
│   │
│   └── hooks/
│       ├── use-toast.ts        # Toast notifications
│       └── use-mobile.ts       # Mobile detection
│
├── public/
│   └── logo.svg                # Logo
│
├── prisma/
│   └── schema.prisma           # Database schema
│
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
└── eslint.config.mjs
```

## Cara Edit Data

### Mengubah Data Siswa/Kelas/Kriteria
Edit file `src/data/sampleData.ts`:

```typescript
// Tambah siswa baru
export const sampleStudents: Student[] = [
  {
    id: '1',
    nisn: '0051234567',
    name: 'Nama Siswa',
    classId: '1',
    className: 'X RPL',
    gender: 'L', // 'L' atau 'P'
    phone: '081234567890',
    photo: '/placeholder-student.png',
    violationPoints: 0,
    status: 'active'
  },
  // ... tambah data lainnya
];

// Tambah kriteria pelanggaran
export const sampleCriteria: Criteria[] = [
  {
    id: '1',
    name: 'Nama Pelanggaran',
    score: 10,
    category: 'Ringan' // 'Ringan', 'Sedang', atau 'Berat'
  },
  // ...
];
```

### Mengubah Warna Theme
Edit file `src/app/globals.css` untuk mengubah variabel warna.

### Menambah Halaman Baru
1. Buat file baru di `src/components/pages/NamaPage.tsx`
2. Import dan tambahkan di `src/app/page.tsx`
3. Tambahkan menu di `src/components/layout/Sidebar.tsx`
4. Update type di `src/store/useAppStore.ts`

### Menambah User Login Baru
Edit file `src/store/useAppStore.ts`, cari array `DEMO_USERS`:

```typescript
const DEMO_USERS: { username: string; password: string; user: AuthUser }[] = [
  { 
    username: 'admin', 
    password: 'admin123', 
    user: { id: '1', name: 'Admin Utama', username: 'admin', role: 'Admin' } 
  },
  // Tambah user baru di sini
  { 
    username: 'user_baru', 
    password: 'password123', 
    user: { id: '3', name: 'Nama User', username: 'user_baru', role: 'Guru' } 
  },
];
```

## Fitur

- ✅ Halaman Login dengan autentikasi
- ✅ Dashboard dengan statistik pelanggaran
- ✅ Manajemen data siswa, kelas, kriteria, pengguna
- ✅ Grafik distribusi dan tren pelanggaran
- ✅ Sistem scoring SAW (Simple Additive Weighting)
- ✅ Kategorisasi: Rendah (Hijau), Sedang (Kuning), Tinggi (Merah)
- ✅ Modal form untuk input data
- ✅ Responsive design
- ✅ Logout functionality

## Teknologi

- **Next.js 15** - Framework React
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Zustand** - State management
- **Recharts** - Charts/graphs
- **Lucide React** - Icons

## Scripts

```bash
npm run dev      # Jalankan development server
npm run build    # Build production
npm run lint     # Cek error code
```

## Lisensi

Project ini dibuat untuk keperluan pendidikan di SMK YAPINKTEK Kota Tangerang.
