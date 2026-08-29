import React from 'react';
import { X, Sparkles, CheckCircle2, MessageCircle, ShieldCheck, Zap, DownloadCloud, ExternalLink } from 'lucide-react';

interface PromoModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderUrl?: string;
}

export const PromoModal: React.FC<PromoModalProps> = ({ 
  isOpen, 
  onClose,
  orderUrl = 'https://axryl19-amprem.netlify.app/'
}) => {
  if (!isOpen) return null;

  const handleOrderWebsite = () => {
    window.open(orderUrl, '_blank', 'noopener,noreferrer');
  };

  const handleOrderWhatsApp = () => {
    const message = encodeURIComponent("Halo Azryl, saya mau order AM Premium Cuma 500P dari website ALL PRESET AM AZRYL.");
    window.open(`https://wa.me/62895325870000?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div 
      id="promo-modal-backdrop"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
    >
      <div 
        id="promo-modal-container"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg bg-[#0c101c] border-2 border-amber-500/40 rounded-2xl shadow-[0_0_50px_rgba(245,158,11,0.25)] overflow-hidden"
      >
        {/* Top Header Banner */}
        <div className="bg-gradient-to-r from-amber-600 via-rose-600 to-amber-500 p-4 text-slate-950 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 fill-current" />
            <span className="font-extrabold font-mono text-sm tracking-wider">
              FLASH SALE AM PREMIUM
            </span>
          </div>
          <button 
            id="close-promo-modal-btn"
            onClick={onClose}
            className="p-1 rounded bg-black/20 hover:bg-black/40 text-slate-950 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          <div className="text-center space-y-1">
            <div className="inline-block px-3 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold mb-1">
              PROMO SPESIAL AZRYL
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-['JetBrains_Mono']">
              AM PREMIUM CUMA 500P!
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Upgrade sekarang dan nikmati seluruh fitur editing video tanpa batas.
            </p>
          </div>

          {/* Pricing Box */}
          <div className="bg-slate-900/90 border border-amber-500/30 rounded-xl p-4 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono text-slate-400 block line-through">Harga Normal Rp 49.000</span>
              <div className="flex items-baseline space-x-1.5">
                <span className="text-2xl font-black text-amber-400 font-mono">Rp 500</span>
                <span className="text-xs text-slate-400 font-mono">/ User VIP</span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold">
              DISKON 99%
            </span>
          </div>

          {/* Feature List */}
          <div className="space-y-2.5 bg-[#080c14] p-4 rounded-xl border border-slate-800">
            <h4 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
              Keunggulan Akun:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Tanpa Watermark</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Unlock All Effects & Easing</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Export 4K & 60 FPS</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Import Link XML & 5MB</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Login Aman di HP / Tab</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Support AZRYL Lifetime</span>
              </div>
            </div>
          </div>

          {/* Order Action Buttons */}
          <div className="space-y-2.5 pt-1">
            <button
              id="promo-order-web-btn"
              onClick={handleOrderWebsite}
              className="w-full py-3.5 px-4 rounded-xl font-mono text-sm font-extrabold text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 hover:from-amber-300 hover:to-yellow-200 shadow-[0_0_25px_rgba(245,158,11,0.5)] transition-all flex items-center justify-center space-x-2 cursor-pointer active:scale-98"
            >
              <ExternalLink className="w-4 h-4 text-slate-950" />
              <span>ORDER VIA WEBSITE RESMI (500P)</span>
            </button>

            <button
              id="promo-order-wa-btn"
              onClick={handleOrderWhatsApp}
              className="w-full py-2.5 px-4 rounded-xl font-mono text-xs font-bold text-emerald-400 bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-500/40 transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-emerald-400" />
              <span>Atau Chat Langsung via WhatsApp</span>
            </button>

            <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono pt-1">
              <span>Link Resmi: axryl19-amprem.netlify.app</span>
              <span>⚡ Proses Kilat 1-3 Menit</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
