import React from 'react';
import { AlightMotionLogo } from './AlightMotionLogo';
import { 
  Terminal, 
  Search, 
  Layers, 
  Sparkles, 
  Download, 
  Play, 
  CheckCircle,
  Zap,
  Code2
} from 'lucide-react';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onExploreClick: () => void;
  onOpenPromo: () => void;
  stats: {
    totalPresets: number;
    totalDownloads: number;
    totalVideos: number;
  };
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  searchQuery,
  onSearchChange,
  onExploreClick,
  onOpenPromo,
  stats
}) => {
  return (
    <section className="relative pt-8 pb-12 sm:pt-14 sm:pb-16 overflow-hidden">
      
      {/* Background Cyber Grid Lines & Soft Glows */}
      <div className="absolute inset-0 cyber-grid opacity-75 pointer-events-none -z-10" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[320px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-emerald-500/10 rounded-full blur-[90px] pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 text-center">
        
        {/* Terminal Status Prompt Badge */}
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#0d1527]/90 border border-cyan-500/40 text-xs font-mono text-cyan-300 mb-6 shadow-[0_0_20px_rgba(0,242,254,0.15)] animate-fadeIn">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <span className="text-slate-400 font-normal">azryl@preset-am:~$</span>
          <span className="font-bold">SYSTEM_READY --60FPS</span>
          <span className="hidden sm:inline-block text-slate-500">|</span>
          <span className="hidden sm:inline-block text-emerald-400 font-bold">XML & 5MB VERIFIED</span>
        </div>

        {/* Brand Icon Centerpiece */}
        <div className="flex justify-center mb-4">
          <AlightMotionLogo size={64} glow={true} />
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white font-['JetBrains_Mono']">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-200 to-emerald-400">
            ALL PRESET AM AZRYL
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-4 text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Kumpulan preset Alight Motion pilihan untuk edit video lebih cepat.
        </p>

        {/* Daily Update Notification Banner */}
        <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-950/80 via-emerald-950/60 to-cyan-950/80 border border-cyan-500/40 shadow-[0_0_20px_rgba(0,242,254,0.15)] text-xs sm:text-sm font-mono text-cyan-300 animate-pulse">
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="font-bold tracking-wide">
            🔥 Setiap hari preset AM bakal bertambah!
          </span>
          <span className="hidden sm:inline text-slate-400 font-normal">| Update Rutin & Siap Pakai</span>
        </div>

        {/* Hero Realtime Search Bar */}
        <div className="mt-8 max-w-2xl mx-auto">
          <div className="relative flex items-center rounded-xl bg-[#0d1322]/90 border border-cyan-500/40 p-1.5 sm:p-2 shadow-[0_0_30px_rgba(0,242,254,0.15)] focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-500/20 transition-all">
            <div className="pl-3 pr-2 text-cyan-400 flex items-center">
              <Search className="w-5 h-5" />
            </div>
            <input
              id="hero-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari nama preset (Velocity, JJ Mengkane, Slowmo, CC Glow)..."
              className="w-full bg-transparent text-sm sm:text-base font-mono text-slate-100 placeholder:text-slate-500 focus:outline-none py-1.5"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="px-2 text-xs font-mono text-slate-400 hover:text-white"
              >
                Clear
              </button>
            )}
            <button
              onClick={onExploreClick}
              className="px-4 py-2 rounded-lg text-xs font-mono font-bold bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-slate-950 shadow-md transition-all shrink-0 ml-1"
            >
              CARI
            </button>
          </div>
          <div className="flex items-center justify-between mt-2 px-1 text-[11px] font-mono text-slate-400">
            <span>💡 Tekan preset untuk preview & download instan</span>
            <span>⚡ Support All Versi AM</span>
          </div>
        </div>

        {/* Futuristic Stat Indicators */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-2xl mx-auto mt-10">
          <div className="p-3 sm:p-4 rounded-xl bg-[#090e1a]/80 border border-slate-800 backdrop-blur-md">
            <div className="text-xl sm:text-2xl font-black font-mono text-cyan-400">
              {stats.totalPresets}+
            </div>
            <div className="text-[11px] sm:text-xs font-mono text-slate-400 mt-0.5">
              Preset Aktif
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-xl bg-[#090e1a]/80 border border-slate-800 backdrop-blur-md">
            <div className="text-xl sm:text-2xl font-black font-mono text-emerald-400">
              {stats.totalDownloads.toLocaleString()}+
            </div>
            <div className="text-[11px] sm:text-xs font-mono text-slate-400 mt-0.5">
              Total Download
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-xl bg-[#090e1a]/80 border border-slate-800 backdrop-blur-md">
            <div className="text-xl sm:text-2xl font-black font-mono text-amber-400">
              {stats.totalVideos}+
            </div>
            <div className="text-[11px] sm:text-xs font-mono text-slate-400 mt-0.5">
              Video Review
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
