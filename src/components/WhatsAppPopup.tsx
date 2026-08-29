import React, { useState, useEffect } from 'react';
import { X, ExternalLink, BellRing, Sparkles, CheckCircle2 } from 'lucide-react';

interface WhatsAppPopupProps {
  channelUrl?: string;
  forceOpen?: boolean;
  onCloseManual?: () => void;
}

const WA_POPUP_DISMISSED_KEY = 'am_azryl_wa_popup_dismissed_v3';

export const WhatsAppPopup: React.FC<WhatsAppPopupProps> = ({
  channelUrl = 'https://whatsapp.com/channel/0029VbCwLl7J3jv1QSig1V0C',
  forceOpen = false,
  onCloseManual
}) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (forceOpen) {
      setIsOpen(true);
      return;
    }

    // Check if dismissed before
    const isDismissed = localStorage.getItem(WA_POPUP_DISMISSED_KEY);
    if (!isDismissed) {
      // Show popup after 3.5 seconds
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [forceOpen]);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem(WA_POPUP_DISMISSED_KEY, 'true');
    if (onCloseManual) onCloseManual();
  };

  const handleJoin = () => {
    window.open(channelUrl, '_blank', 'noopener,noreferrer');
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <div 
      id="whatsapp-channel-popup-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
    >
      <div 
        id="whatsapp-channel-popup-content"
        className="relative w-full max-w-md bg-[#0b1320] border border-emerald-500/40 rounded-2xl shadow-2xl shadow-emerald-500/10 p-6 sm:p-7 overflow-hidden animate-in zoom-in-95 duration-200"
      >
        {/* Glow ambient */}
        <div className="absolute -top-16 -right-16 w-36 h-36 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none" />

        {/* Close Button X */}
        <button
          id="btn-close-wa-popup"
          onClick={handleClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700/60 transition-colors"
          title="Tutup"
        >
          <X className="w-4 h-4" />
        </button>

        {/* WhatsApp Real Logo & Header */}
        <div className="text-center space-y-3 pt-1">
          <div className="relative inline-flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-emerald-500/30 blur-md animate-pulse" />
            <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-600 via-emerald-500 to-teal-400 p-3 flex items-center justify-center shadow-lg shadow-emerald-500/30 border border-emerald-300/40">
              {/* WhatsApp SVG Icon */}
              <svg 
                className="w-10 h-10 text-white fill-current" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.45.06-.68.32-.23.25-.89.87-.89 2.12 0 1.25.91 2.46 1.04 2.63.13.17 1.8 2.75 4.36 3.85.61.26 1.09.42 1.46.54.61.19 1.17.17 1.61.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.17-.48-.29z"/>
              </svg>
            </div>
          </div>

          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/40 mb-1">
              OFFICIAL COMMUNITY
            </span>
            <h2 id="wa-popup-title" className="text-xl sm:text-2xl font-extrabold text-white">
              Gabung Saluran WhatsApp AZRYL
            </h2>
          </div>

          <p id="wa-popup-subtitle" className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm mx-auto">
            Ikuti channel untuk mendapatkan update preset terbaru setiap hari, link 5MB tercepat, dan request preset video trending.
          </p>

          <div className="p-3 rounded-xl bg-[#070e17] border border-emerald-500/20 text-left space-y-1.5 text-xs text-slate-300 font-mono">
            <div className="flex items-center gap-2 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Update Preset Baru Setiap Hari</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Link MediaFire & Google Drive No Limit</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Bisa Request Sound & Preset JJ</span>
            </div>
          </div>

          {/* Action CTA */}
          <div className="pt-2 space-y-2">
            <button
              id="btn-wa-join-channel"
              onClick={handleJoin}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-600 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-bold font-mono text-sm tracking-wide shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <span>JOIN CHANNEL</span>
              <ExternalLink className="w-4 h-4" />
            </button>

            <button
              onClick={handleClose}
              className="w-full py-2 text-xs font-mono text-slate-400 hover:text-slate-200 transition-colors"
            >
              Nanti Saja
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
