import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShieldCheck, ArrowLeft, Loader2, RefreshCw } from 'lucide-react';

const OTP = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const phoneNumber = location.state?.phone || "nomor Anda";

  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(30); 
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const data = e.clipboardData.getData('text').slice(0, 4).split('');
    if (data.length === 4 && data.every(char => /^\d$/.test(char))) {
      setOtp(data);
      inputRefs.current[3].focus();
    }
  };

  const handleVerify = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      navigate('/profile'); 
    }, 1500);
  };

  const handleResend = () => {
    setTimer(30);
    alert("Kode baru dikirim!");
  };

  return (
    <div className="bg-slate-50 min-h-screen flex items-center justify-center p-4 font-sans text-slate-600 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-80 h-80 bg-cyan-100 rounded-full blur-3xl opacity-50"></div>

      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 relative z-10 animate-[modalEnter_0.5s_ease-out]">
        
        {/* Back Button */}
        <button onClick={() => navigate(-1)} className="absolute top-6 left-6 text-slate-400 hover:text-slate-600 transition">
          <ArrowLeft size={20} />
        </button>

        <div className="text-center mb-8 mt-4">
          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
            <ShieldCheck size={28} />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Verifikasi OTP</h2>
          <p className="text-sm text-slate-500">
            Kami telah mengirimkan 4 digit kode ke WhatsApp <span className="font-bold text-slate-700">{phoneNumber}</span>
          </p>
        </div>

        <form onSubmit={handleVerify}>
          {/* OTP Inputs */}
          <div className="flex justify-center gap-3 mb-8">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={index === 0 ? handlePaste : undefined}
                className={`w-14 h-16 text-center text-2xl font-bold rounded-xl border-2 outline-none transition-all duration-200
                  ${digit 
                    ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-blue-100 shadow-lg' 
                    : 'border-slate-200 bg-slate-50 focus:border-blue-400 focus:bg-white'
                  }`}
              />
            ))}
          </div>

          <button 
            type="submit" 
            disabled={otp.some(d => !d) || isLoading}
            className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? <Loader2 size={20} className="animate-spin" /> : 'Verifikasi & Masuk'}
          </button>
        </form>

        <div className="text-center mt-8 text-sm">
          {timer > 0 ? (
            <p className="text-slate-400">
              Kirim ulang kode dalam <span className="font-mono font-bold text-slate-600">00:{timer < 10 ? `0${timer}` : timer}</span>
            </p>
          ) : (
            <button 
              onClick={handleResend}
              className="text-blue-600 font-bold hover:underline flex items-center justify-center gap-2 w-full"
            >
              <RefreshCw size={14}/> Kirim Ulang Kode
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

export default OTP;