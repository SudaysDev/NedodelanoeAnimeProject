import Link from 'next/link';

export default function ProfilePage() {
  // Тестовые данные для карточек аниме (как на твоем макете)
  const savedAnime = [
    { id: 1, title: 'Akira', progress: 40, image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500&q=80', ep: '24/24', quality: '1080p' },
    { id: 2, title: 'Ghost in the Shell', progress: 100, image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500&q=80', ep: '24/24', quality: '1080p' },
    { id: 3, title: 'Psycho-Pass', progress: 100, image: 'https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=500&q=80', ep: '24/24', quality: '1080p' },
    { id: 4, title: 'Neon Genesis Evangelion', progress: 25, image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=500&q=80', ep: '24/24', quality: '1080p' },
  ];

  return (
    <div className="min-h-screen bg-[#07070c] text-white font-sans">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* ЛЕВАЯ ЧАСТЬ: ПРОФИЛЬ И ВКЛАДКИ */}
        <div className="flex-1">
          
          {/* Блок пользователя (CyberGhost) */}
          <div className="relative bg-[#11111b]/40 backdrop-blur-md border border-purple-500/20 rounded-2xl p-8 flex flex-col sm:flex-row items-center gap-8 shadow-[0_0_30px_rgba(168,85,247,0.05)]">
            
            {/* Аватарка с неоновым свечением */}
            <div className="relative w-32 h-32 rounded-full p-[3px] bg-gradient-to-b from-purple-500 to-pink-500 shadow-[0_0_25px_rgba(168,85,247,0.4)]">
              <div className="w-full h-full rounded-full bg-[#11111b] overflow-hidden flex items-center justify-center">
                {/* Заглушка под кибер-аватар */}
                <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">CG</span>
              </div>
              <div className="absolute -bottom-1 right-2 bg-gradient-to-r from-purple-500 to-pink-500 text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full border border-[#07070c]">
                PRO
              </div>
            </div>

            {/* Инфо и Уровень */}
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-3xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-300">
                CyberGhost
              </h1>
              <p className="text-purple-400 font-semibold text-sm mt-1 uppercase tracking-widest">
                Level 12
              </p>
            </div>

            {/* Статистика справа */}
            <div className="grid grid-cols-3 gap-1 bg-[#0b0b12] border border-cyan-500/10 rounded-xl p-4 text-center divide-x divide-white/5">
              <div className="px-4">
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Total Watched</p>
                <p className="text-xl font-black text-cyan-400 mt-1">245h</p>
              </div>
              <div className="px-4">
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Episodes</p>
                <p className="text-xl font-black text-purple-400 mt-1">1,230</p>
              </div>
              <div className="px-4">
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Favorites</p>
                <p className="text-xl font-black text-pink-400 mt-1">45</p>
              </div>
            </div>
          </div>

          {/* Навигация по вкладкам (WATCHING, SAVED, HISTORY) */}
          <div className="flex border-b border-white/5 mt-10 mb-8 text-sm font-bold tracking-wider uppercase">
            <button className="px-6 py-3 text-gray-500 hover:text-white transition-colors">Watching</button>
            <button className="px-6 py-3 text-cyan-400 border-b-2 border-cyan-400 shadow-[0_4px_12px_rgba(34,211,238,0.2)]">
              Saved (Bookmarks)
            </button>
            <button className="px-6 py-3 text-gray-500 hover:text-white transition-colors">History</button>
          </div>

          {/* Сетка сохраненных аниме */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {savedAnime.map((anime) => (
              <div key={anime.id} className="group relative bg-[#11111b]/30 border border-white/5 rounded-xl overflow-hidden hover:border-purple-500/30 transition-all flex flex-col justify-between">
                
                {/* Картинка + Бейджи */}
                <div className="relative aspect-[3/4] bg-gray-900 w-full overflow-hidden">
                  <img src={anime.image} alt={anime.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-md text-[10px] font-extrabold px-2 py-0.5 rounded text-cyan-400">
                    {anime.quality}
                  </div>
                  <div className="absolute top-2 right-2 bg-purple-600/80 backdrop-blur-md text-[10px] font-extrabold px-2 py-0.5 rounded">
                    {anime.ep}
                  </div>
                  
                  {/* Прогресс-бар поверх картинки снизу */}
                  <div className="absolute bottom-0 left-0 w-full h-1.5 bg-black/50">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 shadow-[0_0_8px_rgba(168,85,247,0.6)]" 
                      style={{ width: `${anime.progress}%` }}
                    />
                  </div>
                </div>

                {/* Описание и кнопка удаления */}
                <div className="p-4 flex flex-col justify-between flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-sm text-gray-200 line-clamp-1 group-hover:text-white transition-colors">
                      {anime.title}
                    </h3>
                    <span className="text-[11px] font-mono text-gray-500">{anime.progress}%</span>
                  </div>
                  
                  <button className="mt-4 w-full py-1.5 bg-[#0b0b12] hover:bg-red-950/30 border border-white/5 hover:border-red-500/30 text-gray-400 hover:text-red-400 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-14v4M1 7h22" />
                    </svg>
                    Unsave
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ПРАВАЯ ЧАСТЬ: TRENDING NOW (БОКОВАЯ ПАНЕЛЬ) */}
        <div className="w-full lg:w-80 shrink-0">
          <div className="bg-[#11111b]/40 backdrop-blur-md border border-white/5 rounded-2xl p-6">
            <h2 className="text-sm font-black tracking-wider uppercase text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 mb-6">
              Trending Now
            </h2>
            <div className="flex flex-col gap-5">
              {[
                { rank: 1, title: 'Cyberpunk: Edgerunners', views: '🔥 Top 1' },
                { rank: 2, title: 'Arcane', views: '⚡ Popular' },
                { rank: 3, title: 'Blade Runner: Black Lotus', views: '🤖 Sci-Fi' },
              ].map((item) => (
                <div key={item.rank} className="flex items-center gap-4 group cursor-pointer">
                  <span className="text-2xl font-black text-gray-700 group-hover:text-purple-500 transition-colors w-6">
                    {item.rank}.
                  </span>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-gray-300 group-hover:text-white line-clamp-1 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-gray-500 mt-0.5">{item.views}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}