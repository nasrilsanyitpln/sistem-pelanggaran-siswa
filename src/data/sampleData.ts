export interface Student {
  id: string;
  nisn: string;
  name: string;
  classId: string;
  className: string;
  gender: 'L' | 'P';
  phone: string;
  photo: string;
  violationPoints: number;
  status: 'active' | 'inactive';
}

export interface Class {
  id: string;
  name: string;
  grade: string;
  major: string;
  teacher: string;
  studentCount: number;
  capacity: number;
  status: 'Aktif' | 'Tidak Aktif';
}

export interface Criteria {
  id: string;
  name: string;
  score: number;
  category: 'Ringan' | 'Sedang' | 'Berat';
}

export interface User {
  id: string;
  name: string;
  username: string;
  role: 'Admin' | 'Guru';
  status: 'Aktif' | 'Nonaktif';
}

export interface Violation {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  date: string;
  type: string;
  score: number;
  category: 'Ringan' | 'Sedang' | 'Berat';
  status: 'Selesai' | 'Dalam Proses' | 'Menunggu';
}

export const sampleStudents: Student[] = [
  {
    id: '1',
    nisn: '0051234567',
    name: 'Ahmad Rizki Pratama',
    classId: '1',
    className: 'X TSM',
    gender: 'L',
    phone: '081234567890',
    photo: '/placeholder-student.png',
    violationPoints: 15,
    status: 'active'
  },
  {
    id: '2',
    nisn: '0051234568',
    name: 'Siti Nurhaliza',
    classId: '2',
    className: 'XI TKJ',
    gender: 'P',
    phone: '081234567891',
    photo: '/placeholder-student.png',
    violationPoints: 8,
    status: 'active'
  },
  {
    id: '3',
    nisn: '0051234569',
    name: 'Dewi Lestari',
    classId: '3',
    className: 'XII TL',
    gender: 'L',
    phone: '081234567892',
    photo: '/placeholder-student.png',
    violationPoints: 45,
    status: 'active'
  },
  {
    id: '4',
    nisn: '0051234570',
    name: 'Budi Santoso',
    classId: '4',
    className: 'X TKR',
    gender: 'P',
    phone: '081234567893',
    photo: '/placeholder-student.png',
    violationPoints: 22,
    status: 'active'
  },
  {
    id: '5',
    nisn: '0051234571',
    name: 'Fitri Handayani',
    classId: '5',
    className: 'XII TKJ',
    gender: 'L',
    phone: '081234567894',
    photo: '/placeholder-student.png',
    violationPoints: 65,
    status: 'active'
  },
  {
    id: '6',
    nisn: '0051234572',
    name: 'Eko Prasetyo',
    classId: '1',
    className: 'X TSM',
    gender: 'P',
    phone: '081234567895',
    photo: '/placeholder-student.png',
    violationPoints: 5,
    status: 'active'
  },
  {
    id: '7',
    nisn: '0051234573',
    name: 'Gunawan Wijaya',
    classId: '2',
    className: 'XI TKJ',
    gender: 'L',
    phone: '081234567896',
    photo: '/placeholder-student.png',
    violationPoints: 30,
    status: 'active'
  },
  {
    id: '8',
    nisn: '0051234574',
    name: 'Hesti Rahayu',
    classId: '3',
    className: 'XII TKJ',
    gender: 'P',
    phone: '081234567897',
    photo: '/placeholder-student.png',
    violationPoints: 12,
    status: 'active'
  },
  {
    id: '9',
    nisn: '0051234575',
    name: 'Irfan Hakim',
    classId: '4',
    className: 'X TSM',
    gender: 'L',
    phone: '081234567898',
    photo: '/placeholder-student.png',
    violationPoints: 28,
    status: 'active'
  },
  {
    id: '10',
    nisn: '0051234576',
    name: 'Julia Permata',
    classId: '5',
    className: 'XII TL',
    gender: 'P',
    phone: '081234567899',
    photo: '/placeholder-student.png',
    violationPoints: 18,
    status: 'active'
  }
];

export const sampleClasses: Class[] = [
  {
    id: '1',
    name: 'X TSM',
    grade: 'X',
    major: 'Teknik Sepeda Motor',
    teacher: 'Drs. Dwi Marsudi',
    studentCount: 36,
    capacity: 40,
    status: 'Aktif'
  },
  {
    id: '2',
    name: 'XI TKJ',
    grade: 'XI',
    major: 'Teknik Komputer dan Jaringan',
    teacher: 'Leli Novienti, S.Kom',
    studentCount: 32,
    capacity: 35,
    status: 'Aktif'
  },
  {
    id: '3',
    name: 'XII TKJ',
    grade: 'XII',
    major: 'Teknik Komputer dan Jaringan',
    teacher: 'Ario, S.Kom',
    studentCount: 28,
    capacity: 30,
    status: 'Aktif'
  },
  {
    id: '4',
    name: 'X TKR',
    grade: 'X',
    major: 'Teknik Kendaraan Ringan',
    teacher: 'Asep, S.Pd',
    studentCount: 35,
    capacity: 40,
    status: 'Aktif'
  },
  {
    id: '5',
    name: 'XII Teknik Industri',
    grade: 'XII',
    major: 'Teknik Industri Logsitik',
    teacher: 'Bapak Hendra Wijaya, ST',
    studentCount: 30,
    capacity: 35,
    status: 'Aktif'
  }
];

export const sampleCriteria: Criteria[] = [
  {
    id: '1',
    name: 'Terlambat Datang Ke Sekolah',
    score: 5,
    category: 'Ringan'
  },
  {
    id: '2',
    name: 'Tidak Memakai Seragam Lengkap',
    score: 10,
    category: 'Ringan'
  },
  {
    id: '3',
    name: 'Tidak Mengerjakan Tugas',
    score: 15,
    category: 'Sedang'
  },
  {
    id: '4',
    name: 'Membolos Saat Jam Pelajaran',
    score: 25,
    category: 'Sedang'
  },
  {
    id: '5',
    name: 'Berkelahi dengan Siswa Lain',
    score: 50,
    category: 'Berat'
  },
  {
    id: '6',
    name: 'Merokok di Lingkungan Sekolah',
    score: 75,
    category: 'Berat'
  },
  {
    id: '7',
    name: 'Membawa Senjata Tajam',
    score: 100,
    category: 'Berat'
  }
];

export const sampleUsers: User[] = [
  {
    id: '1',
    name: 'Admin Utama',
    username: 'admin',
    role: 'Admin',
    status: 'Aktif'
  },
  {
    id: '2',
    name: 'Guru BK',
    username: 'guru_bk',
    role: 'Guru',
    status: 'Aktif'
  },
  {
    id: '3',
    name: 'Ibu Hetty Wahyuni',
    username: 'hetty_wahyuni',
    role: 'Guru',
    status: 'Aktif'
  },
  {
    id: '4',
    name: 'Bapak Hadi Susilo',
    username: 'hadi_susilo',
    role: 'Guru',
    status: 'Nonaktif'
  }
];

export const sampleViolations: Violation[] = [
  {
    id: '1',
    studentId: '3',
    studentName: 'Budi Santoso',
    className: 'X TKR',
    date: '2024-01-15',
    type: 'Membolos Saat Jam Pelajaran',
    score: 25,
    category: 'Sedang',
    status: 'Selesai'
  },
  {
    id: '2',
    studentId: '5',
    studentName: 'Eko Prasetyo',
    className: 'X TSM',
    date: '2024-01-14',
    type: 'Merokok di Lingkungan Sekolah',
    score: 75,
    category: 'Berat',
    status: 'Dalam Proses'
  },
  {
    id: '3',
    studentId: '1',
    studentName: 'Ahmad Rizki Pratama',
    className: 'X TSM',
    date: '2024-01-13',
    type: 'Terlambat Datang Ke Sekolah',
    score: 5,
    category: 'Ringan',
    status: 'Selesai'
  },
  {
    id: '4',
    studentId: '7',
    studentName: 'Gunawan Wijaya',
    className: 'XI TKJ',
    date: '2024-01-12',
    type: 'Tidak Memakai Seragam Lengkap',
    score: 10,
    category: 'Ringan',
    status: 'Selesai'
  },
  {
    id: '5',
    studentId: '4',
    studentName: 'Dewi Lestari',
    className: 'XII TL',
    date: '2024-01-11',
    type: 'Tidak Mengerjakan Tugas',
    score: 15,
    category: 'Sedang',
    status: 'Menunggu'
  },
  {
    id: '6',
    studentId: '9',
    studentName: 'Irfan Hakim',
    className: 'X TSM',
    date: '2024-01-10',
    type: 'Berkelahi dengan Siswa Lain',
    score: 50,
    category: 'Berat',
    status: 'Dalam Proses'
  },
  {
    id: '7',
    studentId: '2',
    studentName: 'Siti Nurhaliza',
    className: 'XI TKJ',
    date: '2024-01-09',
    type: 'Terlambat Datang Ke Sekolah',
    score: 5,
    category: 'Ringan',
    status: 'Selesai'
  },
  {
    id: '8',
    studentId: '10',
    studentName: 'Julia Permata',
    className: 'XII TL',
    date: '2024-01-08',
    type: 'Tidak Memakai Seragam Lengkap',
    score: 10,
    category: 'Ringan',
    status: 'Selesai'
  }
];

export const monthlyViolationData = [
  { month: 'Agu', ringan: 45, sedang: 30, berat: 8 },
  { month: 'Sep', ringan: 52, sedang: 35, berat: 10 },
  { month: 'Okt', ringan: 48, sedang: 28, berat: 12 },
  { month: 'Nov', ringan: 60, sedang: 40, berat: 15 },
  { month: 'Des', ringan: 55, sedang: 38, berat: 11 },
  { month: 'Jan', ringan: 42, sedang: 25, berat: 9 }
];

export const classDistributionData = [
  { name: 'X TSM', value: 65, color: '#2563EB' },
  { name: 'XI TKJ', value: 45, color: '#10B981' },
  { name: 'XII TKJ', value: 55, color: '#F59E0B' },
  { name: 'X TKR', value: 40, color: '#EF4444' },
  { name: 'XII TL', value: 35, color: '#8B5CF6' }
];

export const summaryStats = {
  totalSiswa: 315,
  rendah: 120,
  sedang: 80,
  tinggi: 25,
  rendahPercent: 38,
  sedangPercent: 25,
  tinggiPercent: 8
};

export const reportStats = {
  totalPelanggaran: 5327,
  ringan: 3001,
  sedang: 2005,
  berat: 321
};

export const monitoringStats = {
  ringan: 1240,
  sedang: 820,
  berat: 245,
  total: 2305
};
