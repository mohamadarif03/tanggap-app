import React, { useState, useEffect } from 'react';
import { 
  Check, X, Image as ImageIcon, Wallet, Box, Truck, Ban, 
  ChevronLeft, ChevronRight, AlertTriangle, CheckCircle, XCircle 
} from 'lucide-react';

const Verification = () => {
  const [activeTab, setActiveTab] = useState('pending');
  const [activeModal, setActiveModal] = useState(null); 
  const [selectedItem, setSelectedItem] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' }); 

  const itemsPerPage = 5;

  const donations = [
    { id: 1, name: 'Budi Santoso', phone: '0812-3456-7890', initial: 'BS', color: 'bg-blue-100 text-blue-600', type: 'Dana Tunai', typeIcon: Wallet, typeColor: 'bg-blue-50 text-blue-600 border-blue-100', amount: 'Rp 500.000', proof: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=300', time: 'Baru saja', status: 'pending' },
    { id: 2, name: 'Siti Rahma', phone: '0857-9999-8888', initial: 'SR', color: 'bg-orange-100 text-orange-600', type: 'Logistik', typeIcon: Box, typeColor: 'bg-orange-50 text-orange-600 border-orange-100', amount: '10 Pak Popok (M)', proof: null, time: '5 menit lalu', status: 'pending' },
    { id: 3, name: 'Hamba Allah', phone: '0811-2233-4455', initial: 'HA', color: 'bg-purple-100 text-purple-600', type: 'Barang Umum', typeIcon: Truck, typeColor: 'bg-purple-50 text-purple-600 border-purple-100', amount: '2 Dus Pakaian', proof: 'https://images.unsplash.com/photo-1520004434532-668416a08753?q=80&w=300', time: '10 menit lalu', status: 'pending' },
    { id: 4, name: 'Ahmad Z.', phone: '0812-1111-2222', initial: 'AZ', color: 'bg-emerald-100 text-emerald-600', type: 'Dana Tunai', typeIcon: Wallet, typeColor: 'bg-emerald-50 text-emerald-600 border-emerald-100', amount: 'Rp 100.000', proof: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=300', time: '1 Jam Lalu', status: 'history' },
    { id: 5, name: 'Rina Wati', phone: '0813-3333-4444', initial: 'RW', color: 'bg-pink-100 text-pink-600', type: 'Dana Tunai', typeIcon: Wallet, typeColor: 'bg-pink-50 text-pink-600 border-pink-100', amount: 'Rp 250.000', proof: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=300', time: '2 Jam Lalu', status: 'pending' },
    { id: 6, name: 'PT Maju Jaya', phone: '021-555-6666', initial: 'PT', color: 'bg-slate-100 text-slate-600', type: 'Logistik', typeIcon: Box, typeColor: 'bg-slate-50 text-slate-600 border-slate-200', amount: '50 Dus Mie Instan', proof: 'https://images.unsplash.com/photo-1520004434532-668416a08753?q=80&w=300', time: 'Hari ini', status: 'history' },
    { id: 7, name: 'Doni K.', phone: '0819-8888-7777', initial: 'DK', color: 'bg-red-100 text-red-600', type: 'Dana Tunai', typeIcon: Wallet, typeColor: 'bg-red-50 text-red-600 border-red-100', amount: 'Rp 50.000', proof: null, time: 'Kemarin', status: 'rejected' },
    { id: 8, name: 'Kurnia Meiga', phone: '0812-0000-9999', initial: 'KM', color: 'bg-teal-100 text-teal-600', type: 'Barang Umum', typeIcon: Truck, typeColor: 'bg-teal-50 text-teal-600 border-teal-100', amount: 'Obat-obatan', proof: 'https://images.unsplash.com/photo-1520004434532-668416a08753?q=80&w=300', time: 'Kemarin', status: 'pending' },
    { id: 9, name: 'Haryono', phone: '0852-1234-5678', initial: 'HY', color: 'bg-indigo-100 text-indigo-600', type: 'Dana Tunai', typeIcon: Wallet, typeColor: 'bg-indigo-50 text-indigo-600 border-indigo-100', amount: 'Rp 1.000.000', proof: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=300', time: '2 Hari Lalu', status: 'history' },
    { id: 10, name: 'Desi Ratna', phone: '0877-6666-5555', initial: 'DR', color: 'bg-yellow-100 text-yellow-600', type: 'Dana Tunai', typeIcon: Wallet, typeColor: 'bg-yellow-50 text-yellow-600 border-yellow-100', amount: 'Rp 5.000.000', proof: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=300', time: 'Minggu Lalu', status: 'rejected' }
  ];

  const filteredData = donations.filter(item => item.status === activeTab);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const currentData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  useEffect(() => { setCurrentPage(1); }, [activeTab]);

  const customStyles = `
    @keyframes slideUpFade { 0% { opacity: 0; transform: translateY(10px); } 100% { opacity: 1; transform: translateY(0); } }
    @keyframes backdropIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes modalPop { 0% { opacity: 0; transform: scale(0.95) translateY(10px); } 100% { opacity: 1; transform: scale(1) translateY(0); } }
    @keyframes toastSlideDown { 0% { opacity: 0; transform: translateY(-20px) translateX(-50%); } 100% { opacity: 1; transform: translateY(0) translateX(-50%); } }
    
    .animate-list { animation: slideUpFade 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
    .modal-backdrop-active { animation: backdropIn 0.3s ease-out forwards; }
    .modal-content-active { animation: modalPop 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    .toast-active { animation: toastSlideDown 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
  `;

  const openModal = (type, item) => {
    setSelectedItem(item);
    setActiveModal(type);
  };

  const closeModal = () => {
    setActiveModal(null);
    setTimeout(() => setSelectedItem(null), 200);
  };

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3000);
  };

  const handleConfirmAction = () => {
    const isApprove = activeModal === 'approve';
    
    closeModal();

    setTimeout(() => {
      if (isApprove) {
        showToast(`Donasi dari ${selectedItem.name} berhasil diverifikasi!`, 'success');
      } else {
        showToast(`Donasi dari ${selectedItem.name} telah ditolak.`, 'error');
      }
    }, 300);
  };

  return (
    <div className="font-sans text-slate-600 p-4 min-h-screen bg-slate-50/50 relative">
      <style>{customStyles}</style>

      {toast.show && (
        <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-[100] toast-active">
          <div className={`flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl border bg-white min-w-[320px] max-w-md
            ${toast.type === 'success' ? 'border-emerald-100' : 'border-red-100'}
          `}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0
              ${toast.type === 'success' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}
            `}>
              {toast.type === 'success' ? <CheckCircle size={20} /> : <XCircle size={20} />}
            </div>

            <div className="flex-1">
              <h4 className={`text-sm font-bold ${toast.type === 'success' ? 'text-emerald-700' : 'text-red-700'}`}>
                {toast.type === 'success' ? 'Berhasil' : 'Ditolak'}
              </h4>
              <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                {toast.message}
              </p>
            </div>

            <button 
              onClick={() => setToast(prev => ({ ...prev, show: false }))}
              className="text-slate-300 hover:text-slate-500 transition"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="animate-list opacity-0" style={{ animationDelay: '0ms' }}>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Verifikasi Donasi</h2>
          <p className="text-sm text-slate-500 mt-1">
            Posko Gayungan • <span className="font-bold text-blue-600">{donations.filter(d => d.status === 'pending').length} Menunggu Verifikasi</span>
          </p>
        </div>
      </div>

      <div className="flex gap-2 mb-6 border-b border-slate-200 animate-list opacity-0" style={{ animationDelay: '100ms' }}>
        {[
          { id: 'pending', label: 'Perlu Verifikasi', count: donations.filter(d => d.status === 'pending').length },
          { id: 'history', label: 'Diterima (History)', count: null },
          { id: 'rejected', label: 'Ditolak', count: null }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-3 px-4 text-sm font-bold border-b-2 transition-all flex items-center gap-2 relative top-[2px]
              ${activeTab === tab.id 
                ? 'text-blue-600 border-blue-600' 
                : 'text-slate-500 border-transparent hover:text-slate-700 hover:border-slate-300'}`}
          >
            {tab.label}
            {tab.count !== null && (
              <span className={`text-[10px] px-2 py-0.5 rounded-full transition-colors ${activeTab === tab.id ? 'bg-blue-100 text-blue-600' : 'bg-slate-200 text-slate-500'}`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-list opacity-0" style={{ animationDelay: '200ms' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-400 uppercase bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 font-bold">Donatur</th>
                <th className="px-6 py-4 font-bold">Jenis Donasi</th>
                <th className="px-6 py-4 font-bold">Nominal / Barang</th>
                <th className="px-6 py-4 font-bold">Bukti</th>
                <th className="px-6 py-4 font-bold">Waktu</th>
                <th className="px-6 py-4 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {currentData.length > 0 ? (
                currentData.map((item, index) => (
                  <tr key={item.id} className="hover:bg-blue-50/30 transition group animate-list opacity-0" style={{ animationDelay: `${300 + (index * 50)}ms` }}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full ${item.color} flex items-center justify-center font-bold text-xs shadow-sm ring-2 ring-white`}>
                          {item.initial}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">{item.name}</p>
                          <p className="text-[11px] text-slate-400 font-mono">{item.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold border ${item.typeColor}`}>
                        <item.typeIcon size={12} /> {item.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-700">
                      {item.amount}
                    </td>
                    <td className="px-6 py-4">
                      {item.proof ? (
                        <button 
                          onClick={() => openModal('view_proof', item)}
                          className="text-xs border border-slate-200 bg-white hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 text-slate-500 px-3 py-1.5 rounded-lg flex items-center gap-2 transition shadow-sm group/btn transform hover:-translate-y-0.5"
                        >
                          <ImageIcon size={14} className="group-hover/btn:scale-110 transition-transform"/> Lihat Bukti
                        </button>
                      ) : (
                        <span className="text-xs border border-slate-100 bg-slate-50 text-slate-400 px-3 py-1.5 rounded-lg flex items-center gap-2 w-fit cursor-not-allowed">
                          <Ban size={14} /> Tanpa Foto
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-400">{item.time}</td>
                    <td className="px-6 py-4 text-right">
                      {item.status === 'pending' ? (
                        <div className="flex justify-end gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => openModal('approve', item)}
                            className="bg-emerald-500 hover:bg-emerald-600 text-white w-8 h-8 rounded-lg flex items-center justify-center transition shadow-lg shadow-emerald-500/20 hover:scale-110" 
                            title="Verifikasi Sah"
                          >
                            <Check size={16} strokeWidth={3} />
                          </button>
                          <button 
                            onClick={() => openModal('reject', item)}
                            className="bg-white border border-slate-200 text-slate-400 hover:text-red-500 hover:bg-red-50 hover:border-red-200 w-8 h-8 rounded-lg flex items-center justify-center transition hover:scale-110" 
                            title="Tolak"
                          >
                            <X size={16} strokeWidth={3} />
                          </button>
                        </div>
                      ) : (
                        <span className={`text-xs font-bold px-3 py-1 rounded-full 
                          ${item.status === 'history' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-red-50 text-red-600 border border-red-100'}`}>
                          {item.status === 'history' ? 'Terverifikasi' : 'Ditolak'}
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-12 text-slate-400">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
                        <Box size={24} />
                      </div>
                      <p>Tidak ada data donasi untuk status ini.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-white">
          <p className="text-xs text-slate-500">
            Menampilkan <span className="font-bold text-slate-700">{currentData.length}</span> dari <span className="font-bold text-slate-700">{filteredData.length}</span> data
          </p>
          <div className="flex gap-2">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex items-center gap-1 px-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 rounded-lg text-xs font-bold transition
                    ${currentPage === page 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' 
                      : 'text-slate-500 hover:bg-slate-50'}`}
                >
                  {page}
                </button>
              ))}
            </div>
            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages || totalPages === 0}
              className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          <div 
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[3px] modal-backdrop-active"
            onClick={closeModal}
          ></div>

          <div 
            key={activeModal} 
            className={`
              relative w-full bg-white rounded-2xl shadow-2xl overflow-hidden modal-content-active z-10
              ${activeModal === 'view_proof' ? 'max-w-md' : 'max-w-sm'}
            `}
          >
            {activeModal === 'view_proof' && selectedItem && (
              <>
                <button onClick={closeModal} className="absolute top-4 right-4 w-8 h-8 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition z-20 backdrop-blur-md">
                  <X size={18} />
                </button>
                <div className="bg-slate-100 h-80 flex items-center justify-center relative overflow-hidden group">
                  <img src={selectedItem.proof} alt="Bukti Transfer" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
                  <div className="absolute bottom-5 left-6 text-white">
                    <p className="text-[10px] font-bold opacity-80 uppercase tracking-wider mb-1">Bukti Lampiran</p>
                    <div className="h-0.5 w-10 bg-white/50 rounded-full"></div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Donatur</p>
                      <h3 className="font-bold text-slate-800 text-lg leading-tight">{selectedItem.name}</h3>
                      <p className="text-xs text-slate-500 mt-1">{selectedItem.type}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Total</p>
                      <h3 className="font-bold text-blue-600 text-lg leading-tight">{selectedItem.amount}</h3>
                    </div>
                  </div>
                  {selectedItem.status === 'pending' && (
                    <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 mt-4">
                      <button onClick={() => openModal('reject', selectedItem)} className="py-3 rounded-xl font-bold text-sm text-slate-500 hover:text-red-600 hover:bg-red-50 border border-transparent hover:border-red-100 transition">
                        Tolak
                      </button>
                      <button onClick={() => openModal('approve', selectedItem)} className="bg-blue-600 text-white py-3 rounded-xl font-bold text-sm hover:bg-blue-700 transition shadow-lg shadow-blue-600/20">
                        Verifikasi
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}

            {activeModal === 'approve' && selectedItem && (
              <div className="p-8 text-center">
                <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-[bounce_1s_infinite]">
                  <Check size={40} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Terima Donasi?</h3>
                <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                  Anda akan memverifikasi donasi dari <br/>
                  <strong className="text-slate-800">{selectedItem.name}</strong> sebesar <strong className="text-slate-800">{selectedItem.amount}</strong>.
                </p>
                <div className="flex flex-col gap-3">
                  <button onClick={handleConfirmAction} className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-emerald-500/30 transition-all transform hover:scale-[1.02]">
                    Ya, Verifikasi Sekarang
                  </button>
                  <button onClick={closeModal} className="w-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 py-3.5 rounded-xl font-bold text-sm transition-colors">
                    Batal
                  </button>
                </div>
              </div>
            )}

            {activeModal === 'reject' && selectedItem && (
              <div className="p-8 text-center">
                <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-[bounce_1s_infinite]">
                  <AlertTriangle size={36} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Tolak Donasi Ini?</h3>
                <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                  Donasi dari <strong className="text-slate-800">{selectedItem.name}</strong> akan ditandai sebagai tidak valid. Tindakan ini tidak dapat dibatalkan.
                </p>
                <div className="flex flex-col gap-3">
                  <button onClick={handleConfirmAction} className="w-full bg-red-500 hover:bg-red-600 text-white py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-red-500/30 transition-all transform hover:scale-[1.02]">
                    Ya, Tolak Donasi
                  </button>
                  <button onClick={closeModal} className="w-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 py-3.5 rounded-xl font-bold text-sm transition-colors">
                    Batalkan
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Verification;