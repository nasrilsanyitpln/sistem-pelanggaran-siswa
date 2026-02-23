'use client';

import { Download, Printer, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useAppStore } from '@/store/useAppStore';
import { reportStats } from '@/data/sampleData';

export function LaporanPage() {
  const { violations } = useAppStore();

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

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Laporan Pelanggaran Siswa</h1>
        <p className="text-sm text-gray-500 mt-1">Unduh dan cetak laporan pelanggaran siswa</p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Download className="w-4 h-4 mr-2" />
          Download Laporan
        </Button>
        <Button variant="outline">
          <Printer className="w-4 h-4 mr-2" />
          Cetak
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Pelanggaran</p>
                <p className="text-xl font-bold text-blue-600">{reportStats.totalPelanggaran.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <FileText className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Ringan</p>
                <p className="text-xl font-bold text-green-600">{reportStats.ringan.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <FileText className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Sedang</p>
                <p className="text-xl font-bold text-yellow-600">{reportStats.sedang.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <FileText className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Berat</p>
                <p className="text-xl font-bold text-red-600">{reportStats.berat.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50 hover:bg-gray-50">
              <TableHead>Tanggal</TableHead>
              <TableHead>Nama Siswa</TableHead>
              <TableHead>Kelas</TableHead>
              <TableHead className="text-center">Jumlah Poin</TableHead>
              <TableHead>Tingkat</TableHead>
              <TableHead>Jenis Pelanggaran</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {violations.map((violation) => (
              <TableRow key={violation.id}>
                <TableCell>{violation.date}</TableCell>
                <TableCell className="font-medium">{violation.studentName}</TableCell>
                <TableCell>{violation.className}</TableCell>
                <TableCell className="text-center font-semibold">{violation.score}</TableCell>
                <TableCell>{getCategoryBadge(violation.category)}</TableCell>
                <TableCell className="max-w-[200px] truncate">{violation.type}</TableCell>
                <TableCell>{getStatusBadge(violation.status)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
