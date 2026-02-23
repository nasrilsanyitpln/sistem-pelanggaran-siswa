'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line
} from 'recharts';
import { classDistributionData, monthlyViolationData } from '@/data/sampleData';

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
}

export function ChartCard({ title, children }: ChartCardProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-gray-700">{title}</CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export function DistributionPieChart() {
  return (
    <ChartCard title="Distribusi Pelanggaran per Kelas">
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={classDistributionData}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {classDistributionData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value: number) => [`${value} pelanggaran`, 'Jumlah']}
          />
          <Legend 
            verticalAlign="bottom" 
            height={36}
            formatter={(value, entry) => (
              <span className="text-sm text-gray-600">{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function TrendLineChart() {
  return (
    <ChartCard title="Tren Pelanggaran">
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={monthlyViolationData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis 
            dataKey="month" 
            tick={{ fontSize: 12, fill: '#6B7280' }}
            axisLine={{ stroke: '#E5E7EB' }}
          />
          <YAxis 
            tick={{ fontSize: 12, fill: '#6B7280' }}
            axisLine={{ stroke: '#E5E7EB' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #E5E7EB',
              borderRadius: '8px'
            }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="ringan" 
            stroke="#10B981" 
            strokeWidth={2}
            name="Ringan"
            dot={{ fill: '#10B981', strokeWidth: 2 }}
          />
          <Line 
            type="monotone" 
            dataKey="sedang" 
            stroke="#F59E0B" 
            strokeWidth={2}
            name="Sedang"
            dot={{ fill: '#F59E0B', strokeWidth: 2 }}
          />
          <Line 
            type="monotone" 
            dataKey="berat" 
            stroke="#EF4444" 
            strokeWidth={2}
            name="Berat"
            dot={{ fill: '#EF4444', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function MonthlyBarChart() {
  return (
    <ChartCard title="Grafik Pelanggaran per Bulan">
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={monthlyViolationData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis 
            dataKey="month" 
            tick={{ fontSize: 12, fill: '#6B7280' }}
            axisLine={{ stroke: '#E5E7EB' }}
          />
          <YAxis 
            tick={{ fontSize: 12, fill: '#6B7280' }}
            axisLine={{ stroke: '#E5E7EB' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #E5E7EB',
              borderRadius: '8px'
            }}
          />
          <Legend />
          <Bar dataKey="ringan" fill="#10B981" name="Ringan" radius={[4, 4, 0, 0]} />
          <Bar dataKey="sedang" fill="#F59E0B" name="Sedang" radius={[4, 4, 0, 0]} />
          <Bar dataKey="berat" fill="#EF4444" name="Berat" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function MonitoringPieChart() {
  return (
    <ChartCard title="Distribusi Pelanggaran">
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={[
              { name: 'Ringan', value: 1240, color: '#10B981' },
              { name: 'Sedang', value: 820, color: '#F59E0B' },
              { name: 'Berat', value: 245, color: '#EF4444' }
            ]}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {[
              { name: 'Ringan', value: 1240, color: '#10B981' },
              { name: 'Sedang', value: 820, color: '#F59E0B' },
              { name: 'Berat', value: 245, color: '#EF4444' }
            ].map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value: number) => [`${value} kasus`, 'Jumlah']}
          />
          <Legend 
            verticalAlign="bottom" 
            height={36}
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
