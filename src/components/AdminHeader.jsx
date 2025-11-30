import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Menu, Check, AlertTriangle, Info, MessageSquare, User, Settings, LogOut, HelpCircle, ChevronDown } from 'lucide-react';

const AdminHeader = () => {
  const navigate = useNavigate();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'SOS Darurat: Banjir', desc: 'Laporan baru masuk dari Kec. Gayungan.', time: 'Baru saja', type: 'sos', read: false },
    { id: 2, title: 'Stok Menipis', desc: 'Stok Air Mineral di Posko A sisa 10%.', time: '5 menit lalu', type: 'info', read: false },
    { id: 3, title: 'Pesan dari Relawan', desc: 'Budi: "Tenda pleton sudah terpasang."', time: '1 jam lalu', type: 'message', read: false },
    { id: 4, title: 'Sistem Update', desc: 'Maintenance server dijadwalkan nanti malam.', time: '1 hari lalu', type: 'info', read: true }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const toggleNotif = () => {
    setIsNotifOpen(!isNotifOpen);
    if (isProfileOpen) setIsProfileOpen(false);
  };

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
    if (isNotifOpen) setIsNotifOpen(false); 
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const handleLogout = () => {
    alert('Anda telah keluar.');
    navigate('/login');
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getNotifIcon = (type) => {
    switch(type) {
      case 'sos': return <AlertTriangle size={16} className="text-white" />;
      case 'message': return <MessageSquare size={16} className="text-white" />;
      default: return <Info size={16} className="text-white" />;
    }
  };

  const getNotifColor = (type) => {
    switch(type) {
      case 'sos': return 'bg-red-500';
      case 'message': return 'bg-blue-500';
      default: return 'bg-slate-400';
    }
  };

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 h-20 flex items-center justify-between px-8 sticky top-0 z-30">
      
      <div className="flex items-center gap-4">
        <button className="md:hidden text-slate-500 hover:text-slate-800">
          <Menu size={24} />
        </button>
        <div className="hidden sm:block">
          <h2 className="font-bold text-xl text-slate-800">Overview Situasi</h2>
          <p className="text-xs text-slate-500">Update terakhir: Real-time</p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        
        <div className="hidden md:flex items-center gap-2 bg-red-50 border border-red-100 px-4 py-2 rounded-full">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-danger"></span>
          </span>
          <span className="text-xs font-bold text-danger tracking-wide">STATUS AWAS (LEVEL 3)</span>
        </div>

        <div className="h-8 w-px bg-slate-200"></div>

        <div className="relative" ref={notifRef}>
          <button 
            onClick={toggleNotif}
            className={`relative text-slate-400 hover:text-slate-600 transition p-1.5 rounded-lg ${isNotifOpen ? 'bg-slate-100 text-slate-600' : ''}`}
          >
            <Bell size={24} />
            {unreadCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-danger text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white transform scale-100 transition-transform">
                {unreadCount}
              </span>
            )}
          </button>

          {isNotifOpen && (
            <div className="absolute right-0 top-12 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden transform transition-all animate-[fadeIn_0.2s_ease-out] z-50">
              <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex justify-between items-center">
                <h3 className="font-bold text-slate-800 text-sm">Notifikasi</h3>
                {unreadCount > 0 && (
                  <button onClick={markAllAsRead} className="text-[10px] font-bold text-primary hover:text-blue-700 flex items-center gap-1 transition">
                    <Check size={12} /> Tandai dibaca
                  </button>
                )}
              </div>
              <div className="max-h-[400px] overflow-y-auto">
                {notifications.map((notif) => (
                  <div key={notif.id} className={`px-4 py-3 border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition flex gap-3 relative ${!notif.read ? 'bg-blue-50/30' : ''}`}>
                    <div className={`w-8 h-8 rounded-full ${getNotifColor(notif.type)} flex items-center justify-center shrink-0 mt-1 shadow-sm`}>
                      {getNotifIcon(notif.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className={`text-sm ${!notif.read ? 'font-bold text-slate-800' : 'font-medium text-slate-600'}`}>{notif.title}</h4>
                        <span className="text-[10px] text-slate-400 whitespace-nowrap ml-2">{notif.time}</span>
                      </div>
                      <p className={`text-xs mt-0.5 leading-snug ${!notif.read ? 'text-slate-600' : 'text-slate-400'}`}>{notif.desc}</p>
                    </div>
                    {!notif.read && <div className="absolute right-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-primary rounded-full"></div>}
                  </div>
                ))}
              </div>
              <div className="bg-slate-50 px-4 py-2 border-t border-slate-100 text-center">
                <button className="text-xs font-bold text-slate-500 hover:text-primary transition">Lihat Semua</button>
              </div>
            </div>
          )}
        </div>

        <div className="relative" ref={profileRef}>
          <button 
            onClick={toggleProfile}
            className={`flex items-center gap-3 cursor-pointer p-2 rounded-xl transition border border-transparent ${isProfileOpen ? 'bg-white border-slate-200 shadow-sm' : 'hover:bg-slate-50'}`}
          >
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-800">Koordinator</p>
              <p className="text-[10px] text-slate-500">Posko Pusat</p>
            </div>
            <div className="relative">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" 
                className="w-10 h-10 rounded-full border-2 border-white shadow-sm bg-white"
                alt="Admin Avatar"
              />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <ChevronDown size={16} className={`text-slate-400 transition-transform duration-300 ${isProfileOpen ? 'rotate-180' : ''}`} />
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 top-16 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden transform transition-all animate-[fadeIn_0.2s_ease-out] z-50 origin-top-right">
              
              <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Akun Saya</p>
                <div className="flex items-center gap-2">
                   <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">A</div>
                   <div>
                      <p className="text-sm font-bold text-slate-800">Admin Utama</p>
                      <p className="text-[10px] text-slate-500">admin@tanggap.id</p>
                   </div>
                </div>
              </div>

              <div className="p-2">
                <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary rounded-lg transition-colors group">
                  <User size={16} className="text-slate-400 group-hover:text-primary transition-colors"/> Profil Saya
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary rounded-lg transition-colors group">
                  <Settings size={16} className="text-slate-400 group-hover:text-primary transition-colors"/> Pengaturan
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary rounded-lg transition-colors group">
                  <HelpCircle size={16} className="text-slate-400 group-hover:text-primary transition-colors"/> Bantuan & Support
                </button>
              </div>

              <div className="h-px bg-slate-100 my-1 mx-2"></div>

              <div className="p-2">
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-2 text-sm font-bold text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <LogOut size={16} /> Keluar
                </button>
              </div>

            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default AdminHeader;