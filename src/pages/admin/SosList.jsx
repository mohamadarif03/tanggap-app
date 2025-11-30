import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const SosList = () => {
  const [activeTab, setActiveTab] = useState('waiting'); 
  const [searchQuery, setSearchQuery] = useState('');

  const sosData = [
    {
      id: 'SOS-2025-001',
      type: 'Banjir & Warga Terjebak',
      reporter: 'Budi Santoso',
      location: 'Jl. Melati No. 5, Gayungan',
      timestamp: '2 Menit Lalu',
      status: 'waiting',
      urgency: 'CRITICAL',
      image: 'https://images.unsplash.com/photo-1544365558-35aa4afcf11f?q=80&w=300&auto=format&fit=crop',
      tags: ['Lansia', 'Bayi', 'Air Tinggi 1.5m'],
      isNew: true
    },
    {
      id: 'SOS-2025-002',
      type: 'Atap Runtuh Ringan',
      reporter: 'Siti Rahma',
      location: 'RT 04 RW 02, Dekat Masjid',
      timestamp: '15 Menit Lalu',
      status: 'waiting',
      urgency: 'MEDIUM',
      image: null,
      tags: ['Butuh Terpal', 'Tidak Ada Korban'],
      isNew: false
    },
    {
      id: 'SOS-2025-003',
      type: 'Evakuasi Medis',
      reporter: 'Pak RT 05',
      location: 'Kec. Jambangan',
      timestamp: '1 Jam Lalu',
      status: 'process',
      urgency: 'HIGH',
      image: null,
      tags: ['Patah Tulang', 'Akses Sulit'],
      isNew: false,
      handler: 'Tim SAR Alpha'
    },
    {
      id: 'SOS-2025-004',
      type: 'Laporan Kebakaran Palsu',
      reporter: 'Anonim',
      location: 'Pasar Wonokromo',
      timestamp: '2 Jam Lalu',
      status: 'spam',
      urgency: 'LOW',
      image: null,
      tags: [],
      note: 'Tim lapangan tidak menemukan titik api.'
    }
  ];

  const filteredData = sosData.filter(item => {
    const matchTab = item.status === activeTab;
    const matchSearch = item.type.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        item.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchTab && matchSearch;
  });

  const getUrgencyStyle = (urgency) => {
    switch (urgency) {
      case 'CRITICAL': return 'border-l-danger border-l-4';
      case 'HIGH': return 'border-l-orange-500 border-l-4';
      case 'MEDIUM': return 'border-l-warning border-l-4';
      default: return 'border-l-slate-300 border-l-4';
    }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
        
        <div className="bg-white p-1 rounded-xl border border-slate-200 shadow-sm flex gap-1 overflow-x-auto max-w-full no-scrollbar">
          {[
            { id: 'waiting', label: 'Menunggu Respon', icon: 'fa-clock', color: 'text-danger' },
            { id: 'process', label: 'Sedang Ditangani', icon: 'fa-person-running', color: 'text-primary' },
            { id: 'finished', label: 'Selesai', icon: 'fa-check-double', color: 'text-success' },
            { id: 'spam', label: 'Spam/Ditolak', icon: 'fa-trash-can', color: 'text-slate-400' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all whitespace-nowrap
                ${activeTab === tab.id 
                  ? 'bg-slate-800 text-white shadow-md' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'}`}
            >
              <i className={`fa-solid ${tab.icon} ${activeTab === tab.id ? 'text-white' : tab.color}`}></i>
              {tab.label}
              {tab.id === 'waiting' && <span className="bg-danger text-white text-[10px] px-1.5 py-0.5 rounded-full ml-1">2</span>}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72 group">
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-3.5 text-slate-400 text-sm group-focus-within:text-primary transition-colors"></i>
          <input 
            type="text" 
            placeholder="Cari ID Kasus atau Lokasi..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-11 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm w-full focus:ring-2 focus:ring-primary focus:border-primary outline-none transition bg-white shadow-sm"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filteredData.length > 0 ? (
          filteredData.map((item, index) => (
            <div 
              key={item.id}
              className={`bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-lg transition-all group relative overflow-hidden animate-[fadeIn_0.4s_ease-out] ${getUrgencyStyle(item.urgency)} ${item.status === 'spam' ? 'opacity-75 grayscale hover:grayscale-0 hover:opacity-100' : ''}`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              
              {item.isNew && item.status !== 'spam' && (
                <div className="absolute top-4 right-4 flex items-center gap-2 animate-pulse">
                  <span className="w-2 h-2 rounded-full bg-danger"></span>
                  <span className="text-xs font-bold text-danger">BARU ({item.timestamp})</span>
                </div>
              )}

              {!item.isNew && (
                <div className="absolute top-4 right-4 text-xs font-bold text-slate-400">
                  {item.timestamp}
                </div>
              )}

              <div className="flex flex-col md:flex-row gap-6 items-start">
                
                <div className="w-full md:w-32 h-32 bg-slate-100 rounded-xl overflow-hidden shrink-0 shadow-sm relative group-hover:scale-105 transition-transform duration-500 border border-slate-200 flex items-center justify-center">
                  {item.image ? (
                    <>
                      <img src={item.image} className="w-full h-full object-cover" alt="Bukti" />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition"></div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center text-slate-400">
                      <i className="fa-solid fa-image-slash text-2xl mb-1"></i>
                      <span className="text-[10px] font-bold">Tanpa Foto</span>
                    </div>
                  )}
                </div>

                <div className="flex-1 w-full">
                  <div className="flex flex-wrap items-center gap-3 mb-1">
                    <h3 className="font-bold text-slate-800 text-lg group-hover:text-primary transition">{item.type}</h3>
                    <span className="bg-slate-100 text-slate-500 text-[10px] px-2 py-0.5 rounded border border-slate-200 font-mono tracking-wide">{item.id}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-5 h-5 rounded-full bg-blue-100 text-primary flex items-center justify-center text-[10px]">
                      <i className="fa-solid fa-user"></i>
                    </div>
                    <span className="text-sm font-bold text-slate-600">{item.reporter}</span>
                    <span className="text-slate-300 text-xs">•</span>
                    <span className="text-sm text-slate-500 flex items-center gap-1">
                      <i className="fa-solid fa-location-dot text-danger"></i> {item.location}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.tags.map((tag, idx) => (
                      <span key={idx} className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 border
                        ${item.urgency === 'CRITICAL' ? 'bg-red-50 text-red-600 border-red-100' : 
                          item.urgency === 'MEDIUM' ? 'bg-yellow-50 text-yellow-600 border-yellow-100' : 'bg-slate-50 text-slate-500 border-slate-200'}`}>
                        {tag === 'Lansia' && <i className="fa-solid fa-person-cane"></i>}
                        {tag === 'Bayi' && <i className="fa-solid fa-baby"></i>}
                        {tag}
                      </span>
                    ))}
                  </div>

                  {item.status === 'spam' && (
                    <p className="text-sm text-slate-500 italic bg-slate-50 p-2 rounded border border-slate-200 mb-3 inline-block">
                      "{item.note}"
                    </p>
                  )}

                  {item.status !== 'spam' && (
                    <div className="flex gap-3 mt-auto">
                      <Link to={`/admin/sos/${item.id}`} className="bg-primary hover:bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-bold shadow-md shadow-blue-500/20 transition transform active:scale-95 flex items-center gap-2">
                        {item.status === 'waiting' ? 'Tindak Lanjuti' : 'Lihat Detail'} <i className="fa-solid fa-arrow-right"></i>
                      </Link>
                        <a
                        href={`https://wa.me/6281234567890?text=Halo,%20saya%20admin.%20Terkait%20kasus%20${item.id},%20apa%20bisa%20diberi%20informasi%20lebih%20lanjut%3F`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-slate-200 text-slate-600 hover:bg-slate-50 px-4 py-2 rounded-lg text-sm font-bold transition flex items-center gap-2 group/wa"
                        >
                        <i className="fa-brands fa-whatsapp text-green-500 group-hover/wa:scale-125 transition-transform"></i> 
                        Hubungi
                        </a>
                    </div>
                  )}

                  {item.status === 'spam' && (
                    <div className="flex justify-end">
                      <button className="text-xs text-red-500 hover:text-red-700 font-bold hover:underline transition flex items-center gap-1">
                        <i className="fa-solid fa-trash-can"></i> Hapus Permanen
                      </button>
                    </div>
                  )}

                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 opacity-50">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl text-slate-400">
              <i className="fa-solid fa-clipboard-check"></i>
            </div>
            <h3 className="font-bold text-slate-600 text-lg">Tidak ada laporan ditemukan</h3>
            <p className="text-sm text-slate-400">Coba ubah filter atau kata kunci pencarian.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SosList;