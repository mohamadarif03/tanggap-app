import React from 'react';
import PublicNavbar from '../../components/PublicNavbar';
import Footer from '../../components/Footer';
import { 
  ShieldCheck, Users, Heart, Target, 
  Award, Globe, ArrowRight, Zap, MapPin, 
  Instagram, Facebook, Twitter, Linkedin,
  Mail, Phone 
} from 'lucide-react';

const About = () => {
  const customStyles = `
    /* Floating Background Blobs - Gerakan Sangat Lambat */
    @keyframes float-slow {
      0%, 100% { transform: translate(0, 0) rotate(0deg); }
      33% { transform: translate(30px, -50px) rotate(10deg); }
      66% { transform: translate(-20px, 20px) rotate(-5deg); }
    }
    
    /* Entrance Animation - Cinematic Fade Up */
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

    /* Icon Pop Interaction */
    @keyframes softPop {
      0% { transform: scale(1); }
      50% { transform: scale(1.15); }
      100% { transform: scale(1); }
    }

    .animate-blob { 
      animation: float-slow 20s ease-in-out infinite; 
    }
    
    .animate-fade-up { 
      opacity: 0; /* Hidden by default */
      animation: fadeUpSmooth 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; 
    }

    /* Staggered Delays (Jeda antar elemen lebih lebar) */
    .delay-100 { animation-delay: 0.2s; }
    .delay-200 { animation-delay: 0.4s; }
    .delay-300 { animation-delay: 0.6s; }
    .delay-500 { animation-delay: 0.8s; }

    /* Hover Effects */
    .hover-soft-lift { transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.5s ease; }
    .hover-soft-lift:hover { transform: translateY(-8px); box-shadow: 0 20px 40px -15px rgba(0,0,0,0.1); }
    
    .group:hover .icon-target { animation: softPop 0.6s ease-out; }
  `;

  const values = [
    { icon: ShieldCheck, title: "Transparansi Penuh", desc: "Setiap Rupiah dan barang tercatat digital dan dipantau publik real-time." },
    { icon: Zap, title: "Respon Cepat", desc: "Pemetaan pintar memprioritaskan area terdampak untuk distribusi instan." },
    { icon: Users, title: "Kolaborasi Warga", desc: "Mengubah setiap warga menjadi relawan potensial berbasis teknologi." }
  ];

  const team = [
    { name: 'Dr. Ahmad Fauzi', role: 'Founder & CEO', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop' },
    { name: 'Siti Aminah', role: 'Head of Logistics', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop' },
    { name: 'Budi Santoso', role: 'Field Coordinator', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop' },
    { name: 'Reza Rahadian', role: 'Lead Developer', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop' }
  ];

  return (
    <div className="bg-white font-sans text-slate-600 min-h-screen overflow-hidden selection:bg-blue-500 selection:text-white">
      <style>{customStyles}</style>
      <PublicNavbar />

      <section className="relative pt-40 pb-32 overflow-hidden bg-slate-50/50">
        
        <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-100/40 rounded-full mix-blend-multiply filter blur-[80px] animate-blob"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan-100/40 rounded-full mix-blend-multiply filter blur-[80px] animate-blob" style={{ animationDelay: '5s' }}></div>
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white border border-blue-100 text-blue-600 text-xs font-bold tracking-widest shadow-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span> TENTANG TANGGAP
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight leading-[1.15] animate-fade-up delay-100">
            Teknologi untuk <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 relative inline-block">
              Kemanusiaan
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-blue-200/50 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10, 100 5" stroke="currentColor" strokeWidth="8" fill="none" /></svg>
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-500 leading-relaxed mb-10 animate-fade-up delay-200">
            Kami membangun jembatan digital antara niat baik donatur dan kebutuhan mendesak korban bencana. <span className="text-slate-800 font-medium">Cepat, Tepat, dan Transparan.</span>
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 -mt-20 relative z-20 animate-fade-up delay-300">
        <div className="bg-white/70 backdrop-blur-xl rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-white p-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center hover-soft-lift">
          {[
            { label: 'Relawan Aktif', val: '5,000+', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Posko Terdaftar', val: '120', icon: MapPin, color: 'text-red-500', bg: 'bg-red-50' },
            { label: 'Dana Tersalurkan', val: 'Rp 25M+', icon: Award, color: 'text-yellow-500', bg: 'bg-yellow-50' },
            { label: 'Daerah Terbantu', val: '34 Prov', icon: Globe, color: 'text-emerald-500', bg: 'bg-emerald-50' }
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center justify-center space-y-3 group cursor-default">
              <div className={`p-4 rounded-2xl ${stat.bg} mb-1 transition-transform duration-500 icon-target`}>
                <stat.icon size={28} className={stat.color} />
              </div>
              <div>
                <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">{stat.val}</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section className="py-32 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            
            <div className="relative group animate-fade-up delay-500">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-cyan-500 rounded-[2rem] transform rotate-3 scale-[1.02] opacity-20 group-hover:rotate-6 transition-transform duration-700 ease-out"></div>
              <img 
                src="https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1000&auto=format&fit=crop" 
                alt="Relawan bekerja" 
                className="relative rounded-[2rem] shadow-2xl border-4 border-white transform transition duration-700 ease-out group-hover:scale-[1.01]"
              />
              <div className="absolute -bottom-8 -right-8 md:-left-8 md:right-auto bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white max-w-xs hover-soft-lift">
                <p className="text-sm font-bold text-slate-800 italic leading-relaxed">
                  "Bencana tidak menunggu kita siap. TANGGAP hadir untuk mempercepat kesiapan itu."
                </p>
                <div className="flex items-center gap-3 mt-4 pt-4 border-t border-slate-200/50">
                   <img src={team[0].img} className="w-10 h-10 rounded-full object-cover shadow-sm border-2 border-white"/>
                   <div className="text-xs">
                      <p className="font-bold text-slate-900">Dr. Ahmad Fauzi</p>
                      <p className="text-slate-500">Founder TANGGAP</p>
                   </div>
                </div>
              </div>
            </div>
            
            <div className="animate-fade-up delay-500">
              <h2 className="text-3xl lg:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">
                Lahir dari Keresahan, <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Tumbuh dengan Harapan.</span>
              </h2>
              <p className="text-slate-600 mb-6 leading-relaxed text-lg">
                TANGGAP didirikan pada tahun 2024 pasca melihat ketidakefisienan distribusi bantuan logistik di lapangan. Banyak bantuan menumpuk di satu titik, sementara titik lain kelaparan.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:bg-blue-50/50 hover:border-blue-100 transition-all duration-300 group">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 bg-white text-blue-600 rounded-xl shadow-sm group-hover:scale-110 transition-transform"><Target size={20}/></div>
                    <h4 className="font-bold text-slate-900">Visi Kami</h4>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">Indonesia tangguh bencana berbasis teknologi terintegrasi.</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:bg-emerald-50/50 hover:border-emerald-100 transition-all duration-300 group">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 bg-white text-emerald-600 rounded-xl shadow-sm group-hover:scale-110 transition-transform"><Heart size={20}/></div>
                    <h4 className="font-bold text-slate-900">Misi Kami</h4>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">Memanusiakan korban melalui pelayanan prima dan transparan.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50 relative overflow-hidden">
         <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent opacity-50"></div>
         
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Nilai Inti Kami</h2>
            <p className="text-slate-500 text-lg">Prinsip yang menjadi pondasi setiap baris kode yang kami tulis.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((val, idx) => (
              <div key={idx} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-cyan-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-blue-200 group-hover:rotate-6">
                  <val.icon size={32} className="transition-transform duration-500 group-hover:scale-110" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{val.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Tim Di Balik Layar</h2>
              <p className="text-slate-500 text-lg">Orang-orang yang mendedikasikan keahliannya.</p>
            </div>
            <button className="hidden md:flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all group">
              Lihat Semua Tim <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <div key={idx} className="group text-center cursor-pointer">
                <div className="relative overflow-hidden rounded-[2rem] mb-6 aspect-[3/4] shadow-md bg-slate-100 border-4 border-transparent group-hover:border-blue-50 transition-all duration-500">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center pb-6 translate-y-8 group-hover:translate-y-0">
                    <div className="flex gap-3 text-white">
                        <div className="p-2 bg-white/20 backdrop-blur rounded-full hover:bg-white hover:text-blue-600 transition hover:scale-110 shadow-lg"><Linkedin size={16}/></div>
                        <div className="p-2 bg-white/20 backdrop-blur rounded-full hover:bg-white hover:text-blue-400 transition hover:scale-110 shadow-lg"><Twitter size={16}/></div>
                    </div>
                  </div>
                </div>
                <h4 className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors duration-300">{member.name}</h4>
                <p className="text-sm text-slate-400 font-medium uppercase tracking-widest mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

     <Footer/>
    </div>
  );
};

export default About;