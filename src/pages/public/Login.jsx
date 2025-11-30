import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ShieldCheck, Star, Phone, Lock, ArrowRight, Send, User 
} from 'lucide-react';

const Login = () => {
  const [role, setRole] = useState('warga');
  const [inputValue, setInputValue] = useState('');
  const [isLoaded, setIsLoaded] = useState(false); 
  const navigate = useNavigate();

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (role === 'warga') {
      navigate('/otp', { state: { phone: inputValue } });
    } else {
      navigate('/admin/dashboard');
    }
  };

  const customStyles = `
    /* 1. Kurva Easing Premium (Cepat di awal, mendarat sangat pelan) */
    :root {
      --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
    }

    /* 2. Keyframes Masuk yang Smooth */
    @keyframes hero-enter {
      0% { 
        opacity: 0; 
        transform: translateY(40px) scale(0.98); 
      }
      100% { 
        opacity: 1; 
        transform: translateY(0) scale(1); 
      }
    }

    @keyframes fade-in-up {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }

    /* 3. Class Utility untuk Animasi */
    .animate-hero-enter {
      animation: hero-enter 1.2s var(--ease-out-expo) forwards;
    }
    
    .animate-content {
      opacity: 0; /* Hidden by default */
      animation: fade-in-up 1s var(--ease-out-expo) forwards;
    }

    /* Delays untuk efek berurutan (Staggering) */
    .delay-100 { animation-delay: 0.1s; }
    .delay-200 { animation-delay: 0.3s; }
    .delay-300 { animation-delay: 0.5s; }
    .delay-500 { animation-delay: 0.7s; }

    /* 4. Tab Glider (Gerakan Pil Putih) */
    .tab-glider {
      transition: all 0.5s var(--ease-out-expo);
    }

    /* 5. Password Accordion (Buka Tutup Halus) */
    .password-reveal {
      transition: max-height 0.6s var(--ease-out-expo), opacity 0.4s ease;
    }
  `;

  return (
    <div className="bg-slate-50 font-sans text-slate-600 min-h-screen flex items-center justify-center p-4 relative overflow-hidden selection:bg-blue-600 selection:text-white">
      <style>{customStyles}</style>
      
      <div className="absolute top-0 left-0 w-full h-1/2 bg-blue-600 z-0 transition-all duration-1000 ease-out" 
           style={{ transform: isLoaded ? 'translateY(0)' : 'translateY(-10%)', opacity: isLoaded ? 1 : 0 }}></div>
      
      <div 
        className={`bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col md:flex-row min-h-[600px] 
        ${isLoaded ? 'animate-hero-enter' : 'opacity-0'}`}
      >

        <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-blue-600 to-blue-800 p-10 text-white flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

          <div className="relative z-10 animate-content delay-200">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-white text-blue-600 rounded-xl flex items-center justify-center font-bold shadow-lg transform hover:scale-110 transition-transform duration-300">
                <ShieldCheck size={24} />
              </div>
              <span className="font-bold text-2xl tracking-tight">TANGGAP</span>
            </div>
            <h1 className="text-4xl font-extrabold mb-4 leading-tight">Satu Akun,<br/>Dampak Nyata.</h1>
            <p className="text-blue-100 leading-relaxed text-sm">Bergabunglah dengan komunitas relawan dan donatur. Pantau jejak kebaikanmu.</p>
          </div>

          <div className="relative z-10 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 mt-8 animate-content delay-300 hover:bg-white/20 transition-colors duration-500">
            <div className="flex gap-1 text-yellow-400 text-xs mb-2">
              {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
            </div>
            <p className="text-xs italic leading-relaxed">"Aplikasi ini memudahkan saya menyalurkan bantuan tanpa takut salah sasaran."</p>
            <div className="flex items-center gap-2 mt-3">
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px] font-bold">R</div>
              <span className="text-xs font-bold">Rina, Donatur Surabaya</span>
            </div>
          </div>

          <div className="relative z-10 mt-auto pt-8 text-[10px] text-blue-200 text-center opacity-60 animate-content delay-500">
            &copy; 2025 TANGGAP Disaster System
          </div>
        </div>

        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white relative">
          
          <div className="md:hidden flex justify-center mb-6 text-blue-600 animate-content">
            <Link to="/"><ShieldCheck size={40} /></Link>
          </div>

          <div className="relative bg-slate-100 p-1 rounded-xl mb-6 w-full max-w-xs mx-auto md:mx-0 flex animate-content delay-100">
            <div 
              className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-lg shadow-sm tab-glider z-0
              ${role === 'warga' ? 'left-1' : 'left-[calc(50%+2px)]'}`}
            ></div>

            <button 
              onClick={() => setRole('warga')}
              className={`flex-1 px-6 py-2 rounded-lg text-sm font-bold relative z-10 transition-colors duration-500
              ${role === 'warga' ? 'text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Warga
            </button>
            <button 
              onClick={() => setRole('relawan')}
              className={`flex-1 px-6 py-2 rounded-lg text-sm font-bold relative z-10 transition-colors duration-500
              ${role === 'relawan' ? 'text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Relawan
            </button>
          </div>

          <div className="w-full animate-content delay-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-1">Selamat Datang 👋</h2>
            <p className="text-slate-500 mb-6 text-sm">
              {role === 'warga' ? 'Masuk dengan No. HP untuk akses cepat.' : 'Masuk ke dashboard koordinasi.'}
            </p>

            <button className="w-full border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 text-slate-700 font-bold py-2.5 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 mb-6 group shadow-sm hover:shadow-md transform active:scale-[0.98]">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5 group-hover:scale-110 transition-transform duration-300"/>
              Masuk dengan Google
            </button>

            <div className="relative mb-6 text-center">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
              <span className="relative bg-white px-4 text-xs text-slate-400 uppercase font-bold tracking-wider">Atau via {role === 'warga' ? 'No. HP' : 'Email'}</span>
            </div>

            <form onSubmit={handleLogin}>
              <div className="space-y-4">
                
                <div className="group">
                  <label className="block text-xs font-bold text-slate-700 mb-1 transition-colors group-focus-within:text-blue-600">
                    {role === 'warga' ? 'Nomor WhatsApp' : 'Email Relawan'}
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 text-slate-400 group-focus-within:text-blue-600 transition-colors duration-300">
                      {role === 'warga' ? <Phone size={16}/> : <User size={16}/>}
                    </span>
                    <input 
                      type={role === 'warga' ? 'tel' : 'email'}
                      onChange={(e) => setInputValue(e.target.value)}
                      className="w-full border border-slate-300 bg-white rounded-lg pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all duration-300 font-semibold text-slate-700 placeholder-slate-400"
                      placeholder={role === 'warga' ? '08xxxxxxxxxx' : 'nama@organisasi.com'}
                      required 
                    />
                  </div>
                </div>

                <div 
                  className={`password-reveal overflow-hidden ${role === 'relawan' ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="pt-1 group"> 
                    <label className="block text-xs font-bold text-slate-700 mb-1 transition-colors group-focus-within:text-blue-600">Kata Sandi</label>
                    <div className="relative">
                      <span className="absolute left-4 top-3.5 text-slate-400 group-focus-within:text-blue-600 transition-colors duration-300">
                        <Lock size={16}/>
                      </span>
                      <input 
                        type="password"
                        className="w-full border border-slate-300 bg-white rounded-lg pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all duration-300 font-semibold text-slate-700 placeholder-slate-400"
                        placeholder="••••••••"
                        required={role === 'relawan'}
                      />
                    </div>
                    
                    <div className="text-right mt-1"><Link to="/lupa-password" className="text-[10px] text-blue-600 hover:underline font-bold">Lupa Sandi?</Link></div>
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full mt-6 bg-blue-600 text-white font-bold py-3.5 rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg shadow-blue-200 flex items-center justify-center gap-2 group transform active:scale-[0.98]"
              >
                {role === 'warga' ? (
                  <>Kirim Kode OTP <Send size={16} className="group-hover:translate-x-1 transition-transform duration-300" /></>
                ) : (
                  <>Masuk Sekarang <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" /></>
                )}
              </button>
            </form>
          </div>

          <p className="text-center text-sm text-slate-500 mt-6 animate-content delay-300">
            Belum punya akun? <Link to="/register" className="text-blue-600 font-bold hover:underline transition">Daftar</Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Login;