import React from 'react';

const Dashboard = () => {
  
  const stats = [
    { 
      label: 'SOS Menunggu', 
      value: 3, 
      icon: 'fa-triangle-exclamation', 
      color: 'text-danger', 
      bg: 'bg-red-50', 
      badge: '+2 Baru',
      badgeColor: 'bg-red-100 text-danger'
    },
    { 
      label: 'Stok Logistik', 
      value: 158, 
      icon: 'fa-box-open', 
      color: 'text-success', 
      bg: 'bg-emerald-50', 
      badge: null 
    },
    { 
      label: 'Relawan Aktif', 
      value: 24, 
      icon: 'fa-users', 
      color: 'text-primary', 
      bg: 'bg-blue-50', 
      badge: null 
    }
  ];

  const emergencyReports = [
    {
      id: 1,
      title: 'Banjir 1.5m - Terjebak di Atap',
      location: 'Jl. Melati No. 5, Gayungan',
      status: 'URGENT',
      color: 'danger',
      tags: ['Lansia', 'Bayi'],
      img: 'https://images.unsplash.com/photo-1544365558-35aa4afcf11f?q=80&w=150&auto=format&fit=crop'
    },
    {
      id: 2,
      title: 'Permintaan Evakuasi Medis',
      location: 'RT 04 RW 02, Jambangan',
      status: '10m lalu',
      color: 'warning',
      tags: [],
      img: null
    }
  ];

  const criticalStock = [
    { name: 'Popok Bayi (Ukuran M)', percentage: 10, status: 'KRITIS', color: 'danger' },
    { name: 'Air Mineral (Dus)', percentage: 45, status: 'MENIPIS', color: 'warning' }
  ];

  const activities = [
    {
      user: 'Ahmad H.',
      avatarBg: 'bg-green-100 text-success',
      action: 'mengirimkan donasi 5 Dus Mie Instan.',
      time: '2 menit lalu',
      type: 'donation'
    },
    {
      user: 'Bank BNI',
      avatarBg: 'bg-blue-100 text-primary',
      action: 'transfer dana masuk Rp 5.000.000.',
      time: '15 menit lalu',
      type: 'transfer'
    }
  ];


  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center text-xl group-hover:scale-110 transition-transform`}>
                <i className={`fa-solid ${stat.icon}`}></i>
              </div>
              {stat.badge && (
                <span className={`${stat.badgeColor} text-[10px] font-bold px-2 py-1 rounded-full`}>{stat.badge}</span>
              )}
            </div>
            <h3 className="text-3xl font-bold text-slate-800 mb-1">{stat.value}</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">{stat.label}</p>
          </div>
        ))}

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl shadow-lg text-white relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-slate-400 text-xs font-bold uppercase mb-1">Total Donasi (Hari Ini)</p>
            <h3 className="text-2xl font-bold mb-4">Rp 12.500.000</h3>
            <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-success w-[75%] rounded-full"></div>
            </div>
            <p className="text-[10px] text-slate-400 mt-2 font-mono">75% Target Tercapai</p>
          </div>
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-blue-500 rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 space-y-8">
          
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white">
              <div>
                <h3 className="font-bold text-slate-800 text-lg">Laporan Darurat (Live)</h3>
                <p className="text-xs text-slate-400">Menampilkan laporan yang belum ditangani</p>
              </div>
              <button className="text-xs bg-slate-50 hover:bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg font-bold transition border border-slate-200">Lihat Semua</button>
            </div>

            <div className="divide-y divide-slate-50">
              {emergencyReports.map((item) => (
                <div key={item.id} className={`p-5 flex gap-4 relative group hover:bg-slate-50 transition-colors`}>
                  <div className={`absolute left-0 top-0 bottom-0 w-1 bg-${item.color === 'danger' ? 'danger' : 'warning'}`}></div>
                  
                  <div className="w-14 h-14 bg-slate-200 rounded-xl overflow-hidden shrink-0 shadow-sm flex items-center justify-center text-xs font-bold text-slate-400">
                    {item.img ? <img src={item.img} className="w-full h-full object-cover" alt="SOS" /> : 'IMG'}
                  </div>

                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-bold text-slate-800">{item.title}</h4>
                      {item.color === 'danger' ? (
                        <span className="text-xs font-bold text-danger bg-red-50 px-2 py-0.5 rounded border border-red-100">URGENT</span>
                      ) : (
                        <span className="text-xs font-bold text-slate-400">{item.status}</span>
                      )}
                    </div>
                    <p className="text-sm text-slate-500 mb-3">
                      <i className="fa-solid fa-location-dot text-slate-400 mr-1"></i> {item.location}
                    </p>

                    {item.tags.length > 0 && (
                      <div className="flex items-center gap-2 mb-3">
                        {item.tags.map((tag, idx) => (
                          <span key={idx} className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded border border-slate-200 flex items-center gap-1">
                            <i className={`fa-solid ${tag === 'Lansia' ? 'fa-person-cane' : 'fa-baby'}`}></i> {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex gap-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                      <button className={`bg-${item.color === 'danger' ? 'danger' : 'primary'} text-white text-xs font-bold px-4 py-2 rounded-lg hover:opacity-90 shadow-sm transition`}>
                        {item.color === 'danger' ? 'Kirim Tim SAR' : 'Verifikasi'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-slate-800 text-lg">Stok Kritis & Menipis</h3>
              <button className="text-primary hover:text-blue-700 transition"><i className="fa-solid fa-rotate"></i></button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-400 uppercase bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 font-bold">Nama Barang</th>
                    <th className="px-6 py-3 font-bold">Progress</th>
                    <th className="px-6 py-3 font-bold">Status</th>
                    <th className="px-6 py-3 text-right font-bold">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {criticalStock.map((stock, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition">
                      <td className="px-6 py-4 font-bold text-slate-700">{stock.name}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className="text-slate-500 font-mono text-xs w-8">{stock.percentage}%</span>
                          <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className={`h-full w-[${stock.percentage}%] rounded-full ${stock.color === 'danger' ? 'bg-danger' : 'bg-warning'}`} 
                              style={{ width: `${stock.percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`${stock.color === 'danger' ? 'bg-red-50 text-danger border-red-100' : 'bg-yellow-50 text-warning border-yellow-100'} text-[10px] px-2 py-1 rounded font-bold border`}>
                          {stock.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-slate-400 hover:text-primary transition p-1"><i className="fa-solid fa-pen"></i></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        <div className="flex flex-col gap-8">
          
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-1.5">
            <div className="bg-slate-800 h-56 rounded-xl relative overflow-hidden group cursor-pointer">
              <div className="absolute inset-0 opacity-30 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/World_map_blank_without_borders.svg/1000px-World_map_blank_without_borders.svg.png')] bg-cover filter invert"></div>
              
              <div className="absolute top-1/3 left-1/3 group-hover:-translate-y-1 transition-transform duration-500">
                <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-danger border border-white box-content shadow-lg"></span>
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900 to-transparent p-4 pt-12">
                <p className="text-white font-bold text-sm">Peta Operasi Live</p>
                <p className="text-slate-300 text-xs">2 Tim aktif di lapangan</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex-1 flex flex-col">
            <div className="p-6 border-b border-slate-100">
              <h3 className="font-bold text-slate-800">Aktivitas Terbaru</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {activities.map((act, idx) => (
                <div key={idx} className="flex gap-3 items-start group">
                  <div className={`w-9 h-9 rounded-full ${act.avatarBg} flex items-center justify-center text-xs font-bold shrink-0 border border-slate-100`}>
                    {act.type === 'donation' ? 'AH' : <i className="fa-solid fa-building-columns"></i>}
                  </div>
                  <div className="pb-4 border-b border-slate-50 w-full group-last:border-0 group-last:pb-0">
                    <p className="text-xs text-slate-600 leading-relaxed">
                      <span className="font-bold text-slate-800">{act.user}</span> {act.action}
                    </p>
                    <span className="text-[10px] text-slate-400 font-medium">{act.time}</span>
                    
                    {act.type === 'donation' && (
                      <div className="flex gap-2 mt-2">
                        <button className="bg-blue-50 text-primary border border-blue-100 px-3 py-1 rounded text-[10px] font-bold hover:bg-blue-100 transition">Approve</button>
                        <button className="text-slate-400 px-2 py-1 text-[10px] font-bold hover:text-slate-600 transition">Details</button>
                      </div>
                    )}
                    {act.type === 'transfer' && (
                       <p className="text-[10px] text-success font-bold mt-1 flex items-center gap-1 bg-green-50 w-fit px-2 py-0.5 rounded border border-green-100">
                        <i className="fa-solid fa-check-circle"></i> Auto-Verified
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;