import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Minus, Plus, FileText, CheckCircle, AlertCircle, Printer, Download, Package, ShoppingCart } from 'lucide-react';
import { CartItem } from '../types';

interface LoanCartProps {
  cart: CartItem[];
  updateQty: (id: string, qty: number, max: number) => void;
  updateDuration: (id: string, days: number) => void;
  removeFromCart: (id: string) => void;
  onConfirm: (formData: any) => void;
}

export default function LoanCart({ cart, updateQty, updateDuration, removeFromCart, onConfirm }: LoanCartProps) {
  const [formData, setFormData] = useState({
    name: '',
    studentId: '',
    purpose: '',
  });
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setIsSuccess(true);
    onConfirm(formData);
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto text-center py-12"
      >
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 flex flex-col items-center">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Peminjaman Berhasil!</h2>
          <p className="text-slate-500 mb-8">Permohonan Anda telah diterima. Silakan ambil alat di meja laboran.</p>
          
          <div className="w-full bg-slate-50 p-6 rounded-xl border border-slate-200 text-left mb-8 space-y-3">
             <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500 text-sm">Nomor Referensi:</span>
                <span className="font-mono font-bold text-blue-600">LR-{Math.floor(Math.random()*100000)}</span>
             </div>
             <div className="flex justify-between">
                <span className="text-slate-500 text-sm">Nama Peminjam:</span>
                <span className="font-bold">{formData.name}</span>
             </div>
             <div className="flex justify-between">
                <span className="text-slate-500 text-sm">Total Alat:</span>
                <span className="font-bold">{cart.length} Item</span>
             </div>
          </div>

          <div className="flex gap-4 w-full">
            <button className="lab-btn-secondary flex-1 justify-center" onClick={() => window.print()}>
               <Printer size={18} /> Cetak Bukti
            </button>
            <button className="lab-btn-primary flex-1 justify-center" onClick={() => window.location.reload()}>
               Selesai
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20">
      <div className="lg:col-span-2 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-800">Daftar Pinjam</h2>
          <span className="text-sm font-medium text-slate-500">{cart.length} Alat Terpilih</span>
        </div>

        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {cart.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="lab-card p-4 flex flex-col sm:flex-row items-center gap-4 group"
              >
                <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center shrink-0 overflow-hidden border border-slate-100 p-1">
                  {item.image ? (
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <Package className="text-slate-300" size={32} />
                  )}
                </div>
                <div className="flex-1 min-w-0 text-center sm:text-left">
                  <h4 className="font-bold text-slate-800">{item.name}</h4>
                  <p className="text-xs text-slate-500 font-medium">SKU: {item.sku} • Kondisi: <span className="text-emerald-500">{item.condition}</span></p>
                  
                  <div className="mt-2 flex flex-wrap gap-2 justify-center sm:justify-start">
                    <div className="flex items-center gap-2 bg-slate-100 rounded-lg p-1">
                      <button 
                        onClick={() => updateQty(item.id, item.requestedQty - 1, item.stock)}
                        className="p-1 hover:bg-white rounded transition-colors text-slate-500"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center font-bold text-sm">{item.requestedQty}</span>
                      <button 
                        onClick={() => updateQty(item.id, item.requestedQty + 1, item.stock)}
                        className="p-1 hover:bg-white rounded transition-colors text-slate-500"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <div className="flex items-center gap-2 px-3 bg-blue-50 text-blue-700 rounded-lg text-xs font-bold">
                       Durasi: {item.durationDays} Hari
                       <input 
                        type="range" min="1" max="14" 
                        value={item.durationDays}
                        onChange={(e) => updateDuration(item.id, parseInt(e.target.value))}
                        className="w-16 h-1 bg-blue-200 rounded-lg appearance-none cursor-pointer"
                       />
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all sm:self-center"
                >
                  <Trash2 size={20} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>

          {cart.length === 0 && (
            <div className="lab-card p-12 text-center border-dashed">
               <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                 <ShoppingCart className="text-slate-300" size={32} />
               </div>
               <p className="text-slate-500 font-medium">Belum ada alat di daftar pinjam.</p>
               <button className="text-blue-600 font-bold text-sm mt-2 hover:underline">Kembali ke Katalog</button>
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-1">
        <div className="lab-card p-6 sticky top-24">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <FileText size={20} className="text-blue-600" />
            Detail Peminjam
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nama Lengkap</label>
              <input
                required
                type="text"
                placeholder="Contoh: Andi Pratama"
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">NIM / NIP</label>
              <input
                required
                type="text"
                placeholder="Nomor identitas akademik"
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={formData.studentId}
                onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Tujuan Praktikum</label>
              <textarea
                required
                rows={3}
                placeholder="Sebutkan mata kuliah atau kegiatan..."
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
                value={formData.purpose}
                onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
              />
            </div>

            <div className="pt-4 space-y-4">
               <div className="p-3 bg-blue-50 rounded-lg flex gap-3 text-xs text-blue-700 font-medium border border-blue-100">
                  <AlertCircle size={16} className="shrink-0" />
                  Dengan mengonfirmasi, Anda bertanggung jawab penuh atas kondisi alat selama peminjaman.
               </div>
               <button
                type="submit"
                disabled={cart.length === 0}
                className="w-full lab-btn-primary justify-center py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-blue-200"
              >
                Konfirmasi Peminjaman
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
