'use client';

import { MainLayout } from '@/components/layout/MainLayout';
import { BerandaPage } from '@/components/pages/BerandaPage';
import { KelolaSiswaPage } from '@/components/pages/KelolaSiswaPage';
import { KelolaKelasPage } from '@/components/pages/KelolaKelasPage';
import { KelolaKriteriaPage } from '@/components/pages/KelolaKriteriaPage';
import { KelolaPenggunaPage } from '@/components/pages/KelolaPenggunaPage';
import { LaporanPage } from '@/components/pages/LaporanPage';
import { MonitoringPage } from '@/components/pages/MonitoringPage';
import { RingkasanPage } from '@/components/pages/RingkasanPage';
import { LoginPage } from '@/components/pages/LoginPage';
import { TambahSiswaModal } from '@/components/modals/TambahSiswaModal';
import { TambahKelasModal } from '@/components/modals/TambahKelasModal';
import { TambahKriteriaModal } from '@/components/modals/TambahKriteriaModal';
import { TambahPenggunaModal } from '@/components/modals/TambahPenggunaModal';
import { useAppStore } from '@/store/useAppStore';

export default function Home() {
  const { isAuthenticated, currentPage } = useAppStore();

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return <LoginPage />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'beranda':
        return <BerandaPage />;
      case 'data-siswa':
        return <KelolaSiswaPage />;
      case 'data-kelas':
        return <KelolaKelasPage />;
      case 'data-kriteria':
        return <KelolaKriteriaPage />;
      case 'data-pengguna':
        return <KelolaPenggunaPage />;
      case 'ringkasan':
        return <RingkasanPage />;
      case 'laporan':
        return <LaporanPage />;
      case 'monitoring':
        return <MonitoringPage />;
      default:
        return <BerandaPage />;
    }
  };

  return (
    <MainLayout>
      {renderPage()}
      
      {/* Modals */}
      <TambahSiswaModal />
      <TambahKelasModal />
      <TambahKriteriaModal />
      <TambahPenggunaModal />
    </MainLayout>
  );
}
