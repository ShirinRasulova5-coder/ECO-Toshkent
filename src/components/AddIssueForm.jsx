import React, { useState } from 'react';
import { useEcoStore } from '../store/useEcoStore';
import { analyzeWasteImage } from "../services/aiService"
export default function AddIssueForm() {
    const { addPoint } = useEcoStore(); // Zustand'dagi yangi nuqta qo'shish funksiyasi
    const [image, setImage] = useState(null);
    const [description, setDescription] = useState('');
    const [type, setType] = useState('plastic');
    const [loadingGPS, setLoadingGPS] = useState(false);
    const [coords, setCoords] = useState(null);
    const [loadingAi, setloadingAi] = useState(false)
    // 1. GPS Joylashuvni aniqlash
    const getGPSLocation = () => {
        setLoadingGPS(true);
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setCoords({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                    });
                    setLoadingGPS(false);
                },
                (error) => {
                    alert("GPS aniqlashda xatolik yuz berdi. Iltimos, ruxsat bering.");
                    setLoadingGPS(false);
                }
            );
        } else {
            alert("Brauzeringiz GPS xizmatini qo'llab-quvvatlamaydi.");
            setLoadingGPS(false);
        }
    };

    // 2. Rasm yuklanganda uni o'qish va AI tahlilga yuborish
    const handleImageChange = async (e) => {
        const file = e.target.files[0];
        if (file) {
            // Rasmni ekranda ko'rsatish
            setImage(URL.createObjectURL(file));

            setLoadingAI(true); // AI yuklanish rejimini yoqamiz

            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onloadend = async () => {
                const base64String = reader.result.split(',')[1]; // Base64 qismini ajratish

                try {
                    console.log("AI tahlil boshlandi...");
                    const aiResult = await analyzeWasteImage(base64String);
                    console.log("AI Javobi:", aiResult);

                    // AI bergan natijani avtomatik tavsif oynasiga yozish
                    setDescription(aiResult);
                } catch (error) {
                    console.error("AI tahlilda xatolik:", error);
                } finally {
                    setLoadingAI(false); // AI ishini tugatdi
                }
            };
        }
    };

    // 3. Formani jo'natish va xaritaga chiqarish
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!coords) {
            alert("Iltimos, avval GPS tugmasini bosib joylashuvingizni aniqlang!");
            return;
        }

        const newIssue = {
            id: Date.now(),
            name: "Noqonuniy chiqindixona",
            type: 'issue', // Muammo turi
            category: type, // plastik, metall va h.k.
            lat: coords.lat,
            lng: coords.lng,
            address: "Aniqlangan koordinata",
            info: description,
            image: image, // Yuklangan rasm
            votes: 1
        };

        addPoint(newIssue); // Zustand orqali xaritaga yuboriladi
        alert("Muammo muvaffaqiyatli xaritaga qo'shildi!");

        // Formani tozalash
        setDescription('');
        setCoords(null);
        setImage(null);
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow-sm border border-stone-200 flex flex-col gap-3">
            <h3 className="font-bold text-slate-800 text-sm">🚨 Muammo haqida xabar berish</h3>

            {/* Rasm yuklash */}
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-stone-300 p-4 rounded-lg cursor-pointer hover:bg-stone-50">
                <span className="text-xs text-stone-500">📸 Rasm yuklash yoki rasmga olish</span>
                <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            </label>
            {image && <img src={image} alt="Preview" className="h-32 w-full object-cover rounded-lg" />}
            {loadingAi && <p className="text-xs text-amber-600 font-semibold animate-pulse mt-1">🤖 GreenSpot AI rasmni tahlil qilmoqda, kuting...</p>}
            {/* GPS tugmasi */}
            <button
                type="button"
                onClick={getGPSLocation}
                className={`text-xs py-2 px-3 rounded-lg font-semibold text-white transition-all ${coords ? 'bg-emerald-600' : 'bg-blue-600 hover:bg-blue-700'}`}
            >
                {loadingGPS ? "📍 Lokatsiya aniqlanmoqda..." : coords ? "✅ GPS Lokatsiya olindi" : "📍 GPS Joylashuvni olish"}
            </button>

            {/* Chiqindi turi */}
            <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="text-xs p-2 border border-stone-300 rounded-lg bg-stone-50"
            >
                <option value="plastic">Plastik chiqindi</option>
                <option value="construction">Qurilish chiqindisi</option>
                <option value="organic">Organik (oziq-ovqat)</option>
                <option value="metal">Metall</option>
            </select>

            {/* Tavsif */}
            <textarea
                placeholder="Muammo haqida qisqacha yozing..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="text-xs p-2 border border-stone-300 rounded-lg h-16 resize-none"
                required
            />
            <button type="submit" className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded-lg text-xs transition-all">
                📢 Xaritaga joylash
            </button>
        </form>
    );
}