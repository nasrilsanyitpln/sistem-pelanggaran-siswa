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
import { useAppStore } from '@/store/useAppStore';

export function TambahKriteriaModal() {
  const { modals, closeModal, addCriteria } = useAppStore();
  const [formData, setFormData] = useState({
    name: '',
    score: 0
  });

  const getCategory = (score: number): 'Ringan' | 'Sedang' | 'Berat' => {
    if (score < 20) return 'Ringan';
    if (score <= 50) return 'Sedang';
    return 'Berat';
  };

  const getCategoryColor = (score: number) => {
    if (score < 20) return 'text-green-600';
    if (score <= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCriteria({
      name: formData.name,
      score: formData.score,
      category: getCategory(formData.score)
    });
    setFormData({ name: '', score: 0 });
    closeModal('tambahKriteria');
  };

  return (
    <Dialog open={modals.tambahKriteria} onOpenChange={() => closeModal('tambahKriteria')}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-gray-900">
            Tambah Kriteria Baru
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">
                Nama Kriteria <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                placeholder="Masukkan nama kriteria pelanggaran"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="score">
                Skor Pelanggaran <span className="text-red-500">*</span>
              </Label>
              <Input
                id="score"
                type="number"
                placeholder="Masukkan skor"
                value={formData.score}
                onChange={(e) => setFormData({ ...formData, score: parseInt(e.target.value) || 0 })}
                min={1}
                max={100}
                required
              />
            </div>
            
            {/* Category Preview */}
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Indikator Kategori:</p>
              <div className="grid grid-cols-3 gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-green-500"></div>
                  <span className="text-xs text-gray-600">&lt;20 Ringan</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-yellow-500"></div>
                  <span className="text-xs text-gray-600">20-50 Sedang</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-red-500"></div>
                  <span className="text-xs text-gray-600">&gt;50 Berat</span>
                </div>
              </div>
              {formData.score > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Kategori:</span>
                  <span className={`text-sm font-semibold ${getCategoryColor(formData.score)}`}>
                    {getCategory(formData.score)}
                  </span>
                </div>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => closeModal('tambahKriteria')}>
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
