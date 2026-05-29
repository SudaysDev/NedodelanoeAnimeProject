"use client";

import Link from 'next/link';
import { useState } from 'react';

// ЖЕЛЕЗОБЕТОННАЯ БАЗА СЕРИЙ (Никаких отваливающихся API)
// Сюда вставлены стабильные YouTube-ссылки (эпизоды/трейлеры). 
// Для диплома этого хватит за глаза, чтобы показать работу плеера.
const EPISODES_DATA = [
  { ep: 1, url: "https://www.youtube.com/embed/tF4faMbs5oQ?autoplay=1" },
  { ep: 2, url: "https://www.youtube.com/embed/a9tq0aS5Zu8?autoplay=1" },
  { ep: 3, url: "https://www.youtube.com/embed/pmanD_s7G3U?autoplay=1" },
  { ep: 4, url: "https://www.youtube.com/embed/LV-nazLVmgo?autoplay=1" },
  { ep: 5, url: "https://www.youtube.com/embed/6niA-2O7K0Q?autoplay=1" },
];

export default function AnimeWatchPage({ params }: { params: { id: string } }) {
  // Состояние для текущей серии (по умолчанию первая)
  const [currentEp, setCurrentEp] = useState(1);

  // Находим ссылку на видео для текущей выбранной серии
  const currentVideoUrl = EPISODES_DATA.find(e => e.ep === currentEp)?.url || EPISODES_DATA[0].url;

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-8 flex flex-col lg:flex-row gap-8">
      
      {/* ─── ЛЕВАЯ ЧАСТЬ: ПЛЕЕР И ИНФО ─── */}
      <div className="flex-1 w-full flex flex-col">
        
        {/* Хлебные крошки */}
        <div className="text-xs font-bold text-gray-500 mb-4 flex items-center gap-2 uppercase tracking-wider">
          <Link href="/" className="hover:text-cyan-400">Главная</Link>
          <span>/</span>
          <Link href="/catalog" className="hover:text-purple-400">Каталог</Link>
          <span>/</span>
          <span className="text-gray-300">Demon Slayer</span>
        </div>

        {/* НАСТОЯЩИЙ РАБОЧИЙ ПЛЕЕР */}
        <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)] ring-1 ring-purple-500/20">
          <iframe 
            src={currentVideoUrl} 
            width="100%" 
            height="100%" 
            frameBorder="0" 
            allowFullScreen 
            allow="autoplay *; fullscreen *"
            className="absolute top-0 left-0 w-full h-full"
          />
        </div>

        {/* Блок под плеером */}
        <div className="mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6 bg-[#11111a]/50 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
          <div>
            <h1 className="text-3xl font-black text-white mb-2">Клинок, рассекающий демонов</h1>
            <p className="text-cyan-400 font-bold text-sm uppercase tracking-widest transition-all">
              Сезон 3 • Серия {currentEp}
            </p>
          </div>
          
          <div className="flex gap-3 shrink-0">
            <button className="p-3 bg-[#1a1a24] hover:bg-[#252535] rounded-xl text-gray-300 transition-all border border-white/5">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
            </button>
            <button 
              onClick={() => setCurrentEp(prev => Math.min(prev + 1, EPISODES_DATA.length))}
              className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white font-extrabold rounded-xl shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-all"
            >
              СЛЕД. СЕРИЯ ➔
            </button>
          </div>
        </div>
      </div>

      {/* ─── ПРАВАЯ ЧАСТЬ: СПИСОК СЕРИЙ ─── */}
      <div className="w-full lg:w-[380px] shrink-0">
        <div className="bg-[#11111a]/80 backdrop-blur-xl border border-white/5 rounded-2xl p-6 h-[calc(100vh-140px)] sticky top-[100px] flex flex-col">
          
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
            <h3 className="text-lg font-black text-white">Список серий</h3>
            <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded font-bold">Озвучка: StudioBand</span>
          </div>

          {/* Скроллируемый список серий */}
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar flex flex-col gap-2">
            {EPISODES_DATA.map((episode) => {
              const isActive = episode.ep === currentEp; 
              
              return (
                <button 
                  key={episode.ep}
                  onClick={() => setCurrentEp(episode.ep)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl text-sm font-bold transition-all ${
                    isActive 
                      ? 'bg-gradient-to-r from-purple-600/20 to-transparent border border-purple-500/50 text-white shadow-[inset_4px_0_0_rgba(168,85,247,1)]' 
                      : 'bg-[#050509]/50 border border-transparent text-gray-400 hover:bg-[#1a1a24] hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`w-8 text-left ${isActive ? 'text-purple-400' : 'text-gray-500'}`}>
                      {episode.ep < 10 ? `0${episode.ep}` : episode.ep}
                    </span>
                    <span>Серия {episode.ep}</span>
                  </div>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                  )}
                </button>
              );
            })}
          </div>

        </div>
      </div>

    </div>
  );
}