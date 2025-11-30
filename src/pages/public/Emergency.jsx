import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  X, AlertTriangle, Crosshair, MapPin, Camera, RotateCw, 
  Home, Flame, Activity, Truck, Check, ChevronRight, RadioTower 
} from 'lucide-react';

const Emergency = () => {
  const navigate = useNavigate();
  
  const [loadingLoc, setLoadingLoc] = useState(false);
  const [location, setLocation] = useState(null); 
  const [selectedDisaster, setSelectedDisaster] = useState(null);
  const [conditions, setConditions] = useState({
    vulnerable: false, 
    injured: false,    
    trapped: false     
  });
  const [photo, setPhoto] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const fileInputRef = useRef(null);

  const handleGetLocation = () => {
    setLoadingLoc(true);
    
    setTimeout(() => {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            setLocation({
              lat: position.coords.latitude,
              lng: position.coords.longitude,
              accuracy: position.coords.accuracy,
              address: `Lat: ${position.coords.latitude.toFixed(4)}, Long: ${position.coords.longitude.toFixed(4)}` 
            });
            setLoadingLoc(false);
          },
          (error) => {
            alert("Gagal mendapatkan lokasi. Pastikan GPS aktif.");
            setLoadingLoc(false);
          }
        );
      } else {
        alert("Browser Anda tidak mendukung Geolocation.");
        setLoadingLoc(false);
      }
    }, 1500);
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleCondition = (key) => {
    setConditions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = () => {
    if (!location) {
      alert("⚠️ Mohon aktifkan Lokasi (GPS) terlebih dahulu!");
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (!selectedDisaster) {
      alert("⚠️ Mohon pilih jenis bencana!");
      return;
    }

    setIsSuccess(true);
  };

  return (
    <div className="bg-[#020617] text-slate-200 font-sans min-h-screen pb-32 overflow-x-hidden selection:bg-red-500 selection:text-white relative">
      
      <header className="fixed top-0 w-full z-40 bg-[#020617]/90 backdrop-blur-md border-b border-red-900/50 transition-all duration-500">
        <div className="max-w-md mx-auto px-4 h-16 flex items-center justify-between">
          <button onClick={() => navigate('/')} className="flex items-center gap-2 text-slate-400 hover:text-white transition group">
            <X size={20} className="group-hover:rotate-90 transition-transform"/>
            <span className="text-sm font-medium">Batal</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <span className="font-bold text-red-500 tracking-wider animate-pulse">MODE DARURAT</span>
          </div>
          <div className="w-8"></div> 
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 pt-24 space-y-8">

        <section data-aos="fade-up">
          <h2 className="text-sm font-bold text-slate-400 mb-3 uppercase tracking-wide flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-xs">1</span> Lokasi Kejadian
          </h2>

          <div className="relative bg-slate-800 rounded-2xl p-1 overflow-hidden border border-slate-700">
            <div className="h-40 bg-slate-700 rounded-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/World_map_blank_without_borders.svg/1000px-World_map_blank_without_borders.svg.png')] bg-cover opacity-20 filter invert"></div>
              
              {loadingLoc && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 backdrop-blur-sm z-20">
                  <Crosshair className="text-red-500 animate-spin mb-2" size={32} />
                  <p className="text-xs text-slate-300 animate-pulse">Menghubungkan Satelit...</p>
                </div>
              )}

              {location && !loadingLoc && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
                  <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center animate-[ping_2s_infinite]"></div>
                  <MapPin className="text-red-500 drop-shadow-lg absolute" size={32} />
                </div>
              )}
            </div>

            <div className="p-3">
              {!location ? (
                <button 
                  onClick={handleGetLocation}
                  disabled={loadingLoc}
                  className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition active:scale-95 border border-slate-600 group"
                >
                  <Crosshair size={18} className={loadingLoc ? 'animate-spin' : ''} /> 
                  {loadingLoc ? 'Mendeteksi...' : 'Deteksi Lokasi Saya'}
                </button>
              ) : (
                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white shadow-lg shadow-green-500/20">
                      <Check size={16} strokeWidth={4} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-green-400">Lokasi Terkunci</p>
                      <p className="text-[10px] text-slate-400 font-mono">{location.address}</p>
                    </div>
                  </div>
                  <button onClick={handleGetLocation} className="text-slate-500 hover:text-white transition">
                    <RotateCw size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <section data-aos="fade-up" data-aos-delay="100">
          <h2 className="text-sm font-bold text-slate-400 mb-3 uppercase tracking-wide flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-xs">2</span> Jenis Bencana
          </h2>

          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'banjir', label: 'Banjir', icon: Home, color: 'border-red-500 text-red-500 bg-red-500/10' },
              { id: 'kebakaran', label: 'Kebakaran', icon: Flame, color: 'border-orange-500 text-orange-500 bg-orange-500/10' },
              { id: 'gempa', label: 'Gempa/Runtuh', icon: Activity, color: 'border-yellow-500 text-yellow-500 bg-yellow-500/10' },
              { id: 'medis', label: 'Darurat Medis', icon: Truck, color: 'border-blue-500 text-blue-500 bg-blue-500/10' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedDisaster(item.id)}
                className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all duration-300 group
                  ${selectedDisaster === item.id 
                    ? item.color 
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'}`}
              >
                <item.icon size={28} className={`transition-transform duration-300 ${selectedDisaster === item.id ? 'scale-110' : 'group-hover:scale-110'}`} />
                <span className="font-bold text-sm">{item.label}</span>
              </button>
            ))}
          </div>
        </section>

        <section data-aos="fade-up" data-aos-delay="200">
          <h2 className="text-sm font-bold text-slate-400 mb-3 uppercase tracking-wide flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-xs">3</span> Kondisi (Opsional)
          </h2>
          <div className="space-y-3">
            {[
              { id: 'vulnerable', label: 'Ada Lansia / Bayi / Ibu Hamil' },
              { id: 'injured', label: 'Ada yang Terluka / Sakit Parah' },
              { id: 'trapped', label: 'Terjebak / Tidak Bisa Keluar' },
            ].map((cond) => (
              <label key={cond.id} className="flex items-center cursor-pointer group bg-slate-800/50 p-3 rounded-xl border border-transparent hover:border-slate-600 transition">
                <div className={`w-6 h-6 rounded flex items-center justify-center mr-3 transition-all border-2
                  ${conditions[cond.id] ? 'bg-red-500 border-red-500 text-white' : 'border-slate-600 bg-slate-800'}`}>
                  {conditions[cond.id] && <Check size={14} strokeWidth={4} />}
                </div>
                <input 
                  type="checkbox" 
                  className="sr-only" 
                  checked={conditions[cond.id]}
                  onChange={() => toggleCondition(cond.id)}
                />
                <span className={`text-sm transition ${conditions[cond.id] ? 'text-white font-bold' : 'text-slate-300'}`}>
                  {cond.label}
                </span>
              </label>
            ))}
          </div>
        </section>

        <section data-aos="fade-up" data-aos-delay="300">
          <h2 className="text-sm font-bold text-slate-400 mb-3 uppercase tracking-wide flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-xs">4</span> Foto Kondisi
          </h2>

          <div 
            onClick={() => fileInputRef.current.click()}
            className="w-full h-64 border-2 border-dashed border-slate-600 rounded-2xl flex flex-col items-center justify-center text-slate-500 hover:bg-slate-800 hover:border-slate-400 transition cursor-pointer relative overflow-hidden bg-slate-800/30 group"
          >
            <input 
              type="file" 
              ref={fileInputRef}
              accept="image/*" 
              capture="environment"
              className="hidden" 
              onChange={handlePhotoChange}
            />

            {photo ? (
              <>
                <img src={photo} className="absolute inset-0 w-full h-full object-cover z-10" alt="Preview" />
                <div className="absolute bottom-4 bg-black/50 backdrop-blur text-white px-4 py-1.5 rounded-full text-xs font-bold z-20 flex items-center gap-2 border border-white/20">
                   <RotateCw size={12} /> Ganti Foto
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center transition-transform group-hover:scale-110 duration-300">
                <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mb-3 group-hover:bg-slate-600 transition">
                  <Camera size={32} className="text-slate-300" />
                </div>
                <span className="text-sm font-semibold text-slate-300">Ketuk untuk ambil foto</span>
                <span className="text-[10px] opacity-70 mt-1">Otomatis buka kamera</span>
              </div>
            )}
          </div>
        </section>

      </main>

      <footer className="fixed bottom-0 w-full bg-[#020617] border-t border-slate-800 p-4 pb-6 z-40">
        <div className="max-w-md mx-auto">
          <button 
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold text-xl py-4 rounded-2xl shadow-lg shadow-red-900/50 transition transform active:scale-95 flex items-center justify-center gap-3 relative overflow-hidden group"
          >
            <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 animate-shine"></div>

            <RadioTower className="animate-pulse" />
            KIRIM SINYAL SOS
          </button>
          <p className="text-[10px] text-center text-slate-500 mt-2">
            Dengan menekan tombol, Anda setuju membagikan lokasi GPS ke Tim SAR.
          </p>
        </div>
      </footer>

      {isSuccess && (
        <div className="fixed inset-0 bg-red-600 z-[60] flex flex-col items-center justify-center text-white animate-[fadeIn_0.5s_ease-out]">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-6 animate-[ping_2s_infinite]">
            <Check size={48} className="drop-shadow-md" strokeWidth={3} />
          </div>
          <h1 className="text-3xl font-extrabold mb-2 text-center drop-shadow-sm tracking-tight">SINYAL DITERIMA!</h1>
          <p className="text-red-100 text-center px-8 mb-8 text-sm leading-relaxed max-w-sm">
            Tim Relawan Posko Gayungan (2.1 km) telah menerima koordinat dan foto kondisi Anda.
          </p>

          <div className="bg-black/20 rounded-xl p-5 w-72 backdrop-blur-sm border border-white/10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_#4ade80]"></div>
              <span className="text-xs font-bold uppercase tracking-wider text-green-200">Status Bantuan</span>
            </div>
            <div className="space-y-3 font-mono text-xs border-t border-white/10 pt-3">
              <p className="flex items-center gap-2 opacity-50"><Check size={12}/> Data terkirim ke Server</p>
              <p className="flex items-center gap-2 opacity-80"><Check size={12}/> Verifikasi Admin (Otomatis)</p>
              <p className="flex items-center gap-2 animate-pulse text-white font-bold"><ChevronRight size={12}/> Menghubungi Tim SAR...</p>
            </div>
          </div>

          <button 
            onClick={() => navigate('/')}
            className="mt-12 border border-white/50 px-8 py-3 rounded-full text-sm font-bold hover:bg-white hover:text-red-600 transition active:scale-95"
          >
            Kembali ke Beranda
          </button>
        </div>
      )}

    </div>
  );
};

export default Emergency;