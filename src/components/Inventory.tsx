import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Plus, ShoppingCart, Zap, QrCode, Package, MapPin } from 'lucide-react';
import { InventoryItem } from '../types';

interface InventoryProps {
  items: InventoryItem[];
  addToCart: (item: InventoryItem) => void;
  directBorrow: (item: InventoryItem) => void;
}

export default function Inventory({ items, addToCart, directBorrow }: InventoryProps) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                         item.sku.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || item.type === filter;
    return matchesSearch && matchesFilter;
  });

  const categories = ['All', 'Equipment', 'Chemical', 'Glassware'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Katalog Laboratorium</h1>
          <p className="text-slate-500">Pilih alat dan bahan yang ingin Anda pinjam.</p>
        </div>
        <div className="flex gap-2">
          <button className="lab-btn-secondary">
            <QrCode size={18} />
            Scan QR
          </button>
          <button className="lab-btn-primary">
            <Plus size={18} />
            Tambah Baru
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Cari nama alat, SKU, atau merk..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === cat
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="lab-card overflow-hidden group"
          >
            <div className="aspect-[4/3] bg-white flex items-center justify-center relative overflow-hidden border-b border-slate-100">
               {item.image ? (
                 <img 
                   src={item.image} 
                   alt={item.name} 
                   className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                   referrerPolicy="no-referrer"
                 />
               ) : (
                 <Package className="text-slate-300 transform group-hover:scale-110 transition-transform" size={64} />
               )}
               <div className="absolute top-3 right-3">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    item.stock > 10 ? 'bg-emerald-100 text-emerald-700' : 
                    item.stock > 0 ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                  }`}>
                    {item.stock > 0 ? `${item.stock} Stok` : 'Habis'}
                  </span>
               </div>
               <span className="absolute bottom-3 left-3 bg-white/80 backdrop-blur px-2 py-0.5 rounded text-[10px] font-mono text-slate-600 uppercase">
                  {item.sku}
               </span>
            </div>
            <div className="p-5">
              <div className="mb-4">
                <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">{item.type}</p>
                <h4 className="font-bold text-slate-800 line-clamp-1">{item.name}</h4>
                <p className="text-sm text-slate-500">Merk: {item.brand}</p>
                <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                   <MapPin size={12} /> {item.location}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => addToCart(item)}
                  disabled={item.stock === 0}
                  className="flex-1 flex items-center justify-center gap-2 bg-blue-50 text-blue-600 hover:bg-blue-100 py-2 rounded-lg font-bold text-xs transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingCart size={14} />
                  + Keranjang
                </button>
                <button
                  onClick={() => directBorrow(item)}
                  disabled={item.stock === 0}
                  className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white hover:bg-blue-700 py-2 rounded-lg font-bold text-xs transition-colors shadow-lg shadow-blue-100 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Zap size={14} />
                  Pinjam
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-20">
          <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400 font-bold">!</div>
          <p className="text-slate-500 font-medium">Tidak ada alat yang ditemukan.</p>
        </div>
      )}
    </div>
  );
}
