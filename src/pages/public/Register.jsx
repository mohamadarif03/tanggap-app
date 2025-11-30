import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ShieldCheck, User, Phone, Mail, Lock, ArrowRight, 
  CheckCircle, Loader2, Heart, Star 
} from 'lucide-react';

const Register = () => {
  const [role, setRole] = useState('warga'); 
  const [formData, setFormData] = useState({ name: '', contact: '', password: '' });
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      if (role === 'warga') {
        navigate('/otp', { state: { phone: formData.contact } });
      } else {
        alert('Pendaftaran Relawan Berhasil! Silakan cek email untuk verifikasi.');
        navigate('/login');
      }
    }, 2000);
  };

  const customStyles = `
    /* Easing Premium */
    :root { --ease-expo: cubic-bezier(0.16, 1, 0.3, 1); }

    @keyframes hero-enter {
      0% { opacity: 0; transform: translateY(40px) scale(0.98); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes fade-in-up {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-15px); }
    }

    .animate-hero-enter { animation: hero-enter 1.2s var(--ease-expo) forwards; }
    .animate-content { opacity: 0; animation: fade-in-up 1s var(--ease-expo) forwards; }
    .animate-float { animation: float 6s ease-in-out infinite; }

    .delay-100 { animation-delay: 0.1s; }
    .delay-200 { animation-delay: 0.2s; }
    .delay-300 { animation-delay: 0.3s; }

    .tab-glider { transition: all 0.5s var(--ease-expo); }
    .input-group { transition: max-height 0.6s var(--ease-expo), opacity 0.4s ease; }
  `;

  return (
    <div className="bg-slate-50 font-sans text-slate-600 min-h-screen flex items-center justify-center p-4 relative overflow-hidden selection:bg-blue-600 selection:text-white">
      <style>{customStyles}</style>

      <div className="absolute top-0 left-0 w-full h-1/2 bg-blue-600 z-0 transition-all duration-1000 ease-out" 
           style={{ transform: isLoaded ? 'translateY(0)' : 'translateY(-10%)', opacity: isLoaded ? 1 : 0 }}></div>
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl pointer-events-none animate-float"></div>

      <div className={`bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col md:flex-row min-h-[650px] ${isLoaded ? 'animate-hero-enter' : 'opacity-0'}`}>

        <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-blue-600 to-blue-800 p-10 text-white flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

          <div className="relative z-10 animate-content delay-100">
            <Link to="/" className="flex items-center gap-3 mb-8 w-fit hover:opacity-80 transition">
              <div className="w-10 h-10 bg-white text-blue-600 rounded-xl flex items-center justify-center font-bold shadow-lg">
                <ShieldCheck size={24} />
              </div>
              <span className="font-bold text-2xl tracking-tight">TANGGAP</span>
            </Link>
            <h1 className="text-4xl font-extrabold mb-4 leading-tight">Bergabung dengan<br/>Kebaikan.</h1>
            <p className="text-blue-100 leading-relaxed text-sm">
              Jadilah bagian dari jaringan gotong royong terbesar. Bantu sesama, pantau bencana, dan kumpulkan poin kebaikan.
            </p>
          </div>

          <div className="relative z-10 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 mt-8 hover:bg-white/20 transition duration-500 animate-content delay-200">
            <div className="flex gap-1 text-yellow-400 text-xs mb-2">
              <Heart size={14} fill="currentColor" className="text-red-400" />
              <span className="text-white font-bold ml-1">Relawan Terbaik Bulan Ini</span>
            </div>
            <p className="text-xs italic leading-relaxed">
              "Menjadi relawan TANGGAP mengubah cara pandang saya. Teknologinya membuat koordinasi lapangan jadi sangat efisien."
            </p>
            <div className="flex items-center gap-3 mt-4 border-t border-white/10 pt-3">
              <div className="w-8 h-8 rounded-full bg-blue-500 border border-white flex items-center justify-center overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad" alt="Ahmad" />
              </div>
              <div>
                <p className="text-xs font-bold">Ahmad Zulkarnain</p>
                <p className="text-[10px] text-blue-200">Korlap SAR, Jakarta</p>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-auto pt-8 text-[10px] text-blue-200 text-center opacity-60 animate-content delay-300">
            &copy; 2025 TANGGAP Disaster System
          </div>
        </div>

        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white relative">
          
          <div className="md:hidden flex justify-center mb-6 text-blue-600 animate-content">
            <Link to="/"><ShieldCheck size={40} /></Link>
          </div>

          <div className="relative bg-slate-100 p-1 rounded-xl mb-8 w-full max-w-xs mx-auto md:mx-0 flex animate-content delay-100">
            <div className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-lg shadow-sm tab-glider z-0 ${role === 'warga' ? 'left-1' : 'left-[calc(50%+2px)]'}`}></div>
            
            <button onClick={() => setRole('warga')} className={`flex-1 px-4 py-2 rounded-lg text-sm font-bold relative z-10 transition-colors duration-300 ${role === 'warga' ? 'text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}>
              Warga
            </button>
            <button onClick={() => setRole('relawan')} className={`flex-1 px-4 py-2 rounded-lg text-sm font-bold relative z-10 transition-colors duration-300 ${role === 'relawan' ? 'text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}>
              Relawan
            </button>
          </div>

          <div className="w-full animate-content delay-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Buat Akun Baru</h2>
            <p className="text-slate-500 mb-6 text-sm">
              {role === 'warga' ? 'Daftar cepat dengan No. HP untuk akses darurat.' : 'Daftar sebagai relawan untuk aksi kemanusiaan.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="group">
                <label className="block text-xs font-bold text-slate-700 mb-1 ml-1 group-focus-within:text-blue-600 transition-colors">Nama Lengkap</label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-slate-400 group-focus-within:text-blue-600 transition-colors duration-300"><User size={18}/></span>
                  <input 
                    type="text" 
                    className="w-full border border-slate-300 rounded-xl pl-11 pr-4 py-3 text-sm focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all duration-300 font-semibold text-slate-700 placeholder-slate-400"
                    placeholder="Nama sesuai KTP"
                    required
                  />
                </div>
              </div>

              <div className="group">
                <label className="block text-xs font-bold text-slate-700 mb-1 ml-1 group-focus-within:text-blue-600 transition-colors">
                  {role === 'warga' ? 'Nomor WhatsApp' : 'Email Aktif'}
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-slate-400 group-focus-within:text-blue-600 transition-colors duration-300">
                    {role === 'warga' ? <Phone size={18}/> : <Mail size={18}/>}
                  </span>
                  <input 
                    type={role === 'warga' ? 'tel' : 'email'} 
                    onChange={(e) => setFormData({...formData, contact: e.target.value})}
                    className="w-full border border-slate-300 rounded-xl pl-11 pr-4 py-3 text-sm focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all duration-300 font-semibold text-slate-700 placeholder-slate-400"
                    placeholder={role === 'warga' ? '08xxxxxxxxxx' : 'nama@organisasi.com'}
                    required
                  />
                </div>
              </div>

              <div className={`overflow-hidden input-group ${role === 'relawan' ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="pt-1 group">
                  <label className="block text-xs font-bold text-slate-700 mb-1 ml-1 group-focus-within:text-blue-600 transition-colors">Buat Kata Sandi</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 text-slate-400 group-focus-within:text-blue-600 transition-colors duration-300"><Lock size={18}/></span>
                    <input 
                      type="password" 
                      className="w-full border border-slate-300 rounded-xl pl-11 pr-4 py-3 text-sm focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all duration-300 font-semibold text-slate-700 placeholder-slate-400"
                      placeholder="Minimal 8 karakter"
                      required={role === 'relawan'}
                    />
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full mt-2 bg-blue-600 text-white font-bold py-3.5 rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg shadow-blue-200 flex items-center justify-center gap-2 group transform active:scale-[0.98] relative overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                
                {isLoading ? (
                  <><Loader2 size={18} className="animate-spin" /> Memproses...</>
                ) : (
                  <>Daftar Sekarang <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></>
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-xs text-slate-400 mb-4">
                Dengan mendaftar, Anda menyetujui <Link to="/syarat-ketentuan" className="text-blue-600 hover:underline">Syarat & Ketentuan</Link> kami.
              </p>
              <div className="border-t border-slate-100 pt-4">
                <p className="text-sm text-slate-500">
                  Sudah punya akun? <Link to="/login" className="text-blue-600 font-bold hover:underline transition">Masuk disini</Link>
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Register;