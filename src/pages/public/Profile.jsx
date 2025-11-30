import React, { useState } from 'react';
import PublicNavbar from '../../components/PublicNavbar';
import Footer from '../../components/Footer';
import { 
  Camera, Check, MapPin, Star, Coins, User, Phone, 
  Filter, Box, Truck, ChevronRight, AlertTriangle 
} from 'lucide-react';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('donasi');

  const userData = {
    name: 'Budi Santoso',
    role: 'Warga',
    location: 'Gayungan, Surabaya',
    completion: 85,
    level: 3,
    points: 450,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'
  };

  const emergencyContacts = [
    { name: 'Istri (Siti)', phone: '0812-3456-7890' },
    { name: 'Kakak (Andi)', phone: '0899-8877-6655' }
  ];

  const donations = [
    { id: 1, title: '10 Selimut Tebal', date: '27 Nov 2025', to: 'Posko Balai Desa A', status: 'Diterima', points: 50, type: 'item' },
    { id: 2, title: '2 Dus Mie Instan', date: 'Hari ini, 09:00', pickup: 'Jl. Mawar No. 4', type: 'delivery' },
    { id: 3, title: 'Uang Tunai Rp 100rb', date: 'Kemarin', to: 'Dana Operasional', status: 'Verifikasi', points: 10, type: 'money' }
  ];

  const reports = [
    { id: 1, title: 'Laporan SOS: Banjir', date: '20 Nov 2025', loc: 'Kec. Gayungan', status: 'Selesai', color: 'blue' },
    { id: 2, title: 'Laporan SOS: Kebakaran', date: '10 Okt 2024', loc: 'Pasar Wonokromo', status: 'Selesai', color: 'red' }
  ];

  const customStyles = `
    /* 1. Cinematic Fade Up (Gerakan lambat & smooth) */
    @keyframes fadeUpSmooth {
      0% { 
        opacity: 0; 
        transform: translateY(40px) scale(0.96); 
      }
      100% { 
        opacity: 1; 
        transform: translateY(0) scale(1); 
      }
    }

    /* 2. Floating Background (Agar tidak kaku) */
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-20px); }
    }

    .animate-enter { 
      opacity: 0; /* Hidden by default */
      animation: fadeUpSmooth 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; 
    }

    .animate-float { animation: float 8s ease-in-out infinite; }

    /* Staggered Delays (Urutan Masuk) */
    .delay-0 { animation-delay: 0ms; }
    .delay-100 { animation-delay: 150ms; }
    .delay-200 { animation-delay: 300ms; }
    .delay-300 { animation-delay: 450ms; }
    
    /* Hover Lift Effect (Fisika kartu) */
    .hover-lift {
      transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.4s ease;
    }
    .hover-lift:hover {
      transform: translateY(-5px);
      box-shadow: 0 15px 30px -10px rgba(0, 0, 0, 0.1);
    }
  `;

  return (
    <div className="bg-slate-50 font-sans text-slate-600 min-h-screen selection:bg-blue-600 selection:text-white relative overflow-hidden">
      <style>{customStyles}</style>
      <PublicNavbar />

      <div className="absolute top-0 left-0 w-full h-[800px] overflow-hidden pointer-events-none z-0">
         <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-[100px] animate-float"></div>
         <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] bg-cyan-100/50 rounded-full blur-[80px] animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <main className="max-w-5xl mx-auto px-4 pt-32 pb-20 relative z-10">
        
        <div className="grid md:grid-cols-3 gap-8">

          <div className="md:col-span-1 space-y-6">
            
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-white p-6 text-center relative overflow-hidden group animate-enter delay-0 hover-lift">
              <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-br from-blue-600 to-cyan-500"></div>
              
              <button className="absolute top-4 right-4 bg-white/20 backdrop-blur-md border border-white/30 text-white p-2 rounded-full hover:bg-white/40 transition z-10">
                <Camera size={16} />
              </button>

              <div className="relative w-32 h-32 mx-auto mt-10 bg-white rounded-full p-1.5 border-4 border-white shadow-lg">
                <img src={userData.avatar} alt="Profile" className="rounded-full w-full h-full object-cover" />
                <div className="absolute bottom-2 right-2 w-7 h-7 bg-emerald-500 border-4 border-white rounded-full flex items-center justify-center text-white shadow-sm" title="Online"></div>
              </div>

              <div className="mt-4">
                <h2 className="text-2xl font-extrabold text-slate-800">{userData.name}</h2>
                <div className="flex items-center justify-center gap-2 mt-1">
                  <span className="text-sm font-medium text-slate-500">{userData.role}</span>
                  <div className="bg-blue-100 p-0.5 rounded-full"><Check size={12} className="text-blue-600" /></div>
                </div>
                <p className="text-xs text-slate-400 mt-2 mb-6 flex items-center justify-center gap-1">
                  <MapPin size={12} /> {userData.location}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-blue-50/50 rounded-2xl p-3 border border-blue-100 flex flex-col items-center justify-center gap-1 group/stat">
                    <Star size={18} className="text-blue-600 group-hover/stat:scale-110 transition-transform"/>
                    <span className="text-xs font-bold text-blue-700">Level {userData.level}</span>
                </div>
                <div className="bg-yellow-50/50 rounded-2xl p-3 border border-yellow-100 flex flex-col items-center justify-center gap-1 group/stat cursor-pointer hover:bg-yellow-50 transition">
                    <Coins size={18} className="text-yellow-600 group-hover/stat:scale-110 transition-transform"/>
                    <span className="text-xs font-bold text-yellow-700">{userData.points} Poin</span>
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl p-4 text-left border border-slate-100">
                <div className="flex justify-between text-xs font-bold text-slate-700 mb-2">
                  <span>Kelengkapan Data</span>
                  <span className="text-blue-600">{userData.completion}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${userData.completion}%` }}></div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-lg shadow-slate-200/50 border border-white p-6 animate-enter delay-100 hover-lift">
              <div className="flex justify-between items-center mb-5">
                <h3 className="font-bold text-slate-800 text-sm uppercase flex items-center gap-2">
                  <span className="p-1.5 bg-red-100 text-red-500 rounded-lg"><Phone size={14} /></span> Kontak Darurat
                </h3>
                <button className="text-xs text-blue-600 font-bold hover:bg-blue-50 px-2 py-1 rounded-lg transition">+ Tambah</button>
              </div>
              <div className="space-y-3">
                {emergencyContacts.map((contact, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-slate-50/80 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-md transition-all duration-300 cursor-pointer group">
                    <div className="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-400 flex items-center justify-center group-hover:bg-red-500 group-hover:text-white group-hover:border-red-500 transition-colors">
                      <User size={16} />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-bold text-slate-700">{contact.name}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{contact.phone}</p>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400"><ChevronRight size={16}/></div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          <div className="md:col-span-2">
            
            <div className="flex items-center justify-between mb-6 animate-enter delay-200">
              <h2 className="text-2xl font-extrabold text-slate-800">Aktivitas Saya</h2>
              <button className="text-xs bg-white border border-slate-200 px-4 py-2 rounded-xl font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition flex items-center gap-2 shadow-sm">
                <Filter size={14} /> Filter
              </button>
            </div>

            <div className="bg-slate-200/50 p-1.5 rounded-2xl mb-8 inline-flex w-full md:w-auto animate-enter delay-200">
              <div className="relative flex w-full">
                  <div className={`absolute top-0 bottom-0 w-1/2 bg-white rounded-xl shadow-sm transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${activeTab === 'donasi' ? 'left-0' : 'left-1/2'}`}></div>
                  
                  <button 
                    onClick={() => setActiveTab('donasi')}
                    className={`relative z-10 flex-1 md:flex-none px-8 py-2.5 font-bold text-sm rounded-xl transition-colors duration-300 flex items-center justify-center gap-2 ${activeTab === 'donasi' ? 'text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    Riwayat Donasi <span className={`text-[10px] px-2 py-0.5 rounded-full transition-colors ${activeTab === 'donasi' ? 'bg-blue-100 text-blue-600' : 'bg-slate-300 text-slate-600'}`}>5</span>
                  </button>
                  <button 
                    onClick={() => setActiveTab('sos')}
                    className={`relative z-10 flex-1 md:flex-none px-8 py-2.5 font-bold text-sm rounded-xl transition-colors duration-300 flex items-center justify-center gap-2 ${activeTab === 'sos' ? 'text-red-600' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    Laporan SOS <span className={`text-[10px] px-2 py-0.5 rounded-full transition-colors ${activeTab === 'sos' ? 'bg-red-100 text-red-600' : 'bg-slate-300 text-slate-600'}`}>2</span>
                  </button>
              </div>
            </div>

            <div className="space-y-4">
              
              {activeTab === 'donasi' && donations.map((item, index) => (
                <div 
                    key={item.id} 
                    className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 group cursor-pointer relative overflow-hidden animate-enter hover-lift"
                    style={{ animationDelay: `${300 + (index * 100)}ms` }} // Staggered Delay Logic
                >
                  <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${item.type === 'item' ? 'bg-emerald-500' : item.type === 'money' ? 'bg-blue-500' : 'bg-amber-500'}`}></div>
                  
                  <div className="flex gap-5 items-start">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl shrink-0 transition-transform duration-300 group-hover:scale-110 shadow-sm
                        ${item.type === 'item' ? 'bg-emerald-50 text-emerald-600' : item.type === 'money' ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'}`}>
                        {item.type === 'item' ? <Box size={24}/> : item.type === 'money' ? <Coins size={24}/> : <Truck size={24}/>}
                      </div>

                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-bold text-slate-800 text-lg">{item.title}</h4>
                          <span className="text-xs font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-lg">{item.date}</span>
                        </div>
                        
                        {item.type === 'item' || item.type === 'money' ? (
                          <>
                            <p className="text-sm text-slate-500 mb-3">Tujuan: <span className="font-semibold text-slate-700">{item.to}</span></p>
                            <div className="flex gap-2">
                              <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-emerald-200 flex items-center gap-1">
                                <Check size={12} strokeWidth={3}/> {item.status.toUpperCase()}
                              </span>
                              {item.points && (
                                <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-slate-200 flex items-center gap-1">
                                    <Star size={10} className="fill-slate-400 text-slate-400" /> +{item.points} Poin
                                </span>
                              )}
                            </div>
                          </>
                        ) : (
                          <>
                            <p className="text-sm text-slate-500 mb-3">Penjemputan: <span className="font-semibold text-slate-700">{item.pickup}</span></p>
                            <div className="flex gap-2">
                              <button className="text-xs bg-slate-800 text-white px-3 py-1.5 rounded-lg font-bold hover:bg-slate-700 transition shadow-lg shadow-slate-200">Lacak Kurir</button>
                              <button className="text-xs border border-slate-200 text-slate-500 px-3 py-1.5 rounded-lg font-bold hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition">Batalkan</button>
                            </div>
                          </>
                        )}
                      </div>
                      <ChevronRight size={20} className="text-slate-300 self-center group-hover:text-blue-600 group-hover:translate-x-1 transition"/>
                  </div>
                </div>
              ))}

              {activeTab === 'sos' && reports.map((item, index) => (
                <div 
                    key={item.id} 
                    className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:border-red-200 transition-all duration-300 group cursor-pointer relative overflow-hidden animate-enter hover-lift"
                    style={{ animationDelay: `${300 + (index * 100)}ms` }}
                >
                  <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${item.color === 'blue' ? 'bg-blue-500' : 'bg-red-500'}`}></div>
                  
                  <div className="flex gap-5 items-start">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl shrink-0 transition-transform duration-300 group-hover:scale-110 shadow-sm
                        ${item.color === 'blue' ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-600'}`}>
                        <AlertTriangle size={24} />
                      </div>

                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-bold text-slate-800 text-lg">{item.title}</h4>
                          <span className="text-xs font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-lg">{item.date}</span>
                        </div>
                        <p className="text-sm text-slate-500 mb-3">Lokasi: <span className="font-semibold text-slate-700">{item.loc}</span></p>
                        <div className="flex gap-2">
                          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border flex items-center gap-1
                            ${item.color === 'blue' ? 'bg-blue-100 text-blue-700 border-blue-200' : 'bg-red-100 text-red-700 border-red-200'}`}>
                            <Check size={12} strokeWidth={3}/> SELESAI
                          </span>
                        </div>
                      </div>
                      <ChevronRight size={20} className="text-slate-300 self-center group-hover:text-red-500 group-hover:translate-x-1 transition"/>
                  </div>
                </div>
              ))}

            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Profile;