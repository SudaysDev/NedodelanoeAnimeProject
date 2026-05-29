import Link from 'next/link';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#050509] text-white flex flex-col font-sans selection:bg-purple-500/30">
      
      {/* Стеклянная шапка (Glassmorphism) */}
      <header className="sticky top-0 z-50 bg-[#050509]/70 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Логотип */}
          <Link href="/" className="text-2xl font-black tracking-widest text-white flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.4)]">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </div>
            CYBER<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">STREAM</span>
          </Link>

          {/* Навигация */}
          <nav className="hidden lg:flex items-center gap-10 text-sm font-bold text-gray-400 tracking-wide uppercase">
            <Link href="/" className="hover:text-cyan-400 transition-colors">Главная</Link>
            <Link href="/catalog" className="hover:text-purple-400 transition-colors">Каталог</Link>
            <Link href="/ongoing" className="hover:text-cyan-400 transition-colors">Онгоинги</Link>
          </nav>

          {/* Поиск и Профиль */}
          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <input 
                type="text" 
                placeholder="Найти аниме..." 
                className="bg-[#11111a] border border-white/10 rounded-full py-2.5 px-5 pl-11 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all w-72"
              />
              <svg className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            {/* Аватарка (ссылка на профиль) */}
            <Link href="/profile" className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 p-[2px] cursor-pointer hover:scale-105 transition-transform shadow-[0_0_15px_rgba(168,85,247,0.3)]">
              <div className="w-full h-full bg-[#050509] rounded-full flex items-center justify-center">
                <span className="text-xs font-black text-white">CG</span>
              </div>
            </Link>
          </div>

        </div>
      </header>

      {/* Основной контент */}
      <main className="flex-1 w-full">
        {children}
      </main>

    </div>
  );
}