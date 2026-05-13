import { motion } from 'motion/react';
import { Package, AlertTriangle, Clock, MapPin } from 'lucide-react';
import { InventoryItem } from '../types';

interface DashboardProps {
  inventory: InventoryItem[];
}

export default function Dashboard({ inventory }: DashboardProps) {
  const totalItems = inventory.reduce((acc, item) => acc + item.stock, 0);
  const lowStockItems = inventory.filter(item => item.stock < 5).length;
  const categories = Array.from(new Set(inventory.map(i => i.type))).length;

  const stats = [
    { label: 'Total Alat/Bahan', value: totalItems, icon: Package, color: 'bg-blue-500' },
    { label: 'Stok Rendah (<5)', value: lowStockItems, icon: AlertTriangle, color: 'bg-amber-500' },
    { label: 'Kategori', value: categories, icon: Clock, color: 'bg-emerald-500' },
    { label: 'Lokasi Aktif', value: 4, icon: MapPin, color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Dashboard Ringkasan</h1>
        <p className="text-slate-500">Selamat datang di sistem manajemen laboratorium.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="lab-card p-6 flex items-start gap-4"
          >
            <div className={`${stat.color} p-3 rounded-lg text-white`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="lab-card p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Aktivitas Terbaru</h3>
          <div className="space-y-4">
            {[
              { user: 'Budi Santoso', action: 'Meminjam Microscope', time: '10 menit yang lalu' },
              { user: 'Siti Aminah', action: 'Mengembalikan Ethanol', time: '1 jam yang lalu' },
              { user: 'Admin', action: 'Update stok Erlenmeyer', time: '2 jam yang lalu' },
            ].map((activity, i) => (
              <div key={i} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                <div>
                  <p className="font-medium text-slate-700">{activity.user}</p>
                  <p className="text-sm text-slate-500">{activity.action}</p>
                </div>
                <span className="text-xs text-slate-400">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lab-card p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Peringatan Stok</h3>
          <div className="space-y-4">
            {inventory.filter(item => item.stock <= 5).map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-3 bg-amber-50 rounded-lg border border-amber-100">
                <div className="w-12 h-12 bg-white rounded-md overflow-hidden shrink-0 border border-amber-200">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1" referrerPolicy="no-referrer" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-amber-300">
                      <Package size={20} />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-amber-800 text-sm">{item.name}</p>
                  <p className="text-xs text-amber-600">Sisa stok: {item.stock}</p>
                </div>
                <AlertTriangle className="text-amber-500" size={18} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
