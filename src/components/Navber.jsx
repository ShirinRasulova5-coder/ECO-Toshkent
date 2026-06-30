import React, { useState } from 'react';
import { useLangStore } from '../store/useLangStore'; // Agar til stori bo'lsa (chap papkada ko'rindi)

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // 👈 Faqat shu yangi oyna ochilishi uchun state

  return (
    <>
      {/* 🟢 NAVBAR ASOSIY TUZILMASI */}
      <nav className="w-full h-16 bg-emerald-600 text-white px-4 md:px-6 flex items-center justify-between shadow-md z-9999 relative">
        <div className="flex items-center gap-2">
          <span className="text-xl">🌱</span>
          <h1 className="font-bold text-base md:text-lg tracking-wide">Eco-Radar & GreenSpot AI</h1>
        </div>

        {/* O'NG TOMONDAGI TUGMALAR BLOCKI */}
        <div className="flex items-center gap-3">
          
          {/* 🔥 SIZ CHIZGAN JOYGA TUSHADIGAN YANGI TUGMA */}
          <button
            onClick={() => setIsOpen(true)}
            className="bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs md:text-sm px-3 py-2 rounded-lg transition-all shadow-inner border border-emerald-500 active:scale-95"
          >
            ⚠️ Ekologik muammolar
          </button>

          {/* SIZNING ESKI RUSSKIY TUGMAGIZ (O'zgarishsiz qoladi) */}
          <button className="bg-emerald-800 text-white font-medium text-xs md:text-sm px-3 py-2 rounded-lg flex items-center gap-1 hover:bg-emerald-900 transition-colors">
            🌐 РУССКИЙ
          </button>
        </div>
      </nav>

      {/* 🔴 MODAL POPUP (Faqat tugma bosilganda ko'rinadi, xaritaga yoki boshqa joyga xalaqit bermaydi) */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-100000 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl flex flex-col text-stone-700">
            
            {/* Sarlavha */}
            <div className="p-4 border-b border-stone-100 flex items-center justify-between bg-stone-50 sticky top-0">
              <h2 className="font-bold text-base md:text-lg text-stone-800 flex items-center gap-2">
                🇺🇿 O‘zbekistondagi Dolzarb Ekologik Muammolar
              </h2>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-stone-400 hover:text-stone-600 bg-stone-200/50 hover:bg-stone-200 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Matnlar */}
            <div className="p-6 flex flex-col gap-5 text-xs md:text-sm leading-relaxed overflow-y-auto">
              <div>
                <h3 className="font-bold text-stone-800 text-sm md:text-base mb-1">🌊 1. Orol dengizi fojiasi</h3>
                <p>Orolqum sahrosidan har yili millionlab tonna zaharli tuz va chang havoga ko‘tarilib, yuzlab kilometrga tarqalmoqda. Bu Qoraqalpog‘iston va Xorazm hududida aholi salomatligiga jiddiy zarar yetkazmoqda.</p>
              </div>

              <div className="h-px bg-stone-100" />

              <div>
                <h3 className="font-bold text-stone-800 text-sm md:text-base mb-1">🌫️ 2. Havo ifloslanishi (PM2.5)</h3>
                <p>Toshkent shahri va sanoat markazlarida avtotransport ko‘pligi, sifatsiz yoqilg‘i, qurilish changlari hamda qishda ko‘mir va mazut yoqilishi oqibatida havodagi zararli mikrozarralar miqdori me’yordan o‘nlab barobar oshib bormoqda.</p>
              </div>

              <div className="h-px bg-stone-100" />

              <div>
                <h3 className="font-bold text-stone-800 text-sm md:text-base mb-1">🗑️ 3. Chiqindilar va Noqonuniy Poligonlar</h3>
                <p>Maishiy chiqindilarning faqat kichik qismi qayta ishlanadi. Belgilanmagan joylarga plastik va qurilish chiqindilarini tashlab ketish yer osti suvlari hamda tuproq unumdorligini zaharlovchi asosiy omildir.</p>
              </div>

              <div className="h-px bg-stone-100" /><div>
                <h3 className="font-bold text-stone-800 text-sm md:text-base mb-1">💧 4. Suv tanqisligi va Isrofgarchilik</h3>
                <p>Iqlim o‘zgarishi sabab daryolarda suv kamaymoqda. Qishloq xo‘jaligida eski sug‘orish usullari tufayli katta miqdorda suv isrof bo‘lyapti, sanoat oqovalari esa daryolarni ifloslantirmoqda.</p>
              </div>
            </div>

            {/* Pastki yopish tugmasi */}
            <div className="p-4 border-t border-stone-100 bg-stone-50 flex justify-end sticky bottom-0">
              <button
                onClick={() => setIsOpen(false)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2 rounded-xl text-xs transition-all"
              >
                Tushunarli
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}