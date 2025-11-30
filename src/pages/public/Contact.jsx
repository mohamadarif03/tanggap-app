import React, { useState } from 'react';
import PublicNavbar from '../../components/PublicNavbar';
import { 
  MapPin, Phone, Mail, Send, MessageSquare, 
  HelpCircle, ChevronDown, ChevronUp, AlertCircle, ShieldCheck, 
  Instagram, Facebook, Twitter, Linkedin, CheckCircle, Loader2, ArrowRight
} from 'lucide-react';
import Footer from '../../components/Footer';


const Contact = () => {
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [formStatus, setFormStatus] = useState('idle'); 

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('loading');
    
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 2000);
  };

  const customStyles = `
    /* Animasi Background Melayang */
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-20px); }
    }
    @keyframes float-delayed {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-15px); }
    }
    
    /* Animasi Masuk (Entrance) */
    @keyframes slideUpFade {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* Animasi Centang Sukses (Bouncing) */
    @keyframes checkBounce {
      0% { transform: scale(0); opacity: 0; }
      50% { transform: scale(1.2); }
      100% { transform: scale(1); opacity: 1; }
    }

    /* Utility Classes untuk Animasi */
    .animate-float { animation: float 6s ease-in-out infinite; }
    .animate-float-delayed { animation: float-delayed 7s ease-in-out infinite 1s; }
    .animate-slide-up { animation: slideUpFade 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    .animate-check-bounce { animation: checkBounce 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    
    /* Delays untuk Staggered Effect */
    .delay-100 { animation-delay: 100ms; }
    .delay-200 { animation-delay: 200ms; }
    .delay-300 { animation-delay: 300ms; }
    .delay-400 { animation-delay: 400ms; }
    .delay-500 { animation-delay: 500ms; }
  `;

  const faqs = [
    { q: "Bagaimana cara menjadi relawan TANGGAP?", a: "Anda bisa mendaftar melalui halaman utama dengan klik tombol 'Gabung Relawan', lalu isi formulir keahlian dan ketersediaan waktu. Tim kami akan memverifikasi data Anda dalam 2x24 jam." },
    { q: "Apakah donasi saya dikenakan potongan administrasi?", a: "TANGGAP mengenakan biaya administrasi 0% untuk donasi barang logistik. Untuk donasi tunai via payment gateway, potongan platform 2% digunakan untuk maintenance server dan operasional sistem agar tetap berjalan 24/7." },
    { q: "Bagaimana cara memastikan sebuah posko itu resmi?", a: "Posko resmi memiliki tanda centang biru (Verified Shield) di peta dan di halaman detailnya. Posko ini telah disurvei dan divalidasi langsung oleh tim lapangan TANGGAP." },
    { q: "Saya mengalami kendala teknis saat menggunakan aplikasi.", a: "Silakan hubungi tim teknis kami melalui formulir di halaman ini dengan memilih subjek 'Kendala Teknis Aplikasi'. Sertakan detail masalah dan screenshot jika ada." }
  ];

  return (
    <div className="bg-slate-50 font-sans text-slate-600 min-h-screen relative overflow-hidden selection:bg-blue-500 selection:text-white">
      <style>{customStyles}</style>
      
      <PublicNavbar />

      <div className="absolute top-0 left-0 w-full h-[700px] overflow-hidden -z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-blue-200/40 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
        <div className="absolute top-[20%] right-[-10%] w-80 h-80 bg-cyan-200/40 rounded-full mix-blend-multiply filter blur-3xl animate-float-delayed"></div>
      </div>

      <section className="pt-36 pb-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-white border border-blue-100 shadow-sm text-blue-600 text-xs font-bold tracking-wider mb-4 animate-slide-up opacity-0">
            PUSAT BANTUAN & KONTAK
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight animate-slide-up opacity-0 delay-100">
            Kami Siap <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Mendengar</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto animate-slide-up opacity-0 delay-200 leading-relaxed">
            Punya pertanyaan, saran, kolaborasi, atau laporan mendesak? Tim TANGGAP siap membantu Anda 24/7.
          </p>
        </div>
      </section>

      <section className="pb-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            
            <div className="lg:col-span-1 space-y-6 animate-slide-up opacity-0 delay-300">
              
              <div className="group bg-gradient-to-br from-red-50 to-white border border-red-100 p-6 rounded-2xl shadow-sm hover:shadow-red-100/50 hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-red-100 text-red-600 rounded-xl relative overflow-hidden">
                    <AlertCircle size={24} className="relative z-10 group-hover:scale-110 transition-transform"/>
                    <div className="absolute inset-0 bg-red-200 rounded-xl animate-ping opacity-30"></div>
                  </div>
                  <div>
                    <h3 className="font-bold text-red-700 text-lg">Darurat Bencana?</h3>
                    <p className="text-sm text-red-600/80 mb-4 mt-1 leading-snug">
                      Jalur khusus laporan kejadian mendesak yang butuh evakuasi segera.
                    </p>
                    <a href="tel:112" className="inline-flex items-center gap-2 bg-red-600 text-white font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-red-700 transition shadow-md group-hover:gap-3 hover:shadow-red-200">
                      Call Center 112 <ArrowRight size={16}/>
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white/70 backdrop-blur-lg border border-slate-200/60 p-6 rounded-2xl shadow-sm space-y-8 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                {[
                  { icon: MapPin, title: "Markas Pusat", desc: "Jl. Ketintang No. 156, Surabaya, Jatim" },
                  { icon: Mail, title: "Email Resmi", desc: "halo@tanggap.id" },
                  { icon: Phone, title: "Hotline 24 Jam", desc: "+62 812 3456 7890" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 group/item">
                    <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover/item:bg-blue-600 group-hover/item:text-white transition-all duration-300 shadow-sm group-hover/item:shadow-md group-hover/item:scale-110 group-hover/item:rotate-3">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 group-hover/item:text-blue-600 transition-colors">{item.title}</h4>
                      <p className="text-sm text-slate-500 mt-1 font-medium leading-snug">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white/70 backdrop-blur-lg border border-slate-200/60 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all">
                <h4 className="font-bold text-slate-900 mb-4 text-sm">Ikuti Update Kami</h4>
                <div className="flex gap-3">
                    {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                        <a key={i} href="#" className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 hover:bg-gradient-to-br hover:from-blue-500 hover:to-cyan-500 hover:text-white transition-all duration-300 hover:scale-110 shadow-sm hover:shadow-lg group">
                            <Icon size={20} className="group-hover:rotate-6 transition-transform"/>
                        </a>
                    ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-10 animate-slide-up opacity-0 delay-400">
              
              <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden relative group">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-600 to-cyan-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                
                <div className="p-8 border-b border-slate-100 bg-slate-50/80 flex justify-between items-center">
                    <h3 className="font-bold text-xl text-slate-800 flex items-center gap-3">
                        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                           <MessageSquare size={20}/>
                        </div>
                        Kirim Pesan
                    </h3>
                </div>

                <div className="p-8 relative">
                    <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="group/input">
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2 group-focus-within/input:text-blue-600 transition-colors">Nama Lengkap</label>
                                <input 
                                    type="text" 
                                    className="w-full border border-slate-200 bg-slate-50/30 rounded-xl px-4 py-3.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 font-medium text-slate-700"
                                    placeholder="Masukkan nama anda"
                                    required
                                />
                            </div>
                            <div className="group/input">
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2 group-focus-within/input:text-blue-600 transition-colors">Alamat Email</label>
                                <input 
                                    type="email" 
                                    className="w-full border border-slate-200 bg-slate-50/30 rounded-xl px-4 py-3.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 font-medium text-slate-700"
                                    placeholder="nama@email.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="group/input">
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2 group-focus-within/input:text-blue-600 transition-colors">Subjek Pesan</label>
                            <div className="relative">
                              <select className="w-full appearance-none border border-slate-200 bg-slate-50/30 rounded-xl px-4 py-3.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-slate-700 font-medium cursor-pointer">
                                  <option value="umum">Pertanyaan Umum</option>
                                  <option value="donasi">Masalah Donasi / Verifikasi</option>
                                  <option value="teknis">Kendala Teknis Aplikasi</option>
                                  <option value="mitra">Kemitraan & Kerjasama Institusi</option>
                              </select>
                              <ChevronDown size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"/>
                            </div>
                        </div>

                        <div className="group/input">
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2 group-focus-within/input:text-blue-600 transition-colors">Isi Pesan</label>
                            <textarea 
                                rows="5"
                                className="w-full border border-slate-200 bg-slate-50/30 rounded-xl px-4 py-3.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 resize-none font-medium text-slate-700"
                                placeholder="Tuliskan detail pesan, pertanyaan, atau laporan Anda di sini..."
                                required
                            ></textarea>
                        </div>

                        <button 
                          type="submit" 
                          disabled={formStatus === 'loading' || formStatus === 'success'}
                          className={`
                            w-full font-bold py-4 px-8 rounded-xl transition-all duration-500 shadow-lg transform active:scale-[0.98] flex items-center justify-center gap-3 overflow-hidden relative group/btn
                            ${formStatus === 'success' 
                              ? 'bg-emerald-500 text-white shadow-emerald-200 hover:shadow-emerald-300' 
                              : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-blue-200/50 hover:shadow-blue-300/50'}
                          `}
                        >
                            {formStatus === 'idle' && (
                              <>
                                <Send size={20} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300"/> 
                                Kirim Pesan Sekarang
                              </>
                            )}
                            
                            {formStatus === 'loading' && (
                              <>
                                <Loader2 size={20} className="animate-spin"/> Sedang Mengirim...
                              </>
                            )}

                            {formStatus === 'success' && (
                              <span className="flex items-center gap-2 animate-check-bounce">
                                <CheckCircle size={22} className="text-white"/> Pesan Berhasil Terkirim!
                              </span>
                            )}
                        </button>
                    </form>
                </div>
              </div>

              <div className="pt-8">
                  <h3 className="font-bold text-2xl text-slate-900 mb-8 flex items-center gap-3">
                    <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                      <HelpCircle size={24}/>
                    </div>
                    Pertanyaan Umum (FAQ)
                  </h3>
                  <div className="space-y-4">
                      {faqs.map((faq, index) => (
                          <div 
                            key={index} 
                            className={`bg-white border rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer group
                              ${activeAccordion === index 
                                ? 'border-blue-500 shadow-md ring-1 ring-blue-500 bg-blue-50/30' 
                                : 'border-slate-200 hover:border-blue-300 hover:shadow-sm hover:bg-slate-50/50'}
                            `}
                          >
                              <button 
                                onClick={() => toggleAccordion(index)}
                                className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                              >
                                  <span className={`font-bold text-lg transition-colors ${activeAccordion === index ? 'text-blue-700' : 'text-slate-800 group-hover:text-blue-700'}`}>
                                    {faq.q}
                                  </span>
                                  <div className={`p-2 rounded-full transition-all duration-500 ${activeAccordion === index ? 'bg-blue-100 rotate-180 text-blue-600' : 'bg-slate-100 text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600'}`}>
                                    <ChevronDown size={20} />
                                  </div>
                              </button>
                              <div 
                                className={`transition-all duration-500 ease-in-out overflow-hidden
                                    ${activeAccordion === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
                                `}
                              >
                                  <div className="p-5 pt-0 text-slate-600 leading-relaxed border-t border-slate-100/50">
                                    {faq.a}
                                  </div>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>
            </div>

          </div>
        </div>
      </section>

     <Footer/>
    </div>
  );
};

export default Contact;