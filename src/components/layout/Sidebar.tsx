'use client';

import { useState } from 'react';
import { 
  Home, 
  Database, 
  ChevronDown, 
  ChevronRight,
  Users,
  Settings,
  FileText,
  BarChart3,
  Monitor,
  GraduationCap,
  BookOpen,
  Layers,
  ClipboardList
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore, PageType } from '@/store/useAppStore';

interface MenuItem {
  id: PageType;
  label: string;
  icon: React.ReactNode;
  children?: { id: PageType; label: string; icon: React.ReactNode }[];
}

const menuItems: MenuItem[] = [
  {
    id: 'beranda',
    label: 'Beranda',
    icon: <Home className="w-5 h-5" />
  },
  {
    id: 'ringkasan',
    label: 'Ringkasan Pelanggaran',
    icon: <ClipboardList className="w-5 h-5" />
  },
  {
    id: 'data-siswa',
    label: 'Data Master',
    icon: <Database className="w-5 h-5" />,
    children: [
      { id: 'data-siswa', label: 'Kelola Data Siswa', icon: <Users className="w-4 h-4" /> },
      { id: 'data-kriteria', label: 'Kelola Kriteria', icon: <Settings className="w-4 h-4" /> },
      { id: 'data-kelas', label: 'Kelola Kelas', icon: <BookOpen className="w-4 h-4" /> },
      { id: 'data-pengguna', label: 'Kelola Pengguna', icon: <Layers className="w-4 h-4" /> }
    ]
  },
  {
    id: 'laporan',
    label: 'Laporan',
    icon: <FileText className="w-5 h-5" />
  },
  {
    id: 'monitoring',
    label: 'Monitoring',
    icon: <Monitor className="w-5 h-5" />
  }
];

export function Sidebar() {
  const { currentPage, setCurrentPage } = useAppStore();
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['data-siswa']);

  const toggleExpand = (id: string) => {
    setExpandedMenus(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const handleMenuClick = (item: MenuItem) => {
    if (item.children) {
      toggleExpand(item.id);
      // Also navigate to the first child
      if (!expandedMenus.includes(item.id)) {
        setCurrentPage(item.children[0].id);
      }
    } else {
      setCurrentPage(item.id);
    }
  };

  const isMenuActive = (item: MenuItem): boolean => {
    if (item.children) {
      return item.children.some(child => child.id === currentPage);
    }
    return item.id === currentPage;
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-full">
      {/* Admin Header */}
      <div className="h-14 bg-blue-600 flex items-center px-4 gap-2">
        <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
          <BarChart3 className="w-5 h-5 text-white" />
        </div>
        <span className="text-white font-semibold">Admin Dashboard</span>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-1 px-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleMenuClick(item)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors",
                  isMenuActive(item)
                    ? "bg-blue-50 text-blue-600 font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                )}
              >
                <span className={cn(
                  isMenuActive(item) ? "text-blue-600" : "text-gray-400"
                )}>
                  {item.icon}
                </span>
                <span className="flex-1">{item.label}</span>
                {item.children && (
                  <span className="text-gray-400">
                    {expandedMenus.includes(item.id) 
                      ? <ChevronDown className="w-4 h-4" />
                      : <ChevronRight className="w-4 h-4" />
                    }
                  </span>
                )}
              </button>

              {/* Submenu */}
              {item.children && expandedMenus.includes(item.id) && (
                <ul className="mt-1 ml-4 space-y-1 border-l border-gray-200 pl-3">
                  {item.children.map((child) => (
                    <li key={child.id}>
                      <button
                        onClick={() => setCurrentPage(child.id)}
                        className={cn(
                          "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left text-sm transition-colors",
                          currentPage === child.id
                            ? "bg-blue-50 text-blue-600 font-medium"
                            : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                        )}
                      >
                        <span className={cn(
                          currentPage === child.id ? "text-blue-600" : "text-gray-400"
                        )}>
                          {child.icon}
                        </span>
                        {child.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom Illustration */}
      <div className="p-4 border-t border-gray-200">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 flex items-center justify-center">
          <GraduationCap className="w-16 h-16 text-blue-300" />
        </div>
      </div>
    </aside>
  );
}
