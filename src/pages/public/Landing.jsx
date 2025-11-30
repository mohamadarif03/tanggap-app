import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import PublicNavbar from '../../components/PublicNavbar';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'leaflet/dist/leaflet.css';
import Footer from '../../components/Footer';

import { 
  ShieldCheck, AlertTriangle, CloudRain, RadioTower, HeartHandshake, 
  MapPin, ArrowRight, Check, Search, Menu, Triangle, LifeBuoy, 
  CloudLightning, Activity, Siren, Smartphone, Phone, Stethoscope, 
  PersonStanding, ChevronDown, Heart 
} from 'lucide-react';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});
const NewsContent = () => (
  <>
    <span className="mx-8 font-bold inline-flex items-center gap-2 text-sm text-white">
      <AlertTriangle size={16} className="text-danger animate-pulse" /> 
      BREAKING: Debit air Sungai Brantas meningkat 50cm, status SIAGA.
    </span>

    <span className="mx-8 font-bold inline-flex items-center gap-2 text-sm text-white">
      <CloudRain size={16} className="text-blue-400" /> 
      CUACA: Hujan deras diprediksi mengguyur wilayah Selatan hingga dini hari.
    </span>

    <span className="mx-8 font-bold inline-flex items-center gap-2 text-sm text-white">
      <HeartHandshake size={16} className="text-emerald-400" /> 
      DONASI: Posko GOR kekurangan stok selimut, pampers, dan air bersih.
    </span>

    <span className="mx-8 font-bold inline-flex items-center gap-2 text-sm text-white">
      <Stethoscope size={16} className="text-purple-400" /> 
      MEDIS: Layanan kesehatan gratis dibuka di Tenda Oranye Balai Desa.
    </span>

    <span className="mx-8 font-bold inline-flex items-center gap-2 text-sm text-white">
      <Siren size={16} className="text-yellow-500" /> 
      LALU LINTAS: Jembatan Sawunggaling ditutup sementara, harap gunakan jalur alternatif.
    </span>
  </>
);
const Landing = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const mapWrapperRef = useRef(null);

  useEffect(() => {
    AOS.init({
      once: true,
      duration: 800,
      easing: 'ease-out-cubic',
    });

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      mapWrapperRef.current.requestFullscreen().catch(err => {
        alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div className="font-sans text-slate-600 antialiased bg-slate-50 overflow-x-hidden selection:bg-primary selection:text-white">
      
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/3 w-96 h-96 bg-emerald-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

    <PublicNavbar />

    <div className="pt-24 pb-4">
      <div className="w-full bg-dark text-white py-2 border-y-2 border-warning relative z-40 flex overflow-hidden">
        
        <div className="animate-marquee whitespace-nowrap flex min-w-full shrink-0 items-center">
           <NewsContent />
        </div>

        <div className="animate-marquee whitespace-nowrap flex min-w-full shrink-0 items-center" aria-hidden="true">
           <NewsContent />
        </div>

      </div>
    </div>

      <section className="pt-10 pb-20 lg:pb-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div data-aos="fade-up" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-100 text-primary text-sm font-bold shadow-sm mb-8 hover:scale-105 transition cursor-default">
            <RadioTower size={16} className="animate-pulse" />
            Sistem Penanggulangan Bencana Terpadu v2.0
          </div>

          <h1 data-aos="fade-up" data-aos-delay="100" className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight">
            Satu Aksi, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Sejuta Keselamatan.</span>
          </h1>

          <p data-aos="fade-up" data-aos-delay="200" className="text-lg lg:text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            Platform gotong royong warga berbasis data real-time. Laporkan bahaya instan atau salurkan bantuan logistik tanpa perantara.
          </p>

          <div data-aos="fade-up" data-aos-delay="300" className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <Link to="/darurat" className="group relative px-8 py-5 bg-gradient-to-br from-red-500 to-red-600 text-white rounded-2xl font-bold text-lg shadow-[0_0_0_0_rgba(239,68,68,0.7)] hover:shadow-[0_0_0_10px_rgba(239,68,68,0)] transition-all transform active:scale-95 flex items-center justify-center gap-4 w-full sm:w-auto overflow-hidden">
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <RadioTower size={24} className="animate-pulse relative z-10" />
              <div className="text-left leading-tight relative z-10">
                <div className="text-[10px] uppercase tracking-wider opacity-80">Mode Darurat</div>
                <div>SAYA BUTUH BANTUAN</div>
              </div>
            </Link>

            <Link to="/donasi" className="group px-8 py-5 bg-white text-slate-800 border border-slate-200 rounded-2xl font-bold text-lg hover:border-emerald-500 hover:text-emerald-600 shadow-lg shadow-slate-200/50 transition transform active:scale-95 flex items-center justify-center gap-4 w-full sm:w-auto">
              <HeartHandshake size={28} className="text-emerald-500 group-hover:scale-110 transition" />
              <div className="text-left leading-tight">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Mode Donasi</div>
                <div>SAYA INGIN MEMBANTU</div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50/50 py-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-8" data-aos="fade-in">Bekerjasama Dengan Instansi Resmi</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500" data-aos="fade-up">
            <div className="flex items-center gap-2 font-black text-xl text-slate-800"><Triangle className="text-orange-500" size={32} fill="currentColor"/> <span>BNPB</span></div>
            <div className="flex items-center gap-2 font-black text-xl text-slate-800"><LifeBuoy className="text-orange-600" size={32} /> <span>BASARNAS</span></div>
            <div className="flex items-center gap-2 font-black text-xl text-slate-800"><CloudLightning className="text-blue-500" size={32} /> <span>BMKG</span></div>
            <div className="flex items-center gap-2 font-black text-xl text-slate-800"><Activity className="text-red-600" size={32} /> <span>PMI</span></div>
            <div className="flex items-center gap-2 font-black text-xl text-slate-800"><Siren className="text-yellow-500" size={32} /> <span>POLRI</span></div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-8 lg:-mt-10 relative z-20 pointer-events-auto" data-aos="zoom-in-up">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 lg:p-8 shadow-2xl shadow-blue-900/5 border border-white/60">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-4 lg:gap-8 divide-x-0 lg:divide-x divide-slate-200/50">
            
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-extrabold text-danger mb-1">12</div>
              <div className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-widest">Titik Bahaya</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-extrabold text-safe mb-1">5</div>
              <div className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-widest">Posko Aktif</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-extrabold text-primary mb-1">142</div>
              <div className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-widest">Relawan</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-extrabold text-slate-800 mb-1">24 Jam</div>
              <div className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-widest">Monitoring</div>
            </div>

          </div>
        </div>
      </section>

      <section id="pantauan" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10">
            <div className="max-w-xl" data-aos="fade-right">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-3">Peta Situasi Real-time</h2>
              <p className="text-slate-500 text-lg">Pantau penyebaran banjir, lokasi posko, dan titik kumpul aman di sekitarmu.</p>
            </div>
            <div className="flex gap-2 mt-4 md:mt-0" data-aos="fade-left">
              <span className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-danger animate-pulse"></span> Bahaya
              </span>
              <span className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-safe"></span> Aman
              </span>
            </div>
          </div>

          <div 
            ref={mapWrapperRef}
            className="relative w-full h-[400px] lg:h-[600px] rounded-[2.5rem] overflow-hidden group shadow-2xl border-4 border-white transition-all duration-500" 
            data-aos="fade-up"
          >
            <MapContainer center={[-7.2575, 112.7521]} zoom={13} scrollWheelZoom={false} className="h-full w-full z-0">
               <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={[-7.2575, 112.7521]}>
                <Popup>Lokasi Anda: Gayungan</Popup>
              </Marker>
            </MapContainer>

            <div className="absolute top-6 left-6 z-[400] bg-white/90 backdrop-blur p-5 rounded-2xl shadow-lg max-w-xs animate-[blob_10s_infinite]">
              <h4 className="font-bold text-slate-800 text-sm mb-1 flex items-center"><MapPin size={16} className="text-primary mr-2"/> Lokasi Anda</h4>
              <p className="text-xs text-slate-500 font-medium">Kec. Gayungan, Surabaya</p>
              <div className="mt-3 w-full bg-yellow-50 text-yellow-700 text-[10px] font-bold px-3 py-2 rounded-lg text-center border border-yellow-200 flex items-center justify-center gap-2">
                <AlertTriangle size={12}/> RADIUS 5KM: SIAGA BANJIR
              </div>
            </div>

            <div className="absolute bottom-6 right-6 z-[400]">
              <button onClick={toggleFullScreen} className="bg-dark text-white font-bold py-3 px-6 rounded-full shadow-2xl hover:bg-primary transition transform hover:scale-105 flex items-center gap-2">
                 <Search size={16} /> Full Screen
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="logistik" className="py-24 bg-white/50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16" data-aos="fade-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Kebutuhan Logistik Posko</h2>
            <p className="text-slate-500 text-lg">Transparansi data bantuan agar tepat sasaran dan tidak menumpuk di satu titik.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div data-aos="fade-up" data-aos-delay="0" className="group bg-white/80 backdrop-blur-sm rounded-[2rem] p-8 shadow-xl hover:shadow-2xl shadow-red-100/50 border border-slate-100 relative overflow-hidden transition-all duration-300 hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-bl-[100px] -mr-8 -mt-8 transition-all group-hover:scale-150"></div>
              <div className="flex justify-between items-start mb-6">
                <span className="bg-red-50 text-red-600 text-[10px] font-extrabold px-3 py-1.5 rounded-full border border-red-100 tracking-wider">URGENT</span>
                <span className="flex items-center text-xs text-slate-400 font-bold gap-1"><MapPin size={12}/> 0.5 KM</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Posko Balai Desa</h3>
              <div className="space-y-5 mb-8">
                <div>
                  <div className="flex justify-between text-sm mb-2 font-medium"><span className="text-slate-600">Selimut</span><span className="text-red-600">Kurang 80</span></div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden"><div className="bg-red-500 h-full rounded-full w-[20%] shadow-[0_0_10px_rgba(239,68,68,0.5)]"></div></div>
                </div>
              </div>
              <button className="w-full py-4 rounded-xl bg-red-600 text-white font-bold shadow-lg shadow-red-200 hover:bg-red-700 hover:shadow-red-300 transition-all flex justify-center items-center gap-2 group-hover:gap-4">
                Kirim Bantuan <ArrowRight size={16}/>
              </button>
            </div>

            <div data-aos="fade-up" data-aos-delay="100" className="group bg-white/80 backdrop-blur-sm rounded-[2rem] p-8 shadow-lg hover:shadow-2xl border border-slate-100 transition-all duration-300 hover:-translate-y-2">
               <div className="flex justify-between items-start mb-6">
                <span className="bg-yellow-50 text-yellow-600 text-[10px] font-extrabold px-3 py-1.5 rounded-full border border-yellow-100 tracking-wider">SIAGA</span>
                <span className="flex items-center text-xs text-slate-400 font-bold gap-1"><MapPin size={12}/> 2.1 KM</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Posko GOR</h3>
              <div className="space-y-5 mb-8">
                <div>
                  <div className="flex justify-between text-sm mb-2 font-medium"><span className="text-slate-600">Makanan Bayi</span><span className="text-yellow-600">Kurang 20</span></div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden"><div className="bg-yellow-500 h-full rounded-full w-[60%]"></div></div>
                </div>
              </div>
              <button className="w-full py-4 rounded-xl bg-white border-2 border-slate-100 text-slate-600 font-bold hover:border-primary hover:text-primary hover:bg-blue-50 transition-all">
                Kirim Bantuan
              </button>
            </div>

            <div data-aos="fade-up" data-aos-delay="200" className="bg-slate-50/80 backdrop-blur-sm rounded-[2rem] p-8 border border-slate-100 opacity-80 hover:opacity-100 transition">
               <div className="flex justify-between items-start mb-6">
                <span className="bg-emerald-100 text-emerald-700 text-[10px] font-extrabold px-3 py-1.5 rounded-full tracking-wider">TERPENUHI</span>
                <span className="flex items-center text-xs text-slate-400 font-bold gap-1"><MapPin size={12}/> 3.5 KM</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-700 mb-6">Dapur Umum Masjid</h3>
              <div className="space-y-5 mb-8">
                <div>
                  <div className="flex justify-between text-sm mb-2 font-medium"><span className="text-slate-600">Beras</span><span className="text-emerald-600">95%</span></div>
                  <div className="w-full bg-white rounded-full h-2.5 overflow-hidden"><div className="bg-emerald-500 h-full rounded-full w-[95%]"></div></div>
                </div>
              </div>
              <button className="w-full py-4 rounded-xl bg-slate-200 text-slate-400 font-bold cursor-not-allowed flex items-center justify-center gap-2">
                <Check size={16}/> Stok Aman
              </button>
            </div>
          </div>
        </div>
      </section>

     <section id="mobile-app" className="py-24 relative overflow-hidden bg-gradient-to-br from-slate-900 to-blue-900 text-white">
  <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] animate-pulse"></div>
  
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    <div className="flex flex-col lg:flex-row items-center gap-16">
      <div className="lg:w-1/2" data-aos="fade-right">
        <div className="inline-block bg-white/10 px-4 py-2 rounded-full text-sm font-bold text-blue-300 mb-6 border border-white/10">
          <Smartphone size={16} className="inline mr-2" /> Aplikasi Resmi
        </div>
        <h2 className="text-4xl lg:text-5xl font-extrabold leading-tight mb-6">Sistem Siaga Bencana dalam Genggaman.</h2>
        <p className="text-slate-300 text-lg mb-8 leading-relaxed">
          Dapatkan notifikasi dini gempa & banjir, panduan evakuasi offline, dan fitur SOS satu tombol langsung dari smartphone Anda.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold flex items-center gap-3 hover:bg-slate-200 transition">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" /></svg>
            <div className="text-left leading-none">
              <div className="text-[10px] uppercase">GET IT ON</div>
              <div className="text-lg">Google Play</div>
            </div>
          </button>
          <button className="bg-transparent border border-white/30 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-3 hover:bg-white/10 transition">
              <svg className='w-6 h-6 bi bi-apple' xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282"/>
              </svg>
              <div className="text-left leading-none">
                <div className="text-[10px] uppercase">Download on the</div>
                <div className="text-lg">App Store</div>
              </div>
          </button>
        </div>

        <div className="mt-8 flex items-center gap-4 text-sm text-slate-400">
          <div className="flex -space-x-2">
            <img 
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80" 
              alt="User 1" 
              className="w-8 h-8 rounded-full border-2 border-slate-900 object-cover" 
            />
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" 
              alt="User 2" 
              className="w-8 h-8 rounded-full border-2 border-slate-900 object-cover" 
            />
            <img 
              src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=100&q=80" 
              alt="User 3" 
              className="w-8 h-8 rounded-full border-2 border-slate-900 object-cover" 
            />
          </div>
          <p>Dipercaya oleh <span className="text-white font-bold">100k+ Warga</span></p>
        </div>
      </div>

     <div className="lg:w-1/2 flex justify-center relative" data-aos="fade-left">
        
        <link rel="stylesheet" type="text/css" href="https://unpkg.com/@phosphor-icons/web/src/bold.css" />
        <link rel="stylesheet" type="text/css" href="https://unpkg.com/@phosphor-icons/web/src/fill.css" />
        <link rel="stylesheet" type="text/css" href="https://unpkg.com/@phosphor-icons/web/src/regular.css" />

        <div className="absolute inset-0 bg-blue-500/20 blur-[60px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 w-[300px] md:w-[320px] h-[660px] bg-slate-50 rounded-[3rem] border-[8px] border-slate-800 shadow-2xl rotate-[-6deg] animate-float overflow-hidden flex flex-col font-sans selection:bg-none transform transition-transform hover:rotate-0 hover:scale-105 duration-500">
          
          <style>{`
            @keyframes pulse-ring {
              0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
              70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
              100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
            }
            .animate-pulse-custom { animation: pulse-ring 2s infinite; }
          `}</style>

          <div className="pt-8 pb-3 px-5 bg-white sticky top-0 z-30 border-b border-slate-100">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-slate-200 overflow-hidden border border-slate-100">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 font-medium leading-none mb-1">Lokasi Kamu</p>
                  <div className="flex items-center gap-1 text-slate-800 font-bold text-xs">
                    <span>Malang, Jatim</span>
                    <i className="ph-fill ph-caret-down text-[10px] text-slate-400"></i>
                  </div>
                </div>
              </div>
              <button className="relative w-9 h-9 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-600">
                <i className="ph ph-bell text-lg"></i>
                <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full border border-white"></span>
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-hidden bg-slate-50 relative">
            
            <div className="px-5 mt-4 mb-4">
              <div className="bg-red-50 rounded-[20px] p-3.5 border border-red-100 flex items-center justify-between relative overflow-hidden group">
                <div className="absolute -right-6 -top-6 w-24 h-24 bg-red-200 rounded-full blur-2xl opacity-50"></div>
                <div className="relative z-10">
                  <h2 className="text-red-700 font-bold text-sm leading-tight">Butuh<br/>Bantuan?</h2>
                  <p className="text-red-400 text-[9px] mt-1">Sinyal SOS ke Tim SAR.</p>
                </div>
                <button className="relative z-10 w-11 h-11 rounded-full bg-gradient-to-br from-red-500 to-red-600 text-white flex items-center justify-center shadow-lg shadow-red-200 animate-pulse-custom">
                  <i className="ph-fill ph-siren text-xl"></i>
                </button>
              </div>
            </div>

            <div className="px-5 mb-5">
              <div className="bg-blue-600 rounded-[24px] p-4 text-white shadow-xl shadow-blue-200 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-blue-100 text-[10px] font-medium mb-1">Total Donasi</p>
                    <h3 className="text-lg font-bold">Rp 1.250.000</h3>
                  </div>
                  <div className="bg-blue-500/50 p-1.5 rounded-lg backdrop-blur-sm h-fit">
                    <i className="ph-fill ph-trend-up text-white text-sm"></i>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 bg-white text-blue-600 py-2 rounded-xl text-[10px] font-bold flex items-center justify-center gap-1.5">
                    <i className="ph-bold ph-plus"></i> Top Up
                  </button>
                  <button className="flex-1 bg-blue-500 text-white py-2 rounded-xl text-[10px] font-bold flex items-center justify-center gap-1.5 border border-blue-400">
                    <i className="ph-bold ph-clock-counter-clockwise"></i> Riwayat
                  </button>
                </div>
              </div>
            </div>

            <div className="px-5 mb-5">
              <h3 className="font-bold text-slate-800 mb-3 text-xs">Layanan Utama</h3>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { icon: 'ph-hand-heart', color: 'text-blue-500', label: 'Donasi' },
                  { icon: 'ph-package', color: 'text-orange-500', label: 'Logistik' },
                  { icon: 'ph-users-three', color: 'text-green-500', label: 'Relawan' },
                  { icon: 'ph-squares-four', color: 'text-purple-500', label: 'Lainnya' }
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-1.5 cursor-pointer group">
                    <div className="w-11 h-11 rounded-2xl bg-white border border-slate-100 flex items-center justify-center shadow-sm transition-colors">
                      <i className={`ph-fill ${item.icon} text-lg ${item.color}`}></i>
                    </div>
                    <span className="text-[9px] font-medium text-slate-600">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-50 to-transparent pointer-events-none z-10"></div>
            
            <div className="px-5 opacity-50">
               <h3 className="font-bold text-slate-800 text-xs mb-2">Bencana Terkini</h3>
               <div className="flex gap-3">
                   <div className="w-40 h-24 bg-white rounded-xl border border-slate-100"></div>
                   <div className="w-40 h-24 bg-white rounded-xl border border-slate-100"></div>
               </div>
            </div>

          </div>

          <div className="absolute bottom-0 w-full bg-white/90 backdrop-blur-md border-t border-slate-200 pb-6 pt-3 px-6 z-40 rounded-b-[2.5rem]">
            <div className="flex justify-between items-center">
              <div className="flex flex-col items-center gap-0.5 text-blue-600">
                <i className="ph-fill ph-house text-xl"></i>
                <span className="text-[9px] font-bold">Home</span>
              </div>
              <div className="flex flex-col items-center gap-0.5 text-slate-400">
                <i className="ph-fill ph-compass text-xl"></i>
                <span className="text-[9px] font-medium">Peta</span>
              </div>
              <div className="relative -top-5">
                <button className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center shadow-lg shadow-slate-300">
                  <i className="ph-fill ph-qr-code text-xl"></i>
                </button>
              </div>
              <div className="flex flex-col items-center gap-0.5 text-slate-400">
                <i className="ph-fill ph-chat-circle-text text-xl"></i>
                <span className="text-[9px] font-medium">Chat</span>
              </div>
              <div className="flex flex-col items-center gap-0.5 text-slate-400">
                <i className="ph-fill ph-user text-xl"></i>
                <span className="text-[9px] font-medium">Akun</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</section>

      <section id="edukasi" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-aos="fade-down">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Edukasi & Mitigasi</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">Knowledge is safety. Pelajari langkah preventif sebelum bencana terjadi.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div data-aos="fade-up" className="group bg-white border border-slate-100 p-8 rounded-3xl hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer shadow-sm">
              <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-blue-500 group-hover:text-white transition-all">
                <Stethoscope size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Tas Siaga Bencana</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">Checklist wajib: Dokumen, Obat, Senter, Makanan, dan Powerbank.</p>
              <span className="text-xs font-bold text-blue-600 flex items-center gap-2">
                BACA PANDUAN <ArrowRight size={14}/>
              </span>
            </div>

            <div data-aos="fade-up" data-aos-delay="100" className="group bg-white border border-slate-100 p-8 rounded-3xl hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer shadow-sm">
              <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-red-500 group-hover:text-white transition-all">
                <PersonStanding size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Rute Evakuasi</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">Kenali jalur hijau menuju titik kumpul. Hindari jembatan & tiang listrik.</p>
              <span className="text-xs font-bold text-red-600 flex items-center gap-2">
                LIHAT PETA <ArrowRight size={14}/>
              </span>
            </div>

            <div data-aos="fade-up" data-aos-delay="200" className="group bg-white border border-slate-100 p-8 rounded-3xl hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer shadow-sm">
              <div className="w-16 h-16 bg-yellow-50 text-yellow-500 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-yellow-500 group-hover:text-white transition-all">
                <Phone size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Kontak Darurat</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">Simpan di speed dial: Basarnas (115), Polisi (110), Ambulans (118).</p>
              <span className="text-xs font-bold text-yellow-600 flex items-center gap-2">
                SIMPAN KONTAK <ArrowRight size={14}/>
              </span>
            </div>
          </div>
        </div>
      </section>

       <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12" data-aos="fade-up">
                <h2 className="text-3xl font-bold text-slate-900">Pertanyaan Sering Diajukan</h2>
                <p className="text-slate-500 mt-2">Informasi tambahan seputar penggunaan sistem TANGGAP.</p>
            </div>

            <div className="space-y-4" data-aos="fade-up" data-aos-delay="100">
                <details className="group bg-white rounded-2xl shadow-sm border border-slate-200 open:ring-2 open:ring-primary/20 transition-all">
                    <summary className="flex cursor-pointer items-center justify-between p-6 font-bold text-slate-800 hover:text-primary transition">
                        Bagaimana cara melaporkan banjir di area saya?
                        <span className="transition group-open:rotate-180">
                            <ChevronDown className="text-slate-400" />
                        </span>
                    </summary>
                    <div>
                        <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100/50 pt-4">
                            Anda dapat menekan tombol "Mode Darurat" berwarna merah di halaman utama. Sistem akan meminta akses lokasi GPS Anda dan mengirimkan sinyal ke posko terdekat dalam radius 5KM.
                        </div>
                    </div>
                </details>

                <details className="group bg-white rounded-2xl shadow-sm border border-slate-200 open:ring-2 open:ring-primary/20 transition-all">
                    <summary className="flex cursor-pointer items-center justify-between p-6 font-bold text-slate-800 hover:text-primary transition">
                        Apakah donasi logistik harus diantar sendiri?
                        <span className="transition group-open:rotate-180">
                           <ChevronDown className="text-slate-400" />
                        </span>
                    </summary>
                    <div>
                        <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100/50 pt-4">
                            Tidak selalu. Jika Anda memilih opsi "Pick Up" pada aplikasi, relawan kami akan menjemput bantuan logistik ke lokasi Anda. Namun, Anda juga diperbolehkan mengantar langsung ke Posko yang bertanda "Kekurangan Stok".
                        </div>
                    </div>
                </details>

                <details className="group bg-white rounded-2xl shadow-sm border border-slate-200 open:ring-2 open:ring-primary/20 transition-all">
                    <summary className="flex cursor-pointer items-center justify-between p-6 font-bold text-slate-800 hover:text-primary transition">
                        Apakah aplikasi ini bisa berjalan tanpa internet?
                        <span className="transition group-open:rotate-180">
                           <ChevronDown className="text-slate-400" />
                        </span>
                    </summary>
                    <div>
                        <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100/50 pt-4">
                            Fitur "Panduan Offline" dan "Senter SOS" dapat digunakan tanpa internet. Namun, untuk pelaporan lokasi dan update peta real-time, koneksi internet tetap diperlukan.
                        </div>
                    </div>
                </details>
            </div>
        </div>
      </section>

    <Footer />
    </div>
  );
};

export default Landing;