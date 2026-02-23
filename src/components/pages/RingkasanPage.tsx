'use client';

import { Users, UserCheck, AlertTriangle, AlertCircle, TrendingUp, TrendingDown } from 'lucide-react';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { DistributionPieChart, TrendLineChart } from '@/components/dashboard/Charts';
import { RecentViolationsTable, RiskyStudentsTable, ColorLegendCard } from '@/components/dashboard/Tables';
import { useAppStore } from '@/store/useAppStore';

export function RingkasanPage() {
  const { students } = useAppStore();
  
  // Calculate stats from actual data
  const totalSiswa = students.length;
  const rendah = students.filter(s => s.violationPoints < 20).length;
  const sedang = students.filter(s => s.violationPoints >= 20 && s.violationPoints < 50).length;
  const tinggi = students.filter(s => s.violationPoints >= 50).length;
  
  const rendahPercent = Math.round((rendah / totalSiswa) * 100);
  const sedangPercent = Math.round((sedang / totalSiswa) * 100);
  const tinggiPercent = Math.round((tinggi / totalSiswa) * 100);

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Ringkasan Pelanggaran</h1>
        <p className="text-sm text-gray-500 mt-1">
          Ringkasan dan statistik pelanggaran siswa berdasarkan metode SAW
        </p>
      </div>

      {/* Summary Stats */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="w-6 h-6" />
          <h2 className="text-lg font-semibold">Statistik Pelanggaran SAW</h2>
        </div>
        <p className="text-blue-100 text-sm">
          Simple Additive Weighting (SAW) adalah metode pengambilan keputusan yang digunakan untuk 
          mengevaluasi tingkat pelanggaran siswa berdasarkan kriteria yang telah ditentukan.
        </p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Siswa"
          value={totalSiswa}
          subtitle="100%"
          icon={Users}
          variant="default"
        />
        <MetricCard
          title="Rendah"
          value={rendah}
          subtitle={`${rendahPercent}% dari total`}
          icon={UserCheck}
          variant="success"
        />
        <MetricCard
          title="Sedang"
          value={sedang}
          subtitle={`${sedangPercent}% dari total`}
          icon={AlertTriangle}
          variant="warning"
        />
        <MetricCard
          title="Tinggi"
          value={tinggi}
          subtitle={`${tinggiPercent}% dari total`}
          icon={AlertCircle}
          variant="danger"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DistributionPieChart />
        <TrendLineChart />
      </div>

      {/* Tables and Legend */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <RecentViolationsTable />
        </div>
        <div className="lg:col-span-1">
          <RiskyStudentsTable />
        </div>
        <div className="lg:col-span-1">
          <ColorLegendCard />
        </div>
      </div>

      {/* SAW Info Card */}
      <div className="bg-gray-50 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <TrendingDown className="w-6 h-6 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">Tentang Metode SAW</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium text-gray-700 mb-2">Kriteria Penilaian:</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Ringan: Poin pelanggaran &lt; 20</li>
              <li>• Sedang: Poin pelanggaran 20-50</li>
              <li>• Berat: Poin pelanggaran &gt; 50</li>
            </ul>
          </div>
          <div>
            <h3 className="font-medium text-gray-700 mb-2">Tindakan:</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Rendah: Pembinaan rutin</li>
              <li>• Sedang: Peringatan dan konseling</li>
              <li>• Tinggi: Panggilan orang tua</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
