// Sun'iy Intellekt asosi (Simulyatsiya)
export const aiService = {
  analyzeText: async (text) => {
    // API so'rovini simulyatsiya qilish uchun 1 soniya kutish
    await new Promise(resolve => setTimeout(resolve, 1000));

    const lowerText = text.toLowerCase();

    if (lowerText.includes('butilka') || lowerText.includes('baklashka') || lowerText.includes('plastik')) {
      return {
        category: 'plastic',
        confidence: '94%',
        recommendation: 'Bu plastik chiqindi. Uni Chilonzordagi punktga topshirib, ~5,000 so\'m daromad olishingiz mumkin.',
        type: 'recycling'
      };
    } else if (lowerText.includes('axlat') || lowerText.includes('musor') || lowerText.includes('tashlab')) {
      return {
        category: 'waste',
        confidence: '88%',
        recommendation: 'Ekologik muammo aniqlandi. Eco-Radar tizimiga "Noqonuniy chiqindi" sifatida joylashtirish tavsiya etiladi.',
        type: 'issue'
      };
    }

    return {
      category: 'other',
      confidence: '60%',
      recommendation: 'Tizim aniq ajrata olmadi, lekin yashil hududni asrashga oid ma\'lumot.',
      type: 'issue'
    };
  }
};

// 2. 🔥 Yangi rasm tahlil qiluvchi Gemini AI funksiyasi
const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY"; // Google AI Studiodan olingan kalit

export const analyzeWasteImage = async (base64Image) => {
  if (!GEMINI_API_KEY || GEMINI_API_KEY === "YOUR_GEMINI_API_KEY") {
    // Agar API kalit qo'yilmagan bo'lsa, xato bermasligi uchun vaqtincha simulyatsiya qaytaradi
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return "♻️ Chiqindi turi: Plastik (Baklashka)\n✅ Eslatma: Ushbu chiqindini qayta ishlash mumkin! Yaqin-atrodagi Eco-Point punktiga topshirib, ball yig'ing.";
  }

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: "Ushbu rasmdagi chiqindini tahlil qil. Menga faqat quyidagi formatda o'zbek tilida qisqa javob ber: 1. Chiqindi turi (Plastik, Qurilish chiqindisi, Organik yoki Metall). 2. Uni qayta ishlash mumkinmi yoki yo'qmi haqida eslatma." },
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: base64Image // Rasmni base64 formatida yuboramiz
              }
            }
          ]
        }]
      })
      });

  const data = await response.json();
  return data.candidates[0].content.parts[0].text;
} catch (error) {
  console.error("AI tahlilda xatolik:", error);
  return "Kechirasiz, AI hozirda rasmni tahlil qila olmadi.";
}
};