import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  KeyRound, Mail, ArrowRight, CheckCircle, ChevronLeft, Loader2 
} from 'lucide-react';

const ForgotPassword = () => {
  const [status, setStatus] = useState('idle');
  const [email, setEmail] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('loading');

    setTimeout(() => {
      setStatus('success');
    }, 2000);
  };

  const customStyles = `
    @keyframes fadeUpSmooth {
      0% { opacity: 0; transform: translateY(30px) scale(0.98); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }
    @keyframes bounceIn {
      0% { transform: scale(0); opacity: 0; }
      60% { transform: scale(1.1); opacity: 1; }
      100% { transform: scale(1); }
    }
    .animate-enter { animation: fadeUpSmooth 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
    .animate-float { animation: float 6s ease-in-out infinite; }
    .animate-success { animation: bounceIn 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
  `;

  return (
    <div className="bg-slate-50 font-sans text-slate-600 h-screen flex flex-col relative overflow-hidden selection:bg-blue-600 selection:text-white">
      <style>{customStyles}</style>

      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[100px] animate-float"></div>
        <div className="absolute bottom-[10%] right-[20%] w-[400px] h-[400px] bg-cyan-100/50 rounded-full blur-[80px] animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <main className="min-h-screen flex items-center justify-center px-4 relative z-10">

        <div className={`bg-white w-full max-w-md rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-white relative overflow-hidden transition-all duration-700 flex flex-col 
          ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

          <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 to-cyan-500 shrink-0"></div>

          <div className="p-8 md:p-10 text-center flex-1 flex flex-col justify-center">

            {status !== 'success' ? (
              <div className={`transition-all duration-500 ${status === 'loading' ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>

                <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-blue-100 animate-float">
                  <KeyRound size={32} className="text-blue-600" />
                </div>

                <h1 className="text-2xl font-extrabold text-slate-900 mb-2 tracking-tight">Lupa Kata Sandi?</h1>
                <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                  Jangan khawatir. Masukkan email atau nomor WhatsApp Anda, kami akan mengirimkan instruksi reset.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6 text-left">
                  <div className="group">
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-2 ml-1 group-focus-within:text-blue-600 transition-colors">Email</label>
                    <div className="relative">
                      <span className="absolute left-4 top-3.5 text-slate-400 group-focus-within:text-blue-600 transition-colors duration-300">
                        <Mail size={18} />
                      </span>
                      <input 
                        type="text"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full border border-slate-200 bg-slate-50/50 rounded-xl pl-11 pr-4 py-3 text-sm focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all duration-300 font-semibold text-slate-700 placeholder-slate-400"
                        placeholder="nama@email.com"
                        required 
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-all duration-300 shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 group transform active:scale-[0.98]"
                  >
                    {status === 'loading' ? (
                      <><Loader2 size={18} className="animate-spin" /> Memproses...</>
                    ) : (
                      <>Kirim Link Reset <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></>
                    )}
                  </button>
                </form>

                <div className="mt-8 pt-6 border-t border-slate-100">
                  <Link to="/login" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-800 transition group">
                    <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Kembali ke Login
                  </Link>
                </div>
              </div>
            ) : (
              /* --- SUCCESS STATE --- */
              <div className="flex flex-col items-center justify-center animate-enter py-4">
                <div className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-emerald-100 animate-success">
                  <CheckCircle size={48} strokeWidth={3} />
                </div>
                
                <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Cek Pesan Masuk!</h2>
                <p className="text-slate-500 text-sm mb-8 leading-relaxed max-w-xs mx-auto">
                  Kami telah mengirimkan tautan reset kata sandi ke <span className="font-bold text-slate-800">{email || 'email Anda'}</span>.
                </p>

                <div className="space-y-3 w-full">
                  <button 
                    onClick={() => window.location.href = 'mailto:'}
                    className="w-full bg-slate-900 text-white font-bold py-3.5 rounded-xl hover:bg-slate-800 transition shadow-lg transform active:scale-[0.98]"
                  >
                    Buka Email Sekarang
                  </button>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="w-full bg-white border border-slate-200 text-slate-600 font-bold py-3.5 rounded-xl hover:bg-slate-50 transition"
                  >
                    Kirim Ulang (Belum terima)
                  </button>
                </div>

                <Link to="/login" className="mt-8 text-xs font-bold text-blue-600 hover:underline">
                  Kembali ke halaman login
                </Link>
              </div>
            )}

          </div>
        </div>
      </main>

    </div>
  );
};

export default ForgotPassword;
