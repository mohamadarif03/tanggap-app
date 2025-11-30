import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ShieldCheck, LayoutDashboard, RadioTower, Package, Users, Map, LogOut } from 'lucide-react'; 

const AdminSidebar = () => {
  const navigate = useNavigate();

  const navClass = ({ isActive }) => 
    `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
      isActive 
        ? 'bg-blue-50 text-primary font-bold shadow-sm' 
        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
    }`;

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col z-20 hidden md:flex">
      <div className="h-20 flex items-center px-8 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg">
            <ShieldCheck size={18} />
          </div>
          <div>
            <h1 className="font-extrabold text-lg text-slate-800 tracking-tight leading-none">TANGGAP</h1>
            <span className="text-[10px] font-bold text-slate-400 tracking-widest">ADMIN PANEL</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
        <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Utama</p>
        
        <NavLink to="/admin/dashboard" className={navClass}>
          <LayoutDashboard size={20} /> Dashboard
        </NavLink>

        <NavLink to="/admin/sos" className={navClass}>
          <RadioTower size={20} /> Laporan SOS
        </NavLink>

        <NavLink to="/admin/inventory" className={navClass}>
          <Package size={20} /> Logistik
        </NavLink>
        
        <NavLink to="/admin/verification" className={navClass}>
          <Users size={20} /> Verifikasi
        </NavLink>

        <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-6 mb-2">Manajemen</p>
        
        <NavLink to="/admin/map" className={navClass}>
          <Map size={20} /> Peta Zona
        </NavLink>
      </nav>

      <div className="p-4 border-t border-slate-100">
        <button onClick={() => navigate('/')} className="flex items-center gap-3 w-full px-4 py-2 text-slate-500 hover:text-danger hover:bg-red-50 rounded-xl transition-all font-medium text-sm">
          <LogOut size={18} /> Keluar
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;