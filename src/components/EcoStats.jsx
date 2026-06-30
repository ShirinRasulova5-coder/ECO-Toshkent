import React from 'react';

export default function EcoStats() {
  const stats = [
    { label: "Qayta ishlangan plastik", value: "64%", color: "bg-emerald-500", count: "1.2 tonna" },
    { label: "Hal etilgan muammolar", value: "42%", color: "bg-blue-500", count: "48 ta joy" },
    { label: "Yashil hududlar (Daraxt ekish)", value: "78%", color: "bg-lime-500", count: "320 ta ko'chat" }
  ];

  return (
    <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm mt-4 text-xs">
      <h3 className="font-bold text-slate-800 mb-3">📊 Oylik Eco-Statistika</h3>
      <div className="flex flex-col gap-3">
        {stats.map((stat, i) => (
          <div key={i}>
            <div className="flex justify-between text-[11px] text-slate-600 mb-1">
              <span>{stat.label}</span>
              <span className="font-bold text-slate-800">{stat.count}</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className={`${stat.color} h-full transition-all duration-500`} style={{ width: stat.value }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}