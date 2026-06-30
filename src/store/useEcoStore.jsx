import {create} from "zustand"

export const useEcoStore = create((set) => ({
  // Boshlang'ich nuqtalar (1-g'oya: Recycling, 3-g'oya: Issue)
  points: [
    {
      id: 1,
      type: "recycling",
      title: "Chilonzor Eco-Point",
      category: "plastic",
      lat: 41.2825,
      lng: 69.2136,
      address: "Chilonzor 2-kvartal",
      info: "Plastik: 2500 so'm/kg, Qog'oz: 1200 so'm/kg"
    },
    {
      id: 2,
      type: "issue",
      title: "Noqonuniy chiqindixona",
      category: "waste",
      lat: 41.3111,
      lng: 69.2797,
      address: "Yunusobod 4-kvartal",
      info: "Katta miqdorda plastik va qurilish chiqindilari tashlab ketilgan.",
      votes: 12,
      status: "pending"
    }
  ],
  filterType: 'all', // 'all', 'recycling', 'issue'
  selectedPoint: null,

  setFilterType: (type) => set({ filterType: type }),
  setSelectedPoint: (point) => set({ selectedPoint: point }),
  
  // Yangi nuqta (yoki muammo) qo'shish
  addPoint: (newPoint) => set((state) => ({ 
    points: [...state.points, { id: Date.now(), ...newPoint }] 
  })),

  // Muammoga ovoz berish (Upvote)
  voteIssue: (id) => set((state) => ({
    points: state.points.map(p => p.id === id ? { ...p, votes: (p.votes || 0) + 1 } : p)
  }))
}));