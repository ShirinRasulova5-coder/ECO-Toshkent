import React from 'react';

export default function Leaderboard() {
  // Foydalanuvchilar ro'yxati (Kelajakda backenddan keladi)
  const leaders = [
    { id: 1, name: "Diyorbek", points: 1450, rank: "🥇 Eco-Hero" },
    { id: 2, name: "Madina", points: 1200, rank: "🥈 Green Activist" },
    { id: 3, name: "Sardor", points: 950, rank: "🥉 Nature Lover" },
  ];

  return (
    <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm mt-4 text-xs">
      <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-1">
        <span>🏆</span> Top Ekologlar (Tashkent)
      </h3>
      <div className="flex flex-col gap-2">
        {leaders.map((user, index) => (
          <div key={user.id} className="flex justify-between items-center p-2 bg-stone-50 rounded">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-500">#{index + 1}</span>
              <div>
                <p className="font-semibold text-slate-800">{user.name}</p>
                <p className="text-[10px] text-emerald-600">{user.rank}</p>
              </div>
            </div>
            <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              {user.points} ball
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}