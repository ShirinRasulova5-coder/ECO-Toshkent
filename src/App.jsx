import React, { useState } from 'react';
import Navbar from './components/Navber'; 
import Sidebar from './components/Sidebar';
import MapView from './components/MapView'; 
import AlertNotification from './components/AlertNotification';
import { useLangStore } from './store/useLangStore.jsx';

export default function App() {
  const [showMap, setShowMap] = useState(false);
  const { lang } = useLangStore();

  return (
    <div>
      <div className="w-full min-h-screen flex flex-col font-sans bg-stone-50 relative h-screen overflow-hidden pb-16 md:pb-0">
        <Navbar />

        {/* Asosiy qism */}
        <div className="flex flex-col md:flex-row flex-1 w-full overflow-hidden relative">

          {/* Sidebar (Telefonda xarita yoqilganda yashirinadi) */}
          <div className={`w-full md:w-80 lg:w-96 shrink-0 ${showMap ? 'hidden md:block' : 'block'}`}>
            <Sidebar />
          </div>

          {/* Xarita (Telefonda showMap yoqilsagina to'liq ekranda chiqadi) */}
          <div className={`flex-1 h-[calc(100vh-4rem)] md:block ${showMap ? 'block' : 'hidden'}`}>
            <MapView />
          </div>

        </div>

        {/* 📱 Faqat telefonda ko'rinadigan suzib yuruvchi tugma */}
        <button
          onClick={() => setShowMap(!showMap)}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-9999 md:hidden bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 tracking-wide text-sm border border-emerald-500"
        >
          {showMap ? (
            <>📋 {lang === 'uz' ? "Ro'yxatni ko'rish" : 'Смотреть список'}</>
          ) : (
            <>🗺️ {lang === 'uz' ? "Xaritani ko'rish" : 'Смотреть карту'}</>
          )}
        </button>

        <AlertNotification />
      </div>
    </div>
  );
}