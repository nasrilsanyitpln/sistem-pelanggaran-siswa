'use client';

import { AlertTriangle, AlertCircle, FileWarning, BarChart3 } from 'lucide-react';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { MonthlyBarChart, MonitoringPieChart } from '@/components/dashboard/Charts';
import { MonitoringTable } from '@/components/dashboard/Tables';
import { monitoringStats } from '@/data/sampleData';

export function MonitoringPage() {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Monitoring Pelanggaran</h1>
        <p className="text-sm text-gray-500 mt-1">Pemantauan pelanggaran siswa secara real-time</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Ringan"
          value={`${monitoringStats.ringan.toLocaleString()} Kasus`}
          icon={AlertCircle}
          variant="success"
        />
        <MetricCard
          title="Sedang"
          value={`${monitoringStats.sedang.toLocaleString()} Kasus`}
          icon={AlertTriangle}
          variant="warning"
        />
        <MetricCard
          title="Berat"
          value={`${monitoringStats.berat.toLocaleString()} Kasus`}
          icon={FileWarning}
          variant="danger"
        />
        <MetricCard
          title="Total"
          value={`${monitoringStats.total.toLocaleString()} Kasus`}
          icon={BarChart3}
          variant="default"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MonthlyBarChart />
        <MonitoringPieChart />
      </div>

      {/* Table */}
      <MonitoringTable />
    </div>
  );
}
