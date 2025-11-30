import React, { useState, useRef, useEffect } from 'react';
import { Layers, AlertTriangle, Home, Plus, Info, Settings, MapPin, Trash2, RotateCcw, Search, LocateFixed } from 'lucide-react';

import { MapContainer, TileLayer, Marker, Popup, Circle, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const createCustomIcon = (type) => {
  let colorClass = '';
  let iconHtml = '';

  if (type === 'danger') {
    colorClass = 'text-red-600 bg-red-100 border-red-500';
    iconHtml = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
  } else if (type === 'safe') {
    colorClass = 'text-emerald-600 bg-emerald-100 border-emerald-500';
    iconHtml = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`;
  } else {
    colorClass = 'text-blue-600 bg-blue-100 border-blue-500';
    iconHtml = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>`;
  }

  return L.divIcon({
    className: 'custom-leaflet-icon',
    html: `<div class="${colorClass} w-8 h-8 rounded-full border-2 flex items-center justify-center shadow-lg transform -translate-x-1/2 -translate-y-1/2">${iconHtml}</div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });
};

const MapClickHandler = ({ activeTool, activeZoneType, onAddZone }) => {
  useMapEvents({
    click(e) {
      if (activeTool === 'add') {
        const { lat, lng } = e.latlng;
        onAddZone(lat, lng, activeZoneType);
      }
    },
  });
  return null;
};

const MapController = ({ centerZoom }) => {
  const map = useMap();
  useEffect(() => {
    if (centerZoom) {
      map.flyTo(centerZoom.center, centerZoom.zoom, {
        duration: 2 
      });
    }
  }, [centerZoom, map]);
  return null;
};

const MapManager = () => {
  const [activeTool, setActiveTool] = useState('add'); 
  const [activeZoneType, setActiveZoneType] = useState('danger'); 
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [mapView, setMapView] = useState(null);

  const [zones, setZones] = useState([
    { id: 1, lat: -7.2575, lng: 112.7521, type: 'danger', label: 'Banjir Ketabang', radius: 400 },
    { id: 2, lat: -7.2450, lng: 112.7380, type: 'safe', label: 'Titik Kumpul Tugu', radius: 300 }
  ]);


  const handleAddZone = (lat, lng, type) => {
    const newZone = {
      id: Date.now(),
      lat,
      lng,
      type,
      label: type === 'danger' ? 'Zona Bahaya Baru' : type === 'safe' ? 'Titik Aman' : 'Posko Darurat',
      radius: type === 'posko' ? 0 : 500 
    };
    setZones([...zones, newZone]);
  };

  const handleDeleteZone = (id) => {
    if (activeTool === 'select') {
      setZones(zones.filter((z) => z.id !== id));
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery) return;

    setIsSearching(true);
    
    setTimeout(() => {
      setIsSearching(false);
      const randomLat = -7.24 + (Math.random() - 0.5) * 0.05;
      const randomLng = 112.75 + (Math.random() - 0.5) * 0.05;
      
      setMapView({ 
        center: [randomLat, randomLng], 
        zoom: 16 
      });
    }, 1000);
  };

  const getZoneColor = (type) => {
    switch(type) {
      case 'danger': return { color: '#ef4444', fillColor: '#ef4444' }; 
      case 'safe': return { color: '#10b981', fillColor: '#10b981' };
      case 'posko': return { color: '#3b82f6', fillColor: '#3b82f6' }; 
      default: return { color: 'gray', fillColor: 'gray' };
    }
  };

  return (
    <div className="h-[calc(100vh-2rem)] bg-slate-100 p-4 rounded-3xl flex flex-col gap-4 font-sans overflow-hidden">
      
      <div className="flex-1 relative rounded-2xl overflow-hidden border border-slate-300 shadow-2xl z-0">
        
        <div className="absolute top-4 right-4 z-[400] w-80">
          <form onSubmit={handleSearch} className="relative group/search">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari lokasi..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/60 bg-white/90 backdrop-blur shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-slate-700 transition-all"
            />
            <Search className="absolute left-3 top-3.5 text-slate-400" size={18} />
            {isSearching && (
              <div className="absolute right-3 top-3.5 w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            )}
          </form>
        </div>

        <div className={`absolute top-4 left-4 bottom-4 w-72 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-white/50 p-5 flex flex-col z-[400] transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-[120%]'}`}>
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-bold text-slate-800 flex items-center gap-2">
              <Settings size={18} className="text-slate-400"/> Map Editor
            </h2>
            <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-1 rounded-full font-bold uppercase">G-Maps Style</span>
          </div>

          <div className="space-y-6">
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase mb-3 block">Mode</label>
              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={() => setActiveTool('add')}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border transition ${activeTool === 'add' ? 'bg-blue-50 border-blue-500 text-blue-600 ring-1 ring-blue-500' : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-white'}`}
                >
                  <Plus size={20} className="mb-1"/>
                  <span className="text-[10px] font-bold">Tambah</span>
                </button>
                <button 
                  onClick={() => setActiveTool('select')}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border transition ${activeTool === 'select' ? 'bg-red-50 border-red-500 text-red-600 ring-1 ring-red-500' : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-white'}`}
                >
                  <Trash2 size={20} className="mb-1"/>
                  <span className="text-[10px] font-bold">Hapus</span>
                </button>
              </div>
            </div>

            <div className={`transition-all duration-300 ${activeTool === 'add' ? 'opacity-100' : 'opacity-40 pointer-events-none grayscale'}`}>
              <label className="text-xs font-bold text-slate-400 uppercase mb-3 block">Jenis Zona</label>
              <div className="space-y-2">
                {[
                  { id: 'danger', label: 'Zona Merah', color: 'red' },
                  { id: 'safe', label: 'Zona Hijau', color: 'emerald' },
                  { id: 'posko', label: 'Posko', color: 'blue' }
                ].map((zone) => (
                  <button 
                    key={zone.id}
                    onClick={() => setActiveZoneType(zone.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-left relative overflow-hidden
                      ${activeZoneType === zone.id 
                        ? `bg-${zone.color}-50 border-${zone.color}-500 shadow-sm ring-1 ring-${zone.color}-500` 
                        : 'bg-white border-slate-200 hover:border-slate-300'}`}
                  >
                    <div className={`w-3 h-3 rounded-full ${activeZoneType === zone.id ? `bg-${zone.color}-500` : 'bg-slate-300'}`}></div>
                    <span className={`block font-bold text-sm ${activeZoneType === zone.id ? 'text-slate-800' : 'text-slate-500'}`}>{zone.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-auto pt-6 border-t border-slate-100 space-y-3">
             <button onClick={() => setMapView({ center: [-7.2575, 112.7521], zoom: 13 })} className="w-full py-2 flex items-center justify-center gap-2 text-xs font-bold text-slate-500 hover:bg-slate-100 rounded-lg transition">
              <LocateFixed size={14} /> Reset Kamera
            </button>
            <button onClick={() => setZones([])} className="w-full py-2 flex items-center justify-center gap-2 text-xs font-bold text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition">
              <RotateCcw size={14} /> Hapus Semua Zona
            </button>
          </div>
        </div>

        {!isSidebarOpen && (
          <button onClick={() => setSidebarOpen(true)} className="absolute top-4 left-4 z-[400] bg-white p-2 rounded-lg shadow-md text-slate-600 hover:text-blue-600 transition hover:scale-105">
            <Layers size={20} />
          </button>
        )}

        <MapContainer 
          center={[-7.2575, 112.7521]} 
          zoom={13} 
          scrollWheelZoom={true} 
          className="w-full h-full z-0"
          zoomControl={false} 
        >
       
          <TileLayer
            attribution='&copy; <a href="https://www.google.com/maps">Google Maps</a>'
            url="https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
          />

          <MapController centerZoom={mapView} />

          <MapClickHandler activeTool={activeTool} activeZoneType={activeZoneType} onAddZone={handleAddZone} />

          {zones.map((zone) => (
            <React.Fragment key={zone.id}>
              
              {zone.type !== 'posko' && (
                <Circle 
                  center={[zone.lat, zone.lng]}
                  pathOptions={getZoneColor(zone.type)}
                  radius={zone.radius}
                  eventHandlers={{
                    click: () => handleDeleteZone(zone.id)
                  }}
                />
              )}

              <Marker 
                position={[zone.lat, zone.lng]}
                icon={createCustomIcon(zone.type)}
                eventHandlers={{
                  click: () => handleDeleteZone(zone.id)
                }}
              >
                <Popup className="font-sans">
                  <div className="text-center">
                    <strong className="block text-slate-800">{zone.label}</strong>
                    <span className="text-xs text-slate-500 capitalize">{zone.type} Area</span>
                    {activeTool === 'select' && <p className="text-xs text-red-500 mt-1 font-bold">(Klik icon untuk hapus)</p>}
                  </div>
                </Popup>
              </Marker>

            </React.Fragment>
          ))}

        </MapContainer>

        <div className="absolute bottom-1 left-1 z-[400] bg-white/80 px-2 py-0.5 text-[10px] text-slate-500 rounded-tr-lg pointer-events-none">
          Map data ©2024 Google
        </div>

      </div>
    </div>
  );
};

export default MapManager;