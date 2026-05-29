import Link from 'next/link';

export default function HomePage() {
  // Фейковые данные для сетки
  const trendingAnime = [
    { id: 1, title: 'Jujutsu Kaisen Season 2', ep: 'Ep 23', rating: '9.8', img: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&q=80' },
    { id: 2, title: 'Solo Leveling', ep: 'Ep 12', rating: '9.9', img: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&q=80' },
    { id: 3, title: 'Chainsaw Man', ep: 'Ep 12', rating: '9.5', img: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&q=80' },
    { id: 4, title: 'Bleach: TYBW', ep: 'Ep 26', rating: '9.7', img: 'https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=600&q=80' },
  ];

  return (
    <div className="w-full pb-20">
      
      {/* HERO СЕКЦИЯ (Большой баннер) */}
      <div className="relative w-full h-[70vh] min-h-[500px] flex items-end pb-20">
        {/* Фоновая картинка (поставь свою) */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=1920&q=80")' }}
        />
        {/* Градиент, чтобы плавно переходило в темный фон сайта */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050509] via-[#050509]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050509] via-[#050509]/40 to-transparent" />

        <div className="relative max-w-[1400px] w-full mx-auto px-6">
          <div className="inline-block px-3 py-1 mb-4 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs font-black uppercase tracking-widest backdrop-blur-md">
            🔥 Новинка сезона
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-4 drop-shadow-[0_0_20px_rgba(0,0,0,0.8)] max-w-3xl leading-tight">
            DEMON SLAYER: <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
              HASHIRA TRAINING
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mb-8 drop-shadow-lg">
            Начинается жестокая тренировка со Столпами. Сможет ли Танджиро превзойти свои пределы и подготовиться к финальной битве с Музаном?
          </p>
          <div className="flex gap-4">
            <Link href="/Anime/1" className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-extrabold rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-all flex items-center gap-3">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              СМОТРЕТЬ СЕЙЧАС
            </Link>
            <button className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold rounded-xl transition-all">
              В ЗАКЛАДКИ
            </button>
          </div>
        </div>
      </div>

      {/* СЕТКА ТРЕНДОВ */}
      <div className="max-w-[1400px] mx-auto px-6 mt-12">
        <h2 className="text-2xl font-black text-white mb-8 border-l-4 border-cyan-400 pl-4">
          ПОПУЛЯРНОЕ СЕЙЧАС
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {trendingAnime.map((anime) => (
            <Link href={`/Anime/${anime.id}`} key={anime.id} className="group relative rounded-2xl overflow-hidden bg-[#11111a] border border-white/5 hover:border-purple-500/50 transition-all duration-300">
              <div className="aspect-[3/4] relative overflow-hidden">
                <img src={anime.img} alt={anime.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-2 py-1 rounded text-xs font-bold text-cyan-400 border border-cyan-500/20">
                  {anime.ep}
                </div>
                <div className="absolute top-3 right-3 bg-purple-600/90 backdrop-blur-md px-2 py-1 rounded text-xs font-bold text-white shadow-[0_0_10px_rgba(168,85,247,0.5)]">
                  ★ {anime.rating}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 w-full p-4">
                  <h3 className="text-white font-bold text-sm line-clamp-2 group-hover:text-purple-400 transition-colors">{anime.title}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}