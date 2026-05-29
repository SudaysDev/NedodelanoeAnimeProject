// services/kodik.ts

const LOCAL_ANIME_DB = [
  {
    id: 1,
    title: "Клинок, рассекающий демонов",
    episode: "Сезон 3 • Серия 11 (Финал)",
    // Прямая ссылка на первый опеннинг Клинка (стримится из сети)
    videoUrl: "https://archive.org/download/kimetsu-no-yaiba-op/Kimetsu%20no%20Yaiba%20OP.mp4" 
  },
  {
    id: 2,
    title: "Наруто: Ураганные хроники",
    episode: "Сезон 1 • Серия 1",
    // Прямая ссылка на легендарный 3-й опеннинг Наруто (Blue Bird)
    videoUrl: "https://archive.org/download/naruto-shippuden-op-3/Naruto%20Shippuden%20OP%203.mp4"
  },
  {
    id: 3,
    title: "Атака Титанов",
    episode: "Сезон 4 • Серия 28",
    // Прямая ссылка на опеннинг Финала Титанов (The Rumbling)
    videoUrl: "https://archive.org/download/shingeki-no-kyojin-season-4-part-2-op/Shingeki%20no%20Kyojin%20Season%204%20Part%202%20OP.mp4"
  }
];

export async function findKodikById(id: number) {
  // Ищем аниме по ID, если не нашли — отдаем Клинок (id: 1)
  const anime = LOCAL_ANIME_DB.find(item => item.id === id);
  return anime || LOCAL_ANIME_DB[0];
}