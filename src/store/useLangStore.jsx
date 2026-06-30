import { create } from 'zustand';

// O'zbekcha va Ruscha so'zlar lug'ati
const translations = {
  uz: {
    title: "Eco-Radar & GreenSpot AI",
    filterTitle: "Xaritani filtrlash",
    all: "Barchasi",
    points: "♻️ Punktlar",
    issues: "🚨 Muammolar",
    aiTitle: "🤖 Eco-Assistant AI",
    aiDesc: "Muammoni yoki topshirmoqchi bo'lgan chiqindingizni yozing, AI uni tahlil qiladi.",
    aiPlaceholder: "Masalan: Bu yerda juda ko'p baklashka yotibdi...",
    aiBtn: "AI bilan tahlil qilish",
    aiBtnLoading: "AI tahlil qilmoqda...",
    aiPublish: "Xaritaga joylashtirish",
    recent: "Yaqindagi hodisalar",
    pointLabel: "♻️ Qabul punkti",
    issueLabel: "🚨 Muammo",
    address: "Manzil"
  },
  ru: {
    title: "Eco-Radar & GreenSpot AI",
    filterTitle: "Фильтрация карты",
    all: "Все",
    points: "♻️ Пункты",
    issues: "🚨 Проблемы",
    aiTitle: "🤖 Eco-Assistant AI",
    aiDesc: "Опишите проблему или отходы, которые хотите сдать, и ИИ проанализирует это.",
    aiPlaceholder: "Например: Здесь лежит очень много баклажек...",
    aiBtn: "Анализировать с помощью ИИ",
    aiBtnLoading: "ИИ анализирует...",
    aiPublish: "Разместить на карте",
    recent: "Недавние события",
    pointLabel: "♻️ Пункт приема",
    issueLabel: "🚨 Проблема",
    address: "Адрес"
  }
};

export const useLangStore = create((set) => ({
  lang: 'uz', // Default til - o'zbekcha
  t: translations['uz'], // Default lug'at
  
  toggleLanguage: () => set((state) => {
    const nextLang = state.lang === 'uz' ? 'ru' : 'uz';
    return {
      lang: nextLang,
      t: translations[nextLang]
    };
  })
}));