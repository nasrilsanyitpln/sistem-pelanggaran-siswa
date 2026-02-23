import { create } from 'zustand';
import { 
  Student, 
  Class, 
  Criteria, 
  User, 
  Violation,
  sampleStudents,
  sampleClasses,
  sampleCriteria,
  sampleUsers,
  sampleViolations
} from '@/data/sampleData';

export type PageType = 
  | 'beranda' 
  | 'data-siswa' 
  | 'data-kelas' 
  | 'data-kriteria' 
  | 'data-pengguna' 
  | 'ringkasan' 
  | 'laporan' 
  | 'monitoring';

interface ModalState {
  tambahSiswa: boolean;
  tambahKelas: boolean;
  tambahKriteria: boolean;
  tambahPengguna: boolean;
  editSiswa: string | null;
  editKelas: string | null;
  editKriteria: string | null;
  editPengguna: string | null;
  detailPelanggaran: string | null;
}

interface AuthUser {
  id: string;
  name: string;
  username: string;
  role: 'Admin' | 'Guru';
}

interface AppState {
  // Authentication
  isAuthenticated: boolean;
  authUser: AuthUser | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  
  // Navigation
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
  
  // Data
  students: Student[];
  classes: Class[];
  criteria: Criteria[];
  users: User[];
  violations: Violation[];
  
  // Modal State
  modals: ModalState;
  openModal: (modal: keyof ModalState, id?: string | null) => void;
  closeModal: (modal: keyof ModalState) => void;
  
  // CRUD Operations
  addStudent: (student: Omit<Student, 'id'>) => void;
  updateStudent: (id: string, student: Partial<Student>) => void;
  deleteStudent: (id: string) => void;
  
  addClass: (cls: Omit<Class, 'id'>) => void;
  updateClass: (id: string, cls: Partial<Class>) => void;
  deleteClass: (id: string) => void;
  
  addCriteria: (criteria: Omit<Criteria, 'id'>) => void;
  updateCriteria: (id: string, criteria: Partial<Criteria>) => void;
  deleteCriteria: (id: string) => void;
  
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (id: string, user: Partial<User>) => void;
  deleteUser: (id: string) => void;
  
  addViolation: (violation: Omit<Violation, 'id'>) => void;
  updateViolation: (id: string, violation: Partial<Violation>) => void;
  deleteViolation: (id: string) => void;
}

// Demo credentials
const DEMO_USERS: { username: string; password: string; user: AuthUser }[] = [
  { 
    username: 'admin', 
    password: 'admin123', 
    user: { id: '1', name: 'Admin Utama', username: 'admin', role: 'Admin' } 
  },
  { 
    username: 'guru', 
    password: 'guru123', 
    user: { id: '2', name: 'Guru BK', username: 'guru', role: 'Guru' } 
  },
  { 
    username: 'guru_bk', 
    password: 'guru123', 
    user: { id: '2', name: 'Guru BK', username: 'guru_bk', role: 'Guru' } 
  },
];

export const useAppStore = create<AppState>((set) => ({
  // Authentication
  isAuthenticated: false,
  authUser: null,
  
  login: (username, password) => {
    const found = DEMO_USERS.find(
      u => u.username === username && u.password === password
    );
    if (found) {
      set({ isAuthenticated: true, authUser: found.user });
      return true;
    }
    return false;
  },
  
  logout: () => set({ isAuthenticated: false, authUser: null, currentPage: 'beranda' }),
  
  // Navigation
  currentPage: 'beranda',
  setCurrentPage: (page) => set({ currentPage: page }),
  
  // Data
  students: sampleStudents,
  classes: sampleClasses,
  criteria: sampleCriteria,
  users: sampleUsers,
  violations: sampleViolations,
  
  // Modal State
  modals: {
    tambahSiswa: false,
    tambahKelas: false,
    tambahKriteria: false,
    tambahPengguna: false,
    editSiswa: null,
    editKelas: null,
    editKriteria: null,
    editPengguna: null,
    detailPelanggaran: null
  },
  
  openModal: (modal, id = null) => set((state) => ({
    modals: { ...state.modals, [modal]: id || true }
  })),
  
  closeModal: (modal) => set((state) => ({
    modals: { ...state.modals, [modal]: modal.startsWith('edit') ? null : false }
  })),
  
  // CRUD Operations
  addStudent: (student) => set((state) => ({
    students: [...state.students, { ...student, id: Date.now().toString() }]
  })),
  
  updateStudent: (id, student) => set((state) => ({
    students: state.students.map((s) => s.id === id ? { ...s, ...student } : s)
  })),
  
  deleteStudent: (id) => set((state) => ({
    students: state.students.filter((s) => s.id !== id)
  })),
  
  addClass: (cls) => set((state) => ({
    classes: [...state.classes, { ...cls, id: Date.now().toString() }]
  })),
  
  updateClass: (id, cls) => set((state) => ({
    classes: state.classes.map((c) => c.id === id ? { ...c, ...cls } : c)
  })),
  
  deleteClass: (id) => set((state) => ({
    classes: state.classes.filter((c) => c.id !== id)
  })),
  
  addCriteria: (criteria) => set((state) => ({
    criteria: [...state.criteria, { ...criteria, id: Date.now().toString() }]
  })),
  
  updateCriteria: (id, criteria) => set((state) => ({
    criteria: state.criteria.map((c) => c.id === id ? { ...c, ...criteria } : c)
  })),
  
  deleteCriteria: (id) => set((state) => ({
    criteria: state.criteria.filter((c) => c.id !== id)
  })),
  
  addUser: (user) => set((state) => ({
    users: [...state.users, { ...user, id: Date.now().toString() }]
  })),
  
  updateUser: (id, user) => set((state) => ({
    users: state.users.map((u) => u.id === id ? { ...u, ...user } : u)
  })),
  
  deleteUser: (id) => set((state) => ({
    users: state.users.filter((u) => u.id !== id)
  })),
  
  addViolation: (violation) => set((state) => ({
    violations: [...state.violations, { ...violation, id: Date.now().toString() }]
  })),
  
  updateViolation: (id, violation) => set((state) => ({
    violations: state.violations.map((v) => v.id === id ? { ...v, ...violation } : v)
  })),
  
  deleteViolation: (id) => set((state) => ({
    violations: state.violations.filter((v) => v.id !== id)
  }))
}));
