import React, { useState, useEffect } from 'react';
import PublicNavbar from '../../components/PublicNavbar';
import Footer from '../../components/Footer';
import { 
  ScrollText, Shield, AlertCircle, Coins, Users, Lock, 
  FileText, ArrowRight 
} from 'lucide-react';

const Terms = () => {
  const [activeSection, setActiveSection] = useState('intro');

  const sections = [
    { id: 'intro', title: 'Pendahuluan', icon: ScrollText, content: 'Selamat datang di Platform TANGGAP. Dengan mengakses atau menggunakan aplikasi kami, Anda setuju untuk terikat oleh Syarat dan Ketentuan ini. Jika Anda tidak setuju, harap berhenti menggunakan layanan kami.' },
    { id: 'akun', title: 'Akun & Keamanan', icon: Users, content: 'Anda bertanggung jawab penuh atas keamanan akun Anda, termasuk kerahasiaan kode OTP dan kata sandi. TANGGAP berhak menonaktifkan akun yang terindikasi melakukan aktivitas mencurigakan atau memberikan data palsu saat pendaftaran.' },
    { id: 'donasi', title: 'Kebijakan Donasi', icon: Coins, content: 'TANGGAP memfasilitasi donasi berupa uang dan barang logistik. Kami menjamin transparansi penyaluran 100% untuk barang. Untuk donasi tunai, potongan biaya administrasi platform sebesar 2% dikenakan untuk pemeliharaan sistem dan server. Donatur wajib memastikan sumber dana/barang adalah sah secara hukum.' },
    { id: 'laporan', title: 'Laporan Darurat (SOS)', icon: AlertCircle, content: 'Fitur SOS hanya boleh digunakan untuk keadaan darurat yang mengancam keselamatan jiwa. Penyalahgunaan fitur ini (prank/laporan palsu) akan mengakibatkan pemblokiran akun permanen dan pelaporan kepada pihak berwajib sesuai UU ITE yang berlaku.' },
    { id: 'privasi', title: 'Privasi Data', icon: Lock, content: 'Kami menghargai privasi Anda. Data pribadi seperti NIK, No. HP, dan Lokasi hanya digunakan untuk keperluan verifikasi dan koordinasi bantuan. Kami tidak akan menjual data Anda kepada pihak ketiga manapun.' },
    { id: 'tanggungjawab', title: 'Batasan Tanggung Jawab', icon: Shield, content: 'TANGGAP bertindak sebagai perantara teknologi. Kami berupaya memverifikasi setiap posko dan relawan, namun kami tidak bertanggung jawab atas tindakan di luar kendali sistem kami yang dilakukan oleh oknum di lapangan.' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; 

      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.pageYOffset - 120;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const customStyles = `
    @keyframes fadeUpSmooth {
      0% { 
        opacity: 0; 
        transform: translateY(40px) scale(0.98); 
      }
      100% { 
        opacity: 1; 
        transform: translateY(0) scale(1); 
      }
    }
    
    .animate-smooth { 
      opacity: 0; /* Awal invisible */
      animation: fadeUpSmooth 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; 
    }

    /* Utilitas Delay */
    .delay-0 { animation-delay: 0ms; }
    .delay-100 { animation-delay: 100ms; }
    .delay-200 { animation-delay: 200ms; }
    
    html { scroll-behavior: smooth; }
  `;

  return (
    <div className="bg-slate-50 font-sans text-slate-600 min-h-screen selection:bg-blue-600 selection:text-white">
      <style>{customStyles}</style>
      <PublicNavbar />

      <section className="pt-32 pb-12 bg-white border-b border-slate-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="animate-smooth delay-0">
            <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-slate-100 border border-slate-200 text-slate-500 text-xs font-bold tracking-wider mb-4">
              <FileText size={14} /> LEGAL & COMPLIANCE
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Syarat & <span className="text-blue-600">Ketentuan</span>
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              Harap baca ketentuan ini dengan saksama sebelum menggunakan layanan TANGGAP untuk memastikan keamanan dan kenyamanan bersama.
            </p>
            <p className="text-xs text-slate-400 mt-4 font-mono">
              Terakhir diperbarui: 30 November 2025
            </p>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          
          <aside className="hidden lg:block w-1/4 h-fit sticky top-28 animate-smooth delay-200">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-2">
              <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider px-4 py-3 mb-2 border-b border-slate-100">
                Daftar Isi
              </h3>
              <nav className="space-y-1">
                {sections.map((sec) => (
                  <button
                    key={sec.id}
                    onClick={() => handleScrollTo(sec.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 flex items-center justify-between group
                      ${activeSection === sec.id 
                        ? 'bg-blue-50 text-blue-600 shadow-sm translate-x-1' 
                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
                  >
                    <span>{sec.title}</span>
                    {activeSection === sec.id && <ArrowRight size={14} className="animate-pulse"/>}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          <div className="lg:w-3/4 space-y-12 pb-20">
            
            {sections.map((sec, index) => (
              <div 
                key={sec.id} 
                id={sec.id} 
                className="group animate-smooth"
                style={{ animationDelay: `${300 + (index * 150)}ms` }} 
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 transition-all duration-500
                    ${activeSection === sec.id 
                      ? 'bg-blue-600 border-blue-600 text-white scale-110 shadow-lg shadow-blue-200' 
                      : 'bg-white border-slate-200 text-blue-600 group-hover:border-blue-200'}`}
                  >
                    <sec.icon size={24} />
                  </div>
                  <div>
                    <h2 className={`text-xl font-bold mb-3 transition-colors duration-300 ${activeSection === sec.id ? 'text-blue-600' : 'text-slate-900'}`}>
                      {index + 1}. {sec.title}
                    </h2>
                    <p className={`text-slate-600 leading-relaxed text-base p-6 rounded-2xl border transition-all duration-500
                      ${activeSection === sec.id 
                        ? 'bg-blue-50/30 border-blue-100 shadow-sm' 
                        : 'bg-white border-slate-100 hover:shadow-md'}`}
                    >
                      {sec.content}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            <div 
              className="mt-12 bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 border border-blue-100 text-center relative overflow-hidden shadow-sm animate-smooth"
              style={{ animationDelay: `${300 + (sections.length * 150)}ms` }}
            >
              <div className="absolute top-[-50%] right-[-10%] w-64 h-64 bg-blue-200/40 rounded-full blur-[60px] pointer-events-none"></div>
              <div className="absolute bottom-[-50%] left-[-10%] w-64 h-64 bg-cyan-200/40 rounded-full blur-[60px] pointer-events-none"></div>
              
              <h3 className="font-bold text-slate-900 text-lg mb-2 relative z-10">
                Punya Pertanyaan Lain?
              </h3>
              <p className="text-slate-600 mb-8 relative z-10 max-w-2xl mx-auto leading-relaxed">
                Jika ada poin yang kurang jelas mengenai syarat dan ketentuan ini, tim legal kami siap membantu menjelaskan detailnya kepada Anda.
              </p>
              
              <button 
                onClick={() => window.location.href='/kontak'}
                className="bg-blue-600 text-white font-bold py-3.5 px-8 rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all transform hover:-translate-y-1 hover:shadow-blue-300 relative z-10"
              >
                Hubungi Kami
              </button>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Terms;