import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Zap, DownloadCloud, Film } from 'lucide-react';

interface PromoBannerProps {
  onOrderClick: () => void;
}

export const PromoBanner: React.FC<PromoBannerProps> = ({ onOrderClick }) => {
  return (
    <div 
      id="promo-am-banner"
      className="relative rounded-2xl overflow-hidden p-0.5 bg-gradient-to-r from-amber-500 via-rose-500 to-cyan-500 shadow-[0_0_35px_rgba(245,158,11,0.2)] my-8"
    >
      <div className="relative bg-[#0b0e17] rounded-[14px] p-5 sm:p-7 flex flex-col lg:flex-row items-center justify-between gap-6">
        
        {/* Background glow spot */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Content Details */}
        <div className="space-y-3 text-center lg:text-left z-10">
          <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-[11px] font-mono font-extrabold text-amber-300">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span>SPECIAL PROMO TERBATAS</span>
            <span className="bg-amber-400 text-black px-1.5 py-0.2 rounded text-[10px] uppercase font-bold">HOT</span>
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-amber-400 font-['JetBrains_Mono']">
              AM PREMIUM CUMA 500P!
            </h3>
            <p className="text-sm sm:text-base text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Upgrade sekarang dan dapatkan akses AM Premium permanen tanpa lag, tanpa watermark, dan support ekspor hingga 60fps / 4K.
            </p>
          </div>

          {/* Quick Feature Perks */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1 text-xs font-mono text-slate-300">
            <div className="flex items-center space-x-1 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-800">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Semua Efek Terbuka</span>
            </div>
            <div className="flex items-center space-x-1 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-800">
              <Film className="w-3.5 h-3.5 text-cyan-400" />
              <span>No Watermark</span>
            </div>
            <div className="flex items-center space-x-1 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-800">
              <DownloadCloud className="w-3.5 h-3.5 text-emerald-400" />
              <span>Cloud Preset Import</span>
            </div>
          </div>
        </div>

        {/* Action Button: ORDER SEKARANG */}
        <div className="z-10 w-full sm:w-auto flex flex-col items-center">
          <button
            id="order-am-promo-btn"
            onClick={onOrderClick}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-mono text-sm font-extrabold text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 hover:from-amber-300 hover:to-yellow-200 shadow-[0_0_25px_rgba(245,158,11,0.5)] transition-all duration-300 flex items-center justify-center space-x-2.5 group"
          >
            <span>ORDER SEKARANG</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <span className="text-[10px] font-mono text-slate-400 mt-2">
            ⚡ Proses Kilat 1-5 Menit • Garansi Aktif
          </span>
        </div>

      </div>
    </div>
  );
};
