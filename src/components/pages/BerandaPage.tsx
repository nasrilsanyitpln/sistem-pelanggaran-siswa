'use client';

import { Users, UserCheck, AlertTriangle, AlertCircle } from 'lucide-react';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { DistributionPieChart, TrendLineChart } from '@/components/dashboard/Charts';
import { RecentViolationsTable, RiskyStudentsTable, ColorLegendCard } from '@/components/dashboard/Tables';
import { summaryStats } from '@/data/sampleData';

export function BerandaPage() {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Ringkasan Pelanggaran SAW</h1>
        <p className="text-sm text-gray-500 mt-1">
          Simple Additive Weighting - Sistem Penilaian Pelanggaran Siswa
        </p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Siswa"
          value={summaryStats.totalSiswa}
          subtitle="100%"
          icon={Users}
          variant="default"
        />
        <MetricCard
          title="Rendah"
          value={`${summaryStats.rendah} Siswa`}
          subtitle={`${summaryStats.rendahPercent}% dari total`}
          icon={UserCheck}
          variant="success"
        />
        <MetricCard
          title="Sedang"
          value={`${summaryStats.sedang} Siswa`}
          subtitle={`${summaryStats.sedangPercent}% dari total`}
          icon={AlertTriangle}
          variant="warning"
        />
        <MetricCard
          title="Tinggi"
          value={`${summaryStats.tinggi} Siswa`}
          subtitle={`${summaryStats.tinggiPercent}% dari total`}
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
    </div>
  );
}
