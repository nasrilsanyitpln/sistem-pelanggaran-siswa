'use client';

import { Plus, Printer, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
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

export function KelolaKriteriaPage() {
  const { criteria, openModal, deleteCriteria } = useAppStore();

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
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Kelola Kriteria</h1>
        <p className="text-sm text-gray-500 mt-1">Manajemen kriteria pelanggaran dan skor</p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button 
          className="bg-green-600 hover:bg-green-700"
          onClick={() => openModal('tambahKriteria')}
        >
          <Plus className="w-4 h-4 mr-2" />
          Tambah Kriteria
        </Button>
        <Button variant="outline">
          <Printer className="w-4 h-4 mr-2" />
          Cetak
        </Button>
      </div>

      {/* Category Legend */}
      <div className="bg-gray-50 rounded-lg p-4 flex flex-wrap gap-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-green-500"></div>
          <span className="text-sm text-gray-600">Ringan (&lt;20 poin)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-yellow-500"></div>
          <span className="text-sm text-gray-600">Sedang (20-50 poin)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-red-500"></div>
          <span className="text-sm text-gray-600">Berat (&gt;50 poin)</span>
        </div>
      </div>

      {/* Table */}
      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50 hover:bg-gray-50">
              <TableHead className="w-12">No</TableHead>
              <TableHead>Nama Kriteria</TableHead>
              <TableHead className="text-center">Skor</TableHead>
              <TableHead>Kategori</TableHead>
              <TableHead className="text-center">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {criteria.map((item, index) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{index + 1}</TableCell>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell className="text-center">
                  <span className="font-semibold text-blue-600">{item.score}</span>
                </TableCell>
                <TableCell>{getCategoryBadge(item.category)}</TableCell>
                <TableCell>
                  <div className="flex items-center justify-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4 text-blue-600" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => deleteCriteria(item.id)}
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Summary */}
      <div className="text-sm text-gray-500">
        Total: {criteria.length} Kriteria
      </div>
    </div>
  );
}
