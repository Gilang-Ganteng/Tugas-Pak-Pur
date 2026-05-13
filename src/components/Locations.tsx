import { MapPin, Box, Info } from 'lucide-react';

export default function Locations() {
  const locations = [
    { name: 'Rack A', description: 'Alat Optik & Mikroskopi', rooms: '3RD Floor, Main Lab', status: 'Full' },
    { name: 'Rack B', description: 'Alat Elektro & Sentrifugasi', rooms: '3RD Floor, Main Lab', status: 'Available' },
    { name: 'Cabinet B', description: 'Bahan Kimia Cair & Padat', rooms: 'Safety Storage Room', status: 'Restricted' },
    { name: 'Rack C', description: 'Glassware & Alat Pecah Belah', rooms: 'Preparation Room', status: 'Available' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Lokasi Penyimpanan</h1>
        <p className="text-slate-500">Peta distribusi alat dan bahan di area laboratorium.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {locations.map((loc, i) => (
          <div key={i} className="lab-card p-6 flex gap-4">
            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
              <MapPin size={24} />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-slate-800 text-lg">{loc.name}</h3>
                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                  loc.status === 'Available' ? 'bg-emerald-100 text-emerald-700' :
                  loc.status === 'Full' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                }`}>
                  {loc.status}
                </span>
              </div>
              <p className="text-slate-600 text-sm mb-4">{loc.description}</p>
              <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-50 p-2 rounded-lg border border-slate-100">
                <Box size={14} />
                {loc.rooms}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="lab-card p-6 bg-blue-600 text-white border-0 shadow-xl shadow-blue-200">
         <div className="flex gap-4">
            <div className="bg-white/20 p-3 rounded-full">
               <Info size={24} />
            </div>
            <div>
               <h4 className="font-bold text-lg mb-1">Butuh Bantuan Navigasi?</h4>
               <p className="text-blue-100 text-sm opacity-90 mb-4">Pastikan Anda mengembalikan alat ke rak yang tepat sesuai kode SKU yang tertera pada label fisik alat.</p>
               <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-bold text-sm hover:bg-blue-50 transition-colors">
                  Lihat Peta Full PDF
               </button>
            </div>
         </div>
      </div>
    </div>
  );
}
