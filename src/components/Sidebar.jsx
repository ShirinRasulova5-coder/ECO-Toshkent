import React, { useState } from 'react';
import { useEcoStore } from '../store/useEcoStore';
import { aiService } from '../services/aiService';
import EcoStats from './EcoStats';
import Leaderboard from './Leaderboard';
import { useLangStore } from '../store/useLangStore';
import AddIssueForm from './AddIssueForm';


export default function Sidebar() {

    const { filterType, setFilterType, addPoint, points, voteIssue } = useEcoStore()
    const { t } = useLangStore()

    const [inputText, setInputText] = useState('');
    const [aiResult, setAiResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleAiAnalyze = async () => {
        if (!inputText.trim()) return;
        setLoading(true);
        const result = await aiService.analyzeText(inputText);
        setAiResult(result);
        setLoading(false);
    };

    const handlePublish = () => {
        if (!aiResult) return;
        // Tasodifiy koordinata bilan xaritaga qo'shish (Toshkent markazi atrofida)
        const lat = 41.3 + (Math.random() - 0.5) * 0.1;
        const lng = 69.2 + (Math.random() - 0.5) * 0.1;

        addPoint({
            type: aiResult.type,
            title: aiResult.type === 'recycling' ? 'AI Aniqlagan Punkt' : 'AI: Ekologik Muammo',
            category: aiResult.category,
            lat,
            lng,
            address: "Aniqlangan lokatsiya",
            info: inputText,
            votes: 1
        });

        setInputText('');
        setAiResult(null);
    };

    return (
        <div className="w-full h-[calc(100vh-4rem)] md:w-full lg:w-96 bg-stone-50  p-4 shadow-xl overflow-y-auto flex flex-col gap-6 pb-28">

            {/* 1. Filtrlar qismi */}
            <div>
                {/* Xaritani filtrlash yozuvi o'rniga {t.filter} qo'yildi */}
                <h3 className="font-bold text-slate-800 mb-2">{t.filter}</h3>
                <div className="grid grid-cols-3 gap-2">

                    {/* Barchasi o'rniga {t.all} */}
                    <button
                        onClick={() => setFilterType('all')}
                        className={`p-2 rounded text-xs font-semibold border transition-all ${filterType === 'all' ? 'bg-emerald-600 text-white' : 'bg-white text-slate-600'
                            }`}
                    >
                        {t.all}
                    </button>

                    {/* Punktlar o'rniga {t.points} */}
                    <button
                        onClick={() => setFilterType('recycling')}
                        className={`p-2 rounded text-xs font-semibold border transition-all ${filterType === 'recycling' ? 'bg-emerald-600 text-white' : 'bg-white text-slate-600'
                            }`}
                    >
                        {t.points}
                    </button>

                    {/* Muammolar o'rniga {t.issues} */}
                    <button
                        onClick={() => setFilterType('issue')}
                        className={`p-2 rounded text-xs font-semibold border transition-all ${filterType === 'issue' ? 'bg-emerald-600 text-white' : 'bg-white text-slate-600'
                            }`}
                    >
                        {t.issues}
                    </button>

                </div>
            </div>

            <hr className="border-stone-200" />

            {/* 2. AI Smart Assistant qismi (bunga teginmadik) */}
            <div className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm">
                <h3 className="font-bold text-emerald-800 text-sm flex items-center gap-1.5 mb-2">
                    <span>🤖</span> Eco-Assistant AI
                </h3>
                <p className="text-xs text-slate-500 mb-3">
                    Muammoni yoki topshirmoqchi bo'lgan chiqindingizni yozing, AI uni tahlil qiladi.
                </p>
                <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Masalan: Bu yerda juda ko'p baklashka yotibdi..."
                    className="w-full p-2 text-sm border border-slate-200 rounded-lg focus:outline-emerald-500 resize-none h-20"
                />
                <button
                    onClick={handleAiAnalyze}
                    disabled={loading}
                    className="w-full mt-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 rounded-lg transition-colors"
                >
                    {loading ? 'AI tahlil qilmoqda...' : 'AI bilan tahlil qilish'}
                </button>

                {aiResult && (
                    <div className="mt-4 p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-xs">
                        <p className="font-bold text-emerald-900 mb-1">AI Natijasi:</p>
                        <p className="text-slate-700 mb-2">{aiResult.recommendation}</p>
                        <button
                            onClick={handlePublish}
                            className="w-full bg-slate-800 text-white py-1.5 rounded font-medium hover:bg-slate-950 transition-colors"
                        >
                            Xaritaga joylashtirish
                        </button>
                    </div>
                )}
            </div>

            {/* 3. Ro'yxat qismi */}
            <div className="flex-1">
                {/* Yaqindagi hodisalar o'rniga {t.recent} qo'yildi */}
                <h3 className="font-bold text-slate-800 mb-2 text-sm">{t.recent}</h3>
                <div className="flex flex-col gap-2">
                    {points
                        .filter(p => filterType === 'all' || p.type === filterType)
                        .map(p => (
                            <div key={p.id} className="p-3 bg-white rounded-lg border border-slate-100 shadow-xs text-xs">
                                <div className="flex justify-between items-start mb-1">
                                    <span className={`font-bold ${p.type === 'recycling' ? 'text-emerald-600' : 'text-rose-500'}`}>{p.type === 'recycling' ? '♻️ Qabul punkti' : '🚨 Muammo'}
                                    </span>
                                    {p.type === 'issue' && (
                                        <button
                                            onClick={() => voteIssue(p.id)}
                                            className="bg-rose-50 text-rose-600 px-2 py-0.5 rounded-full hover:bg-rose-100"
                                        >
                                            ▲ {p.votes}
                                        </button>
                                    )}
                                </div>
                                <h4 className="font-semibold text-slate-800 text-sm mb-1">{p.title}</h4>
                                <p className="text-slate-500 mb-1">{p.address}</p>
                                <p className="bg-slate-50 p-1.5 rounded text-slate-600 italic">{p.info}</p>
                            </div>
                        ))}
                </div>
            </div>

            <EcoStats />
            <Leaderboard />
            <AddIssueForm/>
        </div>
    );
}