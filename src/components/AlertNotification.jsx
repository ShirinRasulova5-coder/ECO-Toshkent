import React, { useState, useEffect } from 'react';

export default function AlertNotification() {
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    // 5 soniyadan keyin simulyatsiya sifatida ogohlantirish chiqarish
    const timer = setTimeout(() => {
      setAlert({
        id: 1,
        title: "Yangi Hashar E'loni! 🌲",
        message: "Ertaga Chilonzordagi parkda daraxt ekish aksiyasi bo'lib o'tadi. Qatnashib 50 ball oling!"
      });
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (!alert) return null;

  return (
    <div className="fixed bottom-5 right-5 z-9999 max-w-[calc(100%-2rem)] md:max-w-sm bg-slate-900 text-white p-4 rounded-xl shadow-2xl border border-slate-800 flex flex-col gap-1 animate-bounce">
      <div className="flex justify-between items-center">
        <h4 className="font-bold text-emerald-400 text-sm">{alert.title}</h4>
        <button onClick={() => setAlert(null)} className="text-slate-400 hover:text-white text-sm">✕</button>
      </div>
      <p className="text-xs text-slate-300">{alert.message}</p>
    </div>
  );
}