import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, X, ChevronLeft, ChevronRight } from 'lucide-react';

const Inventory = () => {
  const [activeModal, setActiveModal] = useState(null); 
  const [selectedItem, setSelectedItem] = useState(null);
  
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const inventoryItems = [
    { id: 1, name: 'Popok Bayi (M)', sku: '#8821', category: 'Perlengkapan Bayi', stock: 10, target: 100, percentage: 10, status: 'KRITIS', icon: 'fa-baby-carriage' },
    { id: 2, name: 'Air Mineral (Dus)', sku: '#8822', category: 'Makanan & Air', stock: 45, target: 100, percentage: 45, status: 'MENIPIS', icon: 'fa-bottle-water' },
    { id: 3, name: 'Beras (Karung 5kg)', sku: '#8823', category: 'Makanan & Air', stock: 120, target: 100, percentage: 100, status: 'SURPLUS', icon: 'fa-bowl-rice' },
    { id: 4, name: 'Mie Instan (Dus)', sku: '#8824', category: 'Makanan & Air', stock: 80, target: 100, percentage: 80, status: 'AMAN', icon: 'fa-utensils' },
    { id: 5, name: 'Obat Paracetamol', sku: '#8825', category: 'Obat-obatan', stock: 5, target: 50, percentage: 10, status: 'KRITIS', icon: 'fa-tablets' },
    { id: 6, name: 'Selimut Wool', sku: '#8826', category: 'Perlengkapan', stock: 30, target: 200, percentage: 15, status: 'KRITIS', icon: 'fa-bed' },
    { id: 7, name: 'Susu Formula Bayi', sku: '#8827', category: 'Perlengkapan Bayi', stock: 12, target: 60, percentage: 20, status: 'MENIPIS', icon: 'fa-prescription-bottle' },
    { id: 8, name: 'Pembalut Wanita', sku: '#8828', category: 'Kebersihan', stock: 150, target: 100, percentage: 100, status: 'AMAN', icon: 'fa-pump-soap' },
    { id: 9, name: 'Terpal 4x6 Meter', sku: '#8829', category: 'Perlengkapan', stock: 8, target: 50, percentage: 16, status: 'KRITIS', icon: 'fa-tent' },
    { id: 10, name: 'Minyak Goreng (2L)', sku: '#8830', category: 'Makanan & Air', stock: 55, target: 60, percentage: 91, status: 'AMAN', icon: 'fa-jar' }
  ];

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = inventoryItems.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(inventoryItems.length / itemsPerPage);

  const customStyles = `
    @keyframes slideUpFade {
      0% { opacity: 0; transform: translateY(10px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes backdropIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes modalPop {
      0% { opacity: 0; transform: scale(0.95) translateY(10px); }
      100% { opacity: 1; transform: scale(1) translateY(0); }
    }
    @keyframes toastSlideDown {
      0% { opacity: 0; transform: translateY(-20px) translateX(-50%); } 
      100% { opacity: 1; transform: translateY(0) translateX(-50%); } 
    }

    .animate-list { animation: slideUpFade 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
    .modal-backdrop-active { animation: backdropIn 0.3s ease-out forwards; }
    .modal-content-active { animation: modalPop 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    .toast-active { animation: toastSlideDown 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
  `;

  const openModal = (type, item = null) => {
    setSelectedItem(item);
    setActiveModal(type);
  };

  const closeModal = () => {
    setActiveModal(null);
    setTimeout(() => setSelectedItem(null), 200);
  };

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast(prev => ({ ...prev, show: false })), 3000);
  };

  const handleSave = () => {
    closeModal();
    setTimeout(() => showToast('Data stok berhasil diperbarui!', 'success'), 300);
  };

  const handleDelete = () => {
    closeModal();
    setTimeout(() => showToast('Item berhasil dihapus dari sistem.', 'error'), 300);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'KRITIS': return { text: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100', bar: 'bg-red-500' };
      case 'MENIPIS': return { text: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-100', bar: 'bg-yellow-500' };
      case 'AMAN': return { text: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100', bar: 'bg-emerald-500' };
      case 'SURPLUS': return { text: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100', bar: 'bg-blue-600' };
      default: return { text: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-100', bar: 'bg-slate-400' };
    }
  };

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') closeModal(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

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
                {toast.type === 'success' ? 'Berhasil' : 'Dihapus'}
              </h4>
              <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                {toast.message}
              </p>
            </div>
            <button onClick={() => setToast(prev => ({ ...prev, show: false }))} className="text-slate-300 hover:text-slate-500 transition">
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="animate-list opacity-0" style={{ animationDelay: '0ms' }}>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Stok Logistik</h2>
          <p className="text-slate-500 text-sm mt-1">Kelola ketersediaan barang bantuan di posko ini.</p>
        </div>

        <button 
          onClick={() => openModal('form', null)}
          className="animate-list opacity-0 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 transition-all flex items-center gap-2 transform active:scale-95 hover:-translate-y-0.5"
          style={{ animationDelay: '100ms' }}
        >
          <i className="fa-solid fa-plus"></i> Tambah Barang
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-list opacity-0" style={{ animationDelay: '200ms' }}>
        
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row gap-4 bg-white sticky top-0 z-10">
          <div className="relative flex-1 group">
            <i className="fa-solid fa-magnifying-glass absolute left-4 top-3.5 text-slate-400 text-sm group-focus-within:text-blue-600 transition-colors"></i>
            <input 
              type="text" 
              placeholder="Cari nama barang atau SKU..." 
              className="pl-11 pr-4 py-3 border border-slate-200 rounded-xl text-sm w-full focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition bg-slate-50 focus:bg-white"
            />
          </div>
          <div className="flex gap-3">
            <select className="border border-slate-200 rounded-xl px-4 py-3 text-sm bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-600/20 outline-none cursor-pointer font-medium text-slate-600 transition hover:border-blue-400">
              <option>Semua Kategori</option>
              <option>Makanan & Air</option>
              <option>Obat-obatan</option>
              <option>Perlengkapan</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-400 uppercase bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 font-bold">Barang</th>
                <th className="px-6 py-4 font-bold">Kategori</th>
                <th className="px-6 py-4 font-bold">Ketersediaan</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {currentItems.map((item, index) => {
                const colors = getStatusColor(item.status);
                const delay = 300 + (index * 50); 
                
                return (
                  <tr 
                    key={item.id} 
                    className="hover:bg-blue-50/30 transition-colors group animate-list opacity-0"
                    style={{ animationDelay: `${delay}ms` }}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg border ${colors.bg} ${colors.text} ${colors.border}`}>
                          <i className={`fa-solid ${item.icon}`}></i>
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{item.name}</p>
                          <p className="text-xs text-slate-400 font-mono">{item.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="w-40">
                        <div className="flex justify-between text-xs mb-1.5">
                          <span className="font-bold text-slate-700">{item.stock} Unit</span>
                          <span className="text-slate-400">Target: {item.target}</span>
                        </div>
                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${colors.bar}`} 
                            style={{ width: `${Math.min(item.percentage, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${colors.bg} ${colors.text} ${colors.border} border`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => openModal('form', item)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-600 hover:bg-blue-50 transition transform hover:scale-105"
                        >
                          <i className="fa-solid fa-pen text-xs"></i>
                        </button>
                        <button 
                          onClick={() => openModal('delete', item)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:text-red-600 hover:border-red-600 hover:bg-red-50 transition transform hover:scale-105"
                        >
                          <i className="fa-solid fa-trash text-xs"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-white">
          <p className="text-xs text-slate-500">
            Menampilkan <span className="font-bold text-slate-700">{indexOfFirstItem + 1}-{Math.min(indexOfLastItem, inventoryItems.length)}</span> dari <span className="font-bold text-slate-700">{inventoryItems.length}</span> barang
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
              disabled={currentPage === totalPages}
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
              relative w-full shadow-2xl rounded-2xl overflow-hidden bg-white modal-content-active z-10
              ${activeModal === 'delete' ? 'max-w-sm' : 'max-w-lg'}
            `}
          >
            
            {activeModal === 'form' && (
              <>
                <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10">
                  <h3 className="font-bold text-lg text-slate-800">
                    {selectedItem ? 'Edit Stok Barang' : 'Tambah Barang Baru'}
                  </h3>
                  <button onClick={closeModal} className="w-8 h-8 rounded-full bg-slate-50 hover:bg-red-50 text-slate-400 hover:text-red-500 flex items-center justify-center transition">
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                </div>

                <div className="p-6 space-y-5 bg-white max-h-[70vh] overflow-y-auto">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Nama Barang</label>
                    <input 
                      type="text" 
                      defaultValue={selectedItem?.name || ''}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition"
                      placeholder="Misal: Selimut Tebal"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Stok</label>
                      <input type="number" defaultValue={selectedItem?.stock || 10} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-600 outline-none focus:border-blue-600 transition" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Target</label>
                      <input type="number" defaultValue={selectedItem?.target || 100} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-600 outline-none focus:border-blue-600 transition" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-3 uppercase tracking-wide">Status</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['KRITIS', 'MENIPIS', 'AMAN'].map((status) => (
                        <label key={status} className="cursor-pointer group relative">
                          <input type="radio" name="status" className="peer sr-only" defaultChecked={selectedItem?.status === status} />
                          <div className={`border rounded-xl p-3 text-center transition-all duration-200
                            ${status === 'KRITIS' ? 'border-red-200 bg-red-50/50 hover:bg-red-100 peer-checked:bg-red-500 peer-checked:border-red-500 peer-checked:text-white text-red-600' : ''}
                            ${status === 'MENIPIS' ? 'border-yellow-200 bg-yellow-50/50 hover:bg-yellow-100 peer-checked:bg-yellow-500 peer-checked:border-yellow-500 peer-checked:text-white text-yellow-600' : ''}
                            ${status === 'AMAN' ? 'border-emerald-200 bg-emerald-50/50 hover:bg-emerald-100 peer-checked:bg-emerald-500 peer-checked:border-emerald-500 peer-checked:text-white text-emerald-600' : ''} 
                            peer-checked:shadow-lg peer-checked:scale-[1.02]`}>
                            <p className="text-xs font-bold">{status}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-2 bg-white flex gap-3">
                    {selectedItem && (
                      <button 
                        onClick={() => openModal('delete', selectedItem)}
                        className="px-4 py-3.5 rounded-xl border border-red-100 text-red-500 hover:bg-red-50 font-bold transition"
                      >
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    )}
                  <button onClick={handleSave} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-blue-600/20 transition-all transform active:scale-[0.98]">
                    Simpan Perubahan
                  </button>
                </div>
              </>
            )}

            {activeModal === 'delete' && (
              <div className="p-8 text-center bg-white">
                <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-[bounce_1s_infinite]">
                  <i className="fa-solid fa-triangle-exclamation text-3xl"></i>
                </div>
                
                <h3 className="text-xl font-bold text-slate-800 mb-2">Hapus Item Ini?</h3>
                <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                  Anda akan menghapus <strong className="text-slate-800">"{selectedItem?.name}"</strong>. 
                  <br/>Data yang dihapus tidak dapat dikembalikan.
                </p>

                <div className="flex flex-col gap-3">
                  <button 
                    onClick={handleDelete}
                    className="w-full bg-red-500 hover:bg-red-600 text-white py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-red-500/30 transition-all transform hover:scale-[1.02]"
                  >
                    Ya, Hapus Permanen
                  </button>
                  <button 
                    onClick={closeModal} 
                    className="w-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 py-3.5 rounded-xl font-bold text-sm transition-colors"
                  >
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

export default Inventory;