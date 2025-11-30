import React, { useState } from 'react';
import PublicNavbar from '../../components/PublicNavbar';
import { 
  Package, CheckCircle, AlertTriangle, Users, Wallet, 
  PackageOpen, Filter, Search, MapPin, ChevronDown, 
  Baby, Droplets, Utensils, ArrowUp, ArrowDown, X, Gift, Loader2
} from 'lucide-react';
import Footer from '../../components/Footer';


const Logistics = () => {
  const [selectedPosko, setSelectedPosko] = useState('Semua Posko');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null); 
  
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const customStyles = `
    @keyframes backdropEnter {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes modalEnter {
      from { opacity: 0; transform: scale(0.95) translateY(10px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }
    @keyframes checkBounce {
      0% { transform: scale(0); opacity: 0; }
      50% { transform: scale(1.2); }
      100% { transform: scale(1); opacity: 1; }
    }
    .animate-backdrop { animation: backdropEnter 0.3s ease-out forwards; }
    .animate-modal { animation: modalEnter 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    .animate-check { animation: checkBounce 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
  `;

  const stats = [
    { label: 'Total Barang Masuk', value: '15.204', icon: Package, color: 'text-primary', bg: 'bg-blue-100' },
    { label: 'Tersalurkan ke Warga', value: '12.890', icon: CheckCircle, color: 'text-success', bg: 'bg-emerald-100' },
    { label: 'Kebutuhan Mendesak', value: '45 Jenis', icon: AlertTriangle, color: 'text-danger', bg: 'bg-red-100', animate: true },
    { label: 'Donatur Terdaftar', value: '892', icon: Users, color: 'text-warning', bg: 'bg-yellow-100' },
  ];

  const inventoryItems = [
    { id: 1, name: 'Popok Bayi (Ukuran M)', posko: 'Posko Balai Desa A', status: 'SANGAT KRITIS', statusColor: 'danger', icon: Baby, collected: 10, target: 100, unit: 'pak', desc: 'Kekurangan 90 pak lagi!' },
    { id: 2, name: 'Air Mineral (Dus)', posko: 'Posko GOR Serbaguna', status: 'MENIPIS', statusColor: 'warning', icon: Droplets, collected: 45, target: 100, unit: 'dus', desc: 'Stok cukup untuk 1 hari lagi.' },
    { id: 3, name: 'Beras (Karung 5kg)', posko: 'Dapur Umum Masjid', status: 'AMAN', statusColor: 'success', icon: Utensils, collected: 100, target: 80, unit: 'krg', desc: 'Stok berlebih 20 karung.' }
  ];

  const logs = [
    { time: '10:42 WIB', type: 'Masuk', item: '20 Dus Mie Instan', actor: 'Hamba Allah (Donatur)' },
    { time: '10:30 WIB', type: 'Keluar', item: '5 Karung Beras', actor: 'Relawan Posko (Distribusi ke RT 02)' },
  ];

  const handleOpenModal = (type, item = null) => {
    setModalType(type);
    setSelectedItem(item);
    setIsModalOpen(true);
    setIsSuccess(false); 
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setSelectedItem(null);
      setIsSuccess(false);
      setIsLoading(false);
    }, 300);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="bg-slate-50 font-sans text-slate-600 min-h-screen selection:bg-blue-500 selection:text-white">
      <style>{customStyles}</style>
      <PublicNavbar />

      <main className="max-w-7xl mx-auto px-4 pt-28 pb-12">
        <div className="mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6" data-aos="fade-down">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Pantauan Stok Nasional</h1>
              <p className="text-slate-500">Data logistik real-time yang diperbarui langsung oleh relawan lapangan.</p>
            </div>
            <div className="text-xs font-bold text-primary bg-blue-50 px-4 py-2 rounded-full border border-blue-100 self-start md:self-auto flex items-center gap-2">
              <PackageOpen size={14} /> Data Terbuka & Transparan
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between hover:shadow-md transition hover:-translate-y-1" data-aos="zoom-in" data-aos-delay={idx * 100}>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase">{stat.label}</p>
                  <p className={`text-2xl font-bold ${stat.color === 'text-danger' ? 'text-red-600' : stat.color === 'text-success' ? 'text-emerald-500' : stat.color === 'text-warning' ? 'text-yellow-600' : 'text-slate-800'}`}>
                    {stat.value}
                  </p>
                </div>
                <div className={`w-10 h-10 ${stat.bg} ${stat.color === 'text-danger' ? 'text-red-600' : stat.color === 'text-success' ? 'text-emerald-600' : stat.color === 'text-warning' ? 'text-yellow-600' : 'text-blue-600'} rounded-lg flex items-center justify-center ${stat.animate ? 'animate-pulse' : ''}`}>
                  <stat.icon size={20} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col lg:grid lg:grid-cols-4 gap-8">
          
          <aside className="order-2 lg:order-none lg:col-span-1 space-y-4" data-aos="fade-right" data-aos-delay="400">
            <div className="bg-gradient-to-br from-primary to-blue-700 p-5 rounded-xl shadow-lg text-white transform hover:scale-105 transition duration-300 cursor-pointer" onClick={() => handleOpenModal('money')}>
              <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><Wallet size={20}/> Donasi Dana</h3>
              <p className="text-blue-100 text-xs mb-4">Tidak punya barang logistik? Bantu operasional posko dengan donasi tunai.</p>
              <button className="w-full bg-white text-primary font-bold py-2 rounded-lg text-sm hover:bg-blue-50 transition shadow">Salurkan Dana</button>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-md border border-slate-200 transform hover:scale-105 transition duration-300 group cursor-pointer" onClick={() => handleOpenModal('general')}>
              <h3 className="font-bold text-lg mb-2 text-slate-800 flex items-center gap-2">
                <PackageOpen size={20} className="text-orange-500"/> Punya Barang Lain?
              </h3>
              <p className="text-slate-500 text-xs mb-4">Donasikan stok logistik apa saja (Baju, Sembako, dll) untuk cadangan posko.</p>
              <button className="w-full bg-orange-50 text-orange-600 border border-orange-200 font-bold py-2 rounded-lg text-sm group-hover:bg-orange-500 group-hover:text-white transition">Donasi Barang Umum</button>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto custom-scrollbar">
              <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2"><Filter size={16} className="text-slate-400"/> Filter Kebutuhan</h3>
              <div className="mb-4 relative">
                <input type="text" placeholder="Cari barang..." className="w-full border border-slate-300 rounded-lg pl-3 pr-8 py-2 text-sm focus:ring-2 focus:ring-primary outline-none transition"/>
                <Search size={14} className="absolute right-3 top-3 text-slate-400"/>
              </div>
              <div className="space-y-2 mb-6">
                <label className="font-bold text-xs text-slate-400 uppercase">Kategori</label>
                {['Semua Kategori', 'Makanan & Air', 'Obat-obatan', 'Perlengkapan Bayi'].map((cat, i) => (
                  <label key={i} className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary transition group">
                    <input type="checkbox" defaultChecked={i===0} className="accent-primary w-4 h-4 cursor-pointer"/>
                    <span className="group-hover:translate-x-1 transition-transform">{cat}</span>
                  </label>
                ))}
              </div>
              <div className="space-y-2 relative">
                <label className="font-bold text-xs text-slate-400 uppercase">Lokasi Posko</label>
                <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="w-full bg-slate-50 border border-slate-200 hover:border-primary hover:bg-white rounded-xl px-4 py-3 text-sm flex items-center justify-between transition-all group shadow-sm">
                  <span className="flex items-center gap-2 font-semibold text-slate-700">
                    <MapPin size={16} className="text-primary group-hover:animate-bounce"/> <span className="truncate">{selectedPosko}</span>
                  </span>
                  <ChevronDown size={14} className={`text-slate-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}/>
                </button>
                {isDropdownOpen && (
                  <div className="absolute z-50 w-full mt-2 bg-white rounded-xl border border-slate-100 shadow-xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
                    <div className="p-1">
                      {['Semua Posko', 'Posko Balai Desa A', 'Posko GOR Serbaguna', 'Dapur Umum Masjid'].map((posko, idx) => (
                        <div key={idx} onClick={() => { setSelectedPosko(posko); setIsDropdownOpen(false); }} className="cursor-pointer px-4 py-3 hover:bg-slate-50 rounded-lg text-sm font-medium text-slate-700 flex items-center justify-between group transition">
                          <span>{posko}</span> {selectedPosko === posko && <CheckCircle size={14} className="text-primary"/>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </aside>

          <div className="order-1 lg:order-none lg:col-span-3">
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2 no-scrollbar" data-aos="fade-left" data-aos-delay="500">
              <button className="px-4 py-2 bg-slate-800 text-white rounded-lg text-sm font-medium whitespace-nowrap shadow-sm hover:scale-105 transition">Semua Barang</button>
              <button className="px-4 py-2 bg-white border border-slate-200 text-red-600 hover:bg-red-50 rounded-lg text-sm font-medium whitespace-nowrap transition hover:scale-105 flex items-center gap-1"><AlertTriangle size={14}/> Stok Kritis</button>
              <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-lg text-sm font-medium whitespace-nowrap transition hover:scale-105">Stok Aman</button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {inventoryItems.map((item, index) => (
                <div key={item.id} className={`bg-white p-5 rounded-2xl border-l-4 border-y border-r border-slate-200 shadow-sm hover:shadow-md transition group ${item.statusColor === 'danger' ? 'border-l-red-500' : item.statusColor === 'warning' ? 'border-l-yellow-500' : 'border-l-emerald-500 opacity-80'}`} data-aos="fade-up" data-aos-delay={600 + (index * 100)}>
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition ${item.statusColor === 'danger' ? 'bg-red-50 text-red-500 group-hover:bg-red-500 group-hover:text-white' : item.statusColor === 'warning' ? 'bg-yellow-50 text-yellow-600 group-hover:bg-yellow-500 group-hover:text-white' : 'bg-emerald-50 text-emerald-500'}`}>
                        <item.icon size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800">{item.name}</h4>
                        <p className="text-xs text-slate-500">{item.posko}</p>
                      </div>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-1 rounded ${item.statusColor === 'danger' ? 'bg-red-100 text-red-600 animate-pulse' : item.statusColor === 'warning' ? 'bg-yellow-100 text-yellow-700' : 'bg-emerald-100 text-emerald-700'}`}>
                      {item.status}
                    </span>
                  </div>
                  <div className="mb-4">
                    <div className="flex justify-between text-xs mb-1 font-medium">
                      <span className="text-slate-500">Terkumpul: {item.collected} {item.unit}</span>
                      <span className="text-slate-800">Target: {item.target} {item.unit}</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-3 relative overflow-hidden">
                      <div className={`h-3 rounded-full ${item.statusColor === 'danger' ? 'bg-red-500' : item.statusColor === 'warning' ? 'bg-yellow-500' : 'bg-emerald-500'}`} style={{ width: `${(item.collected / item.target) * 100}%` }}></div>
                    </div>
                    <p className={`text-xs mt-1 font-bold ${item.statusColor === 'danger' ? 'text-red-500' : item.statusColor === 'warning' ? 'text-yellow-600' : 'text-emerald-600'}`}>{item.desc}</p>
                  </div>
                  <div className="flex gap-2">
                    {item.status !== 'AMAN' ? (
                      <button onClick={() => handleOpenModal('specific', item)} className={`flex-1 text-white py-2 rounded-lg text-sm font-bold transition shadow-lg transform active:scale-95 ${item.statusColor === 'danger' ? 'bg-red-600 hover:bg-red-700 shadow-red-100' : 'bg-slate-800 hover:bg-slate-700'}`}>Donasi Barang Ini</button>
                    ) : (
                      <button className="flex-1 bg-slate-100 text-slate-400 py-2 rounded-lg text-sm font-bold cursor-not-allowed">Tidak Perlu Donasi</button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm" data-aos="fade-up" data-aos-offset="10">
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                <h3 className="font-bold text-slate-700 text-sm flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  Log Keluar Masuk Barang (Real-time)
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-100">
                    <tr><th className="px-6 py-3">Waktu</th><th className="px-6 py-3">Aktivitas</th><th className="px-6 py-3">Barang</th><th className="px-6 py-3">Pelaku</th><th className="px-6 py-3 text-right">Status</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {logs.map((log, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 transition">
                        <td className="px-6 py-3 text-slate-500">{log.time}</td>
                        <td className="px-6 py-3"><span className={`${log.type === 'Masuk' ? 'text-emerald-500' : 'text-red-500'} font-bold flex items-center gap-1`}>{log.type === 'Masuk' ? <ArrowDown size={14}/> : <ArrowUp size={14}/>} {log.type}</span></td>
                        <td className="px-6 py-3">{log.item}</td>
                        <td className="px-6 py-3">{log.actor}</td>
                        <td className="px-6 py-3 text-right"><span className="bg-blue-100 text-blue-600 px-2 py-0.5 rounded text-xs font-bold">Verified</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>

      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-backdrop"
            onClick={handleCloseModal}
          ></div>

          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden relative z-10 animate-modal flex flex-col max-h-[90vh]">
            
            {isSuccess ? (
              <div className="p-10 flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mb-6 animate-check shadow-emerald-200 shadow-lg">
                  <CheckCircle size={48} strokeWidth={3} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Terima Kasih!</h3>
                <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                  Komitmen donasi Anda telah kami catat.<br/>
                  Tim kami akan segera menghubungi Anda via WhatsApp untuk koordinasi penjemputan/transfer.
                </p>
                <div className="w-full space-y-3">
                  <button 
                    onClick={handleCloseModal}
                    className="w-full bg-slate-800 text-white font-bold py-3.5 rounded-xl hover:bg-slate-900 transition shadow-lg transform active:scale-[0.98]"
                  >
                    Tutup & Kembali
                  </button>
                  <p className="text-[10px] text-slate-400">ID Referensi: #DON-{Math.floor(Math.random() * 10000)}</p>
                </div>
              </div>
            ) : (
              <>
                <div className="bg-slate-50 px-6 py-5 border-b border-slate-100 flex justify-between items-center shrink-0">
                  <h3 className="font-bold text-slate-800 text-lg">
                    {modalType === 'money' ? 'Donasi Dana' : 'Komitmen Barang'}
                  </h3>
                  <button onClick={handleCloseModal} className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 hover:border-red-200 transition">
                    <X size={16} />
                  </button>
                </div>

                <div className="p-6 overflow-y-auto">
                  <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 mb-6 flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl shrink-0 shadow-sm
                      ${modalType === 'money' ? 'bg-emerald-500 text-white' : 
                        modalType === 'general' ? 'bg-orange-500 text-white' : 'bg-blue-600 text-white'}`}>
                      {modalType === 'money' ? <Wallet size={20}/> : modalType === 'general' ? <PackageOpen size={20}/> : <Gift size={20}/>}
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">Anda mendonasikan:</p>
                      <h4 className="font-bold text-slate-800 leading-tight mb-1">
                        {modalType === 'specific' && selectedItem ? selectedItem.name : 
                        modalType === 'general' ? 'Barang Logistik Umum' : 'Dana Operasional'}
                      </h4>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin size={10}/> 
                        {modalType === 'specific' && selectedItem ? selectedItem.posko : 
                        modalType === 'money' ? 'Rekening Pusat TANGGAP' : 'Posko Terdekat'}
                      </p>
                    </div>
                  </div>

                  {modalType === 'money' && (
                    <div className="text-center mb-6">
                      <div className="bg-white p-3 border-2 border-dashed border-slate-200 rounded-xl inline-block hover:border-primary transition cursor-pointer group">
                        <div className="w-32 h-32 bg-slate-100 flex items-center justify-center text-slate-300 rounded-lg group-hover:bg-blue-50 transition">
                           <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" alt="QRIS" className="w-full h-full object-contain mix-blend-multiply opacity-80"/>
                        </div>
                      </div>
                      <br />
                      <p className="text-[10px] text-slate-400 mt-2 font-mono bg-slate-100 inline-block px-2 py-1 rounded">NMID: ID1020304050</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {modalType === 'general' && (
                      <div>
                        <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase">Jenis Barang</label>
                        <input type="text" className="w-full border border-slate-200 bg-slate-50/50 rounded-xl px-4 py-3 text-sm focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition" placeholder="Contoh: Baju Layak Pakai, Sembako..." required />
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase">
                        {modalType === 'money' ? 'Nominal (Rp)' : 'Jumlah Barang'}
                      </label>
                      <input 
                        type={modalType === 'money' || modalType === 'specific' ? "number" : "text"} 
                        className="w-full border border-slate-200 bg-slate-50/50 rounded-xl px-4 py-3 text-sm focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition font-semibold text-slate-700" 
                        placeholder={modalType === 'money' ? "50000" : modalType === 'general' ? "Misal: 2 Kardus" : "Masukkan jumlah"} 
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase">Nama Anda</label>
                        <input type="text" className="w-full border border-slate-200 bg-slate-50/50 rounded-xl px-4 py-3 text-sm focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition" placeholder="Hamba Allah" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase">WhatsApp</label>
                        <input type="tel" className="w-full border border-slate-200 bg-slate-50/50 rounded-xl px-4 py-3 text-sm focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition" placeholder="08..." required />
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      disabled={isLoading}
                      className="w-full mt-2 bg-primary text-white font-bold py-3.5 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-200 transform active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isLoading ? <Loader2 size={18} className="animate-spin"/> : (modalType === 'money' ? 'Konfirmasi Transfer' : 'Kirim Komitmen Donasi')}
                    </button>
                  </form>
                </div>
              </>
            )}
            
          </div>
        </div>
      )}
      <Footer/>
    </div>
  );
};

export default Logistics;