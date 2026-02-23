'use client';

import { useState } from 'react';
import { Plus, FileSpreadsheet, Printer, Edit, Trash2 } from 'lucide-react';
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
import { Progress } from '@/components/ui/progress';
import { useAppStore } from '@/store/useAppStore';

export function KelolaKelasPage() {
  const { classes, openModal, deleteClass } = useAppStore();

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Kelola Kelas</h1>
        <p className="text-sm text-gray-500 mt-1">Manajemen data kelas dan wali kelas</p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button 
          className="bg-green-600 hover:bg-green-700"
          onClick={() => openModal('tambahKelas')}
        >
          <Plus className="w-4 h-4 mr-2" />
          Tambah Kelas
        </Button>
        <Button className="bg-yellow-500 hover:bg-yellow-600 text-white">
          <FileSpreadsheet className="w-4 h-4 mr-2" />
          Import Excel
        </Button>
        <Button variant="outline">
          <Printer className="w-4 h-4 mr-2" />
          Cetak
        </Button>
      </div>

      {/* Table */}
      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50 hover:bg-gray-50">
              <TableHead className="w-12">No</TableHead>
              <TableHead>Nama Kelas</TableHead>
              <TableHead>Tingkat</TableHead>
              <TableHead>Jurusan</TableHead>
              <TableHead>Wali Kelas</TableHead>
              <TableHead>Jumlah Siswa</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-center">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {classes.map((cls, index) => (
              <TableRow key={cls.id}>
                <TableCell className="font-medium">{index + 1}</TableCell>
                <TableCell className="font-semibold">{cls.name}</TableCell>
                <TableCell>{cls.grade}</TableCell>
                <TableCell className="max-w-[200px] truncate">{cls.major}</TableCell>
                <TableCell>{cls.teacher}</TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{cls.studentCount}</span>
                      <span className="text-gray-400">/ {cls.capacity}</span>
                    </div>
                    <Progress 
                      value={(cls.studentCount / cls.capacity) * 100} 
                      className="h-2"
                    />
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className={
                    cls.status === 'Aktif' 
                      ? 'bg-green-100 text-green-700 hover:bg-green-100'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-100'
                  }>
                    {cls.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4 text-blue-600" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => deleteClass(cls.id)}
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
        Total: {classes.length} Kelas
      </div>
    </div>
  );
}
