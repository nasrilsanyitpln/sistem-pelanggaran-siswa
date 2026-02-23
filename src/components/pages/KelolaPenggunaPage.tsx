'use client';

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
import { useAppStore } from '@/store/useAppStore';

export function KelolaPenggunaPage() {
  const { users, openModal, deleteUser } = useAppStore();

  const getRoleBadge = (role: string) => {
    return role === 'Admin' 
      ? <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">Admin</Badge>
      : <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">Guru</Badge>;
  };

  const getStatusBadge = (status: string) => {
    return status === 'Aktif'
      ? <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Aktif</Badge>
      : <Badge className="bg-gray-100 text-gray-700 hover:bg-gray-100">Nonaktif</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Kelola Pengguna</h1>
        <p className="text-sm text-gray-500 mt-1">Manajemen data pengguna sistem</p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button 
          className="bg-green-600 hover:bg-green-700"
          onClick={() => openModal('tambahPengguna')}
        >
          <Plus className="w-4 h-4 mr-2" />
          Tambah Pengguna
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
              <TableHead>Nama Pengguna</TableHead>
              <TableHead>Username</TableHead>
              <TableHead>Peran</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-center">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user, index) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">{index + 1}</TableCell>
                <TableCell className="font-medium">{user.name}</TableCell>
                <TableCell className="text-gray-600">{user.username}</TableCell>
                <TableCell>{getRoleBadge(user.role)}</TableCell>
                <TableCell>{getStatusBadge(user.status)}</TableCell>
                <TableCell>
                  <div className="flex items-center justify-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4 text-blue-600" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => deleteUser(user.id)}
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
        Total: {users.length} Pengguna
      </div>
    </div>
  );
}
