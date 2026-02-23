'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Eye, Edit, Trash2 } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

interface TableCardProps {
  title: string;
  children: React.ReactNode;
}

export function TableCard({ title, children }: TableCardProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-gray-700">{title}</CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export function RecentViolationsTable() {
  const { violations } = useAppStore();
  
  const recentViolations = violations.slice(0, 5);
  
  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'Ringan':
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Ringan</Badge>;
      case 'Sedang':
        return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">Sedang</Badge>;
      case 'Berat':
        return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Berat</Badge>;
      default:
        return <Badge>{category}</Badge>;
    }
  };
  
  return (
    <TableCard title="Tabel Pelanggaran Terbaru">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-12">No</TableHead>
            <TableHead>Nama Siswa</TableHead>
            <TableHead>Kelas</TableHead>
            <TableHead className="text-center">Poin</TableHead>
            <TableHead>Kategori</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {recentViolations.map((violation, index) => (
            <TableRow key={violation.id}>
              <TableCell className="font-medium">{index + 1}</TableCell>
              <TableCell>{violation.studentName}</TableCell>
              <TableCell>{violation.className}</TableCell>
              <TableCell className="text-center font-semibold">{violation.score}</TableCell>
              <TableCell>{getCategoryBadge(violation.category)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableCard>
  );
}

export function RiskyStudentsTable() {
  const { students } = useAppStore();
  
  const riskyStudents = [...students]
    .sort((a, b) => b.violationPoints - a.violationPoints)
    .slice(0, 5);
  
  const getRiskBadge = (points: number) => {
    if (points >= 50) {
      return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Tinggi</Badge>;
    } else if (points >= 20) {
      return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">Sedang</Badge>;
    }
    return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Rendah</Badge>;
  };
  
  return (
    <TableCard title="Siswa Paling Berisiko">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-12">No</TableHead>
            <TableHead>Nama</TableHead>
            <TableHead className="text-center">Poin</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {riskyStudents.map((student, index) => (
            <TableRow key={student.id}>
              <TableCell className="font-medium">{index + 1}</TableCell>
              <TableCell>{student.name}</TableCell>
              <TableCell className="text-center font-semibold text-red-600">{student.violationPoints}</TableCell>
              <TableCell>{getRiskBadge(student.violationPoints)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableCard>
  );
}

export function ColorLegendCard() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-gray-700">Indikator Warna</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded bg-green-500"></div>
            <span className="text-sm text-gray-600">Rendah (&lt;20 poin)</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded bg-yellow-500"></div>
            <span className="text-sm text-gray-600">Sedang (20-50 poin)</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded bg-red-500"></div>
            <span className="text-sm text-gray-600">Tinggi (&gt;50 poin)</span>
          </div>
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-200">
          <h4 className="text-sm font-medium text-gray-700 mb-3">Kategori Pelanggaran</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">Ringan</span>
              <span className="text-xs text-gray-500">5-15 poin</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">Sedang</span>
              <span className="text-xs text-gray-500">20-40 poin</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">Berat</span>
              <span className="text-xs text-gray-500">50+ poin</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function MonitoringTable() {
  const { violations, setCurrentPage, openModal } = useAppStore();
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Selesai':
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Selesai</Badge>;
      case 'Dalam Proses':
        return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">Dalam Proses</Badge>;
      case 'Menunggu':
        return <Badge className="bg-gray-100 text-gray-700 hover:bg-gray-100">Menunggu</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };
  
  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'Ringan':
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Ringan</Badge>;
      case 'Sedang':
        return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">Sedang</Badge>;
      case 'Berat':
        return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Berat</Badge>;
      default:
        return <Badge>{category}</Badge>;
    }
  };
  
  return (
    <TableCard title="Daftar Pelanggaran Terkini">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-12">No</TableHead>
            <TableHead>Nama Siswa</TableHead>
            <TableHead>Kelas</TableHead>
            <TableHead>Jenis Pelanggaran</TableHead>
            <TableHead className="text-center">Skor</TableHead>
            <TableHead>Kategori</TableHead>
            <TableHead>Tanggal</TableHead>
            <TableHead className="text-center">Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {violations.slice(0, 8).map((violation, index) => (
            <TableRow key={violation.id}>
              <TableCell className="font-medium">{index + 1}</TableCell>
              <TableCell>{violation.studentName}</TableCell>
              <TableCell>{violation.className}</TableCell>
              <TableCell className="max-w-[150px] truncate">{violation.type}</TableCell>
              <TableCell className="text-center font-semibold">{violation.score}</TableCell>
              <TableCell>{getCategoryBadge(violation.category)}</TableCell>
              <TableCell>{violation.date}</TableCell>
              <TableCell className="text-center">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => openModal('detailPelanggaran', violation.id)}
                >
                  <Eye className="w-4 h-4 text-blue-600" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableCard>
  );
}
