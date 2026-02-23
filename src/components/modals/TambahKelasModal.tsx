'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAppStore } from '@/store/useAppStore';

const grades = ['X', 'XI', 'XII'];
const majors = [
  'Teknik Sepeda Motor',
  'Teknik Kendaraan Ringan',
  'Teknik Komputer dan Jaringan',
  'Teknik Logistik'
];
const teachers = [
  'Drs. Dwi Marsudi',
  'Leli Novienti, S.Kom',
  'Ario, S.Kom',
  'Asep, S.Pd',
  'Komara, ST'
];

export function TambahKelasModal() {
  const { modals, closeModal, addClass } = useAppStore();
  const [formData, setFormData] = useState({
    name: '',
    grade: '',
    major: '',
    teacher: '',
    capacity: 40
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addClass({
      name: formData.name,
      grade: formData.grade,
      major: formData.major,
      teacher: formData.teacher,
      studentCount: 0,
      capacity: formData.capacity,
      status: 'Aktif'
    });
    setFormData({ name: '', grade: '', major: '', teacher: '', capacity: 40 });
    closeModal('tambahKelas');
  };

  return (
    <Dialog open={modals.tambahKelas} onOpenChange={() => closeModal('tambahKelas')}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-gray-900">
            Tambah Kelas Baru
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">
                Nama Kelas <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                placeholder="Contoh: X RPL"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="grade">
                  Tingkat <span className="text-red-500">*</span>
                </Label>
                <Select value={formData.grade} onValueChange={(value) => setFormData({ ...formData, grade: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih tingkat" />
                  </SelectTrigger>
                  <SelectContent>
                    {grades.map((grade) => (
                      <SelectItem key={grade} value={grade}>
                        {grade}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="major">
                  Jurusan <span className="text-red-500">*</span>
                </Label>
                <Select value={formData.major} onValueChange={(value) => setFormData({ ...formData, major: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih jurusan" />
                  </SelectTrigger>
                  <SelectContent>
                    {majors.map((major) => (
                      <SelectItem key={major} value={major}>
                        {major}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="teacher">
                Wali Kelas <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.teacher} onValueChange={(value) => setFormData({ ...formData, teacher: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih wali kelas" />
                </SelectTrigger>
                <SelectContent>
                  {teachers.map((teacher) => (
                    <SelectItem key={teacher} value={teacher}>
                      {teacher}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="capacity">Kapasitas Siswa</Label>
              <Input
                id="capacity"
                type="number"
                placeholder="Masukkan kapasitas"
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) || 0 })}
                min={1}
                max={50}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => closeModal('tambahKelas')}>
              Batal
            </Button>
            <Button type="submit" className="bg-green-600 hover:bg-green-700">
              Simpan
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
