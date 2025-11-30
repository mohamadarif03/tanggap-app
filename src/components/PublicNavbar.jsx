import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, Menu, X } from 'lucide-react';

const PublicNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Logistik', path: '/logistik' },
    { name: 'Tentang Kami', path: '/tentang-kami' },
    { name: 'Kontak', path: '/kontak' },    
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navbarClass = isScrolled 
    ? 'bg-white/90 backdrop-blur-md shadow-md py-2' 
    : 'bg-transparent py-4';

  const textColor = 'text-slate-800'; 

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${navbarClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          <Link to="/" className="flex items-center gap-3 cursor-pointer group">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 bg-primary/20 rounded-xl rotate-6 group-hover:rotate-12 transition duration-300"></div>
              <div className="absolute inset-0 bg-primary text-white rounded-xl flex items-center justify-center text-lg shadow-lg shadow-blue-500/30 z-10">
                <ShieldCheck size={24} />
              </div>
            </div>
            <span className={`font-bold text-2xl tracking-tight ${textColor}`}>TANGGAP</span>
          </Link>

          <nav className="hidden md:flex space-x-1">
            {navLinks.map((item) => (
              <Link 
                key={item.name}
                to={item.path}
                className={`px-4 py-2 text-sm font-semibold rounded-full transition
                  ${isActive(item.path) 
                    ? 'text-primary bg-blue-50' 
                    : 'text-slate-600 hover:text-primary hover:bg-slate-50'
                  }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-1.5 bg-yellow-50 text-yellow-700 text-xs font-bold rounded-full border border-yellow-200 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
              </span>
              SIAGA 2
            </div>
            <Link 
              to="/login"
              className="bg-slate-900 text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-slate-800 transition duration-300 hover:shadow-lg flex items-center gap-2"
            >
              Login / Register
            </Link>
          </div>

          <button 
            className="md:hidden text-slate-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 shadow-xl absolute w-full left-0 animate-[fadeIn_0.2s_ease-out]">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((item) => (
              <Link 
                key={item.name}
                to={item.path}
                className={`block px-4 py-3 text-base font-medium rounded-lg
                  ${isActive(item.path) 
                    ? 'text-primary bg-blue-50' 
                    : 'text-slate-600 hover:text-primary hover:bg-slate-50'
                  }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-slate-100">
               <Link 
                to="/login"
                className="block w-full text-center bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Masuk Akun
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default PublicNavbar;