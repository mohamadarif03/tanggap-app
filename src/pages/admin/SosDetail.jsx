import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, User, Clock, Phone, ShieldAlert, Send, CheckCircle, Truck, AlertTriangle } from 'lucide-react';

const SosDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [statusStep, setStatusStep] = useState(2); 
  const [note, setNote] = useState('');

  const report = {
    id: id || 'SOS-2025-001',
    type: 'Banjir & Warga Terjebak',
    reporter: 'Budi Santoso',
    phone: '0812-3456-7890',
    location: 'Jl. Melati No. 5, Gayungan, Surabaya',
    coordinates: '-7.329241, 112.732731',
    time: '10:42 WIB (20 menit lalu)',
    description: 'Air naik cepat hingga setinggi dada orang dewasa (1.5m). Ada 2 lansia yang terjebak di lantai 2 dan butuh evakuasi perahu karet segera.',
    tags: ['Lansia', 'Arus Deras', 'Butuh Perahu'],
    urgency: 'CRITICAL',
    image: 'https://images.unsplash.com/photo-1544365558-35aa4afcf11f?q=80&w=600&auto=format&fit=crop',
    logs: [
      { time: '10:42', text: 'Laporan masuk ke sistem.', user: 'System' },
      { time: '10:45', text: 'Admin memverifikasi lokasi via WhatsApp.', user: 'Admin' },
      { time: '10:50', text: 'Tim SAR Alpha ditugaskan ke lokasi.', user: 'Admin' },
    ]
  };

  const handleSendNote = (e) => {
    e.preventDefault();
    if (!note) return;
    alert(`Catatan terkirim ke Tim Lapangan: "${note}"`);
    setNote('');
  };

  const updateStatus = (step) => {
    setStatusStep(step);
  };

  return (
    <div className="animate-[fadeIn_0.5s_ease-out]">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full transition">
          <ArrowLeft size={20} className="text-slate-500" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            Detail Penanganan #{report.id}
            {report.urgency === 'CRITICAL' && (
              <span className="bg-red-100 text-danger text-xs px-2 py-1 rounded-full border border-red-200 animate-pulse">
                URGENT
              </span>
            )}
          </h1>
          <p className="text-sm text-slate-500">Masuk pada: {report.time}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4 text-sm uppercase tracking-wider">Status Penanganan</h3>
            <div className="relative flex justify-between items-center z-0">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -z-10"></div>
              <div 
                className="absolute top-1/2 left-0 h-1 bg-primary -z-10 transition-all duration-500"
                style={{ width: `${((statusStep - 1) / 3) * 100}%` }}
              ></div>

              {[
                { step: 1, label: 'Laporan Masuk', icon: AlertTriangle },
                { step: 2, label: 'Verifikasi', icon: ShieldAlert },
                { step: 3, label: 'Tim OTW', icon: Truck },
                { step: 4, label: 'Selesai', icon: CheckCircle },
              ].map((item) => (
                <div key={item.step} className="flex flex-col items-center gap-2 bg-white px-2 cursor-pointer" onClick={() => updateStatus(item.step)}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300
                    ${statusStep >= item.step ? 'bg-primary border-primary text-white shadow-lg shadow-blue-200 scale-110' : 'bg-white border-slate-200 text-slate-300'}`}>
                    <item.icon size={16} />
                  </div>
                  <span className={`text-[10px] font-bold ${statusStep >= item.step ? 'text-primary' : 'text-slate-400'}`}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="h-64 w-full relative group">
              <img src={report.image} className="w-full h-full object-cover" alt="Lokasi Bencana" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                <div className="text-white">
                  <p className="flex items-center gap-2 font-bold text-lg"><MapPin size={18} className="text-red-400"/> {report.location}</p>
                  <p className="text-xs text-slate-300 font-mono mt-1">GPS: {report.coordinates}</p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <h3 className="font-bold text-slate-800 mb-2">Deskripsi Situasi</h3>
              <p className="text-slate-600 leading-relaxed text-sm mb-4">{report.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {report.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg border border-slate-200">
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
                <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center text-primary">
                  <User size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase">Pelapor</p>
                  <p className="font-bold text-slate-800">{report.reporter}</p>
                </div>
                <div className="ml-auto">
                  <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-xs font-bold hover:bg-green-50 hover:text-green-600 hover:border-green-200 transition shadow-sm">
                    <Phone size={14} /> Hubungi: {report.phone}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4 text-sm">Tugaskan Tim</h3>
            
            <div className="space-y-3 mb-4">
              <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl cursor-pointer hover:border-primary hover:bg-blue-50 transition group">
                <input type="radio" name="team" className="accent-primary" defaultChecked />
                <div className="flex-1">
                  <div className="flex justify-between">
                    <span className="font-bold text-sm text-slate-700">Tim SAR Alpha</span>
                    <span className="text-[10px] bg-green-100 text-green-600 px-2 py-0.5 rounded-full font-bold">Ready</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5"><MapPin size={10} className="inline mr-1"/> 2.1 km dari lokasi</p>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl cursor-pointer hover:border-primary hover:bg-blue-50 transition group">
                <input type="radio" name="team" className="accent-primary" />
                <div className="flex-1">
                  <div className="flex justify-between">
                    <span className="font-bold text-sm text-slate-700">Tim Medis PMI</span>
                    <span className="text-[10px] bg-yellow-100 text-yellow-600 px-2 py-0.5 rounded-full font-bold">Sibuk</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5"><MapPin size={10} className="inline mr-1"/> 4.5 km dari lokasi</p>
                </div>
              </label>
            </div>

            <button className="w-full bg-slate-800 text-white py-3 rounded-xl font-bold text-sm hover:bg-slate-700 transition shadow-lg">
              Update Penugasan
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[400px]">
            <div className="p-4 border-b border-slate-100 bg-slate-50/50">
              <h3 className="font-bold text-slate-800 text-sm">Log Aktivitas & Koordinasi</h3>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {report.logs.map((log, idx) => (
                <div key={idx} className="flex gap-3 text-sm">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold
                    ${log.user === 'System' ? 'bg-slate-100 text-slate-500' : 'bg-blue-100 text-primary'}`}>
                    {log.user.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-bold text-slate-700">{log.user}</span>
                      <span className="text-[10px] text-slate-400">{log.time}</span>
                    </div>
                    <p className="text-slate-600 leading-snug">{log.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 border-t border-slate-100">
              <form onSubmit={handleSendNote} className="relative">
                <input 
                  type="text" 
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ketik instruksi..." 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-12 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition"
                />
                <button type="submit" className="absolute right-2 top-2 p-1.5 bg-primary text-white rounded-lg hover:bg-blue-600 transition">
                  <Send size={14} />
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SosDetail;