import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { useEcoStore } from '../store/useEcoStore';
import RoutingMachine from './RoutingMachine'; // 👈 Yangi marshrut komponenti
import 'leaflet/dist/leaflet.css';

// Leaflet markerlari xatoliksiz chiqishi uchun default ikonkalarni sozlash
import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Ikki nuqta orasidagi masofani hisoblash (Metrda)
const getDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371e3;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};

export default function MapView() {
  const { points, filterType } = useEcoStore();
  const toshkentSentri = [41.3111, 69.2797]; // Toshkent koordinatasi

  // 📍 GPS va Marshrut uchun yangi holatlar (State)
  const [userCoords, setUserCoords] = useState(null); 
  const [targetCoords, setTargetCoords] = useState(null); 
  const [loadingGPS, setLoadingGPS] = useState(false);

  // 1. Foydalanuvchi turgan joyni aniqlash
  const getUserLocation = () => {
    setLoadingGPS(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserCoords({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setLoadingGPS(false);
        },
        () => {
          alert("GPS aniqlash imkoni bo'lmadi. Ruxsat berilganini tekshiring.");
          setLoadingGPS(false);
        }
      );
    }
  };

  // 🚀 2. Eng yaqin nuqtani topish va yo'l chizish
  const findNearest = (categoryType) => {
    if (!userCoords) {
      alert("Avval 'Mening joylashuvim' tugmasini bosib, GPS-ni yoqing!");
      return;
    }

    // Nuqtalarni toifasi (category) bo'yicha saralash
    const filtered = points.filter(p => p.category === categoryType);

    if (filtered.length === 0) {
      alert("Xaritada ushbu turdagi nuqta hali yo'q.");
      return;
    }

    let nearest = filtered[0];
    let minDistance = getDistance(userCoords.lat, userCoords.lng, nearest.lat, nearest.lng);

    filtered.forEach((point) => {
      const dist = getDistance(userCoords.lat, userCoords.lng, point.lat, point.lng);
      if (dist < minDistance) {
        minDistance = dist;
        nearest = point;
      }
    });

    setTargetCoords({ lat: nearest.lat, lng: nearest.lng });
    alert(`Eng yaqin nuqta topildi: ${nearest.name || nearest.title}. Masofa: ${Math.round(minDistance)} metr.`);
  };

  const filteredPoints = points.filter(
    (p) => filterType === 'all' || p.type === filterType
  );

  return (
    <div className="flex-1 h-[calc(100vh-4rem)] z-0 relative">
      
      {/* 🧭 MARSHRUT PANELI */}
      <div className="absolute top-4 left-4 z-1000 bg-white p-3 rounded-xl shadow-xl border border-stone-200 flex flex-col gap-2 max-w-xs">
        <button 
          onClick={getUserLocation}
          className={`text-xs font-bold py-2 px-3 rounded-lg text-white transition-all ${userCoords ? 'bg-emerald-600' : 'bg-blue-600 hover:bg-blue-700'}`}
        >
          {loadingGPS ? "🔄 Aniqlanmoqda..." : userCoords ? "✅ Joylashuvingiz aniqlandi" : "📍 1. Mening joylashuvim"}
        </button>

        <div className="h-px bg-stone-200 my-1" />
        <p className="text-[10px] text-stone-500 font-semibold uppercase">Eng yaqin marshrut:</p>
        <button onClick={() => findNearest('plastic')} className="text-left text-xs bg-stone-50 hover:bg-emerald-50 border border-stone-200 p-2 rounded-lg flex items-center gap-2 transition-colors">
          ♻️ Qabul punkti (Plastik)
        </button>
        <button onClick={() => findNearest('construction')} className="text-left text-xs bg-stone-50 hover:bg-amber-50 border border-stone-200 p-2 rounded-lg flex items-center gap-2 transition-colors">
          🗑 Chiqindi konteyneri
        </button>
        <button onClick={() => findNearest('metal')} className="text-left text-xs bg-stone-50 hover:bg-blue-50 border border-stone-200 p-2 rounded-lg flex items-center gap-2 transition-colors">
          🚲 Veloyo'lak / Boshqa
        </button>

        {targetCoords && (
          <button onClick={() => setTargetCoords(null)} className="mt-1 text-[11px] text-red-600 hover:underline font-medium text-center">
            ❌ Marshrutni o'chirish
          </button>
        )}
      </div>

      {/* XARITA */}
      <MapContainer
        center={toshkentSentri}
        zoom={12}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Foydalanuvchi belgisi */}
        {userCoords && (
          <Marker position={[userCoords.lat, userCoords.lng]}>
            <Popup>🎯 Siz shu yerdasiz!</Popup>
          </Marker>
        )}

        {/* Nuqtalar */}
        {filteredPoints.map((point) => (
          <Marker key={point.id} position={[point.lat, point.lng]}>
            <Popup>
              <div className="text-xs p-1">
                <h3 className="font-bold text-sm text-slate-800 mb-1">{point.title || point.name}</h3>
                <p className="text-slate-500 mb-1"><b>Manzil:</b> {point.address}</p>
                <p className="text-emerald-700 font-medium">{point.info}</p>
                {point.type === 'issue' && (
                  <div className="mt-2 text-rose-500 font-bold">
                    🚨 Jamoat ovozi: {point.votes} ta
                  </div>
                )}
              </div>
            </Popup>
          </Marker>
        ))}

        {/* 🔥 Marshrut chizgich komponenti */}
        {userCoords && targetCoords && (
          <RoutingMachine userCoords={userCoords} targetCoords={targetCoords} />
        )}
      </MapContainer>
    </div>
  );
}