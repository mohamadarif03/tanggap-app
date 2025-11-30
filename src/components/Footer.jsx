import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, Heart, Instagram, Facebook, Twitter, Linkedin,
  MapPin, Mail, Phone
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8 relative z-10 font-sans text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center text-lg shadow-lg shadow-blue-200">
                <ShieldCheck size={24} />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl text-slate-900 leading-none tracking-tight">TANGGAP</span>
                <span className="text-[10px] text-slate-400 font-bold tracking-widest mt-0.5">DISASTER RESPONSE</span>
              </div>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed pr-4">
              Platform tanggap bencana terintegrasi untuk Indonesia yang lebih tangguh. Kami menghubungkan donatur, relawan, dan korban secara transparan.
            </p>
            <div className="flex gap-3 pt-2">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, idx) => (
                <a 
                  key={idx} 
                  href="#" 
                  className="w-9 h-9 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300 transform hover:scale-110"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-5 text-sm uppercase tracking-wide">Navigasi Utama</h4>
            <ul className="space-y-3 text-sm font-medium">
              <li>
                <Link to="/" className="hover:text-blue-600 hover:translate-x-1 inline-block transition-all">Beranda</Link>
              </li>
              <li>
                <Link to="/logistik" className="hover:text-blue-600 hover:translate-x-1 inline-block transition-all">Pantau Logistik</Link>
              </li>
              <li>
                <Link to="/tentang-kami" className="hover:text-blue-600 hover:translate-x-1 inline-block transition-all">Tentang Kami</Link>
              </li>
              <li>
                <Link to="/kontak" className="hover:text-blue-600 hover:translate-x-1 inline-block transition-all">Kontak</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-5 text-sm uppercase tracking-wide">Dukungan</h4>
            <ul className="space-y-3 text-sm font-medium">
              <li>
                <a href="#" className="hover:text-blue-600 hover:translate-x-1 inline-block transition-all">Pusat Bantuan (FAQ)</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 hover:translate-x-1 inline-block transition-all">Kebijakan Privasi</a>
              </li>
              <li>
                <Link to="/syarat-ketentuan" className="hover:text-blue-600 hover:translate-x-1 inline-block transition-all">Syarat & Ketentuan</Link>
              </li>
              <li>
                <Link to="/kontak" className="hover:text-blue-600 hover:translate-x-1 inline-block transition-all">Hubungi Kami</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-5 text-sm uppercase tracking-wide">Kantor Pusat</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-blue-600 mt-0.5 shrink-0" />
                <span className="text-slate-500">Jl. Ketintang No. 156,<br />Surabaya, Jawa Timur 60231</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-blue-600 shrink-0" />
                <a href="mailto:halo@tanggap.id" className="text-slate-500 hover:text-blue-600 transition">halo@tanggap.id</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-blue-600 shrink-0" />
                <a href="tel:+6281234567890" className="text-slate-500 hover:text-blue-600 transition">+62 812 3456 7890</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-400">
          <p>&copy; {new Date().getFullYear()} TANGGAP Project. All rights reserved.</p>
          <div className="flex items-center gap-1 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
            <span>Designed with</span>
            <Heart size={12} className="text-red-500 fill-red-500 animate-pulse" />
            <span>for Humanity</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;