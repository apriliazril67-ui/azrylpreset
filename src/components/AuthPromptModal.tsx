import React from 'react';
import { Lock, LogIn, UserPlus, X, Sparkles } from 'lucide-react';
import { AlightMotionLogo } from './AlightMotionLogo';

interface AuthPromptModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGoToLogin: () => void;
  onGoToRegister: () => void;
  presetName?: string;
}

export const AuthPromptModal: React.FC<AuthPromptModalProps> = ({
  isOpen,
  onClose,
  onGoToLogin,
  onGoToRegister,
  presetName
}) => {
  if (!isOpen) return null;

  return (
    <div 
      id="auth-prompt-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        id="auth-prompt-modal-content"
        className="relative w-full max-w-md bg-[#0a0f1d] border border-cyan-500/40 rounded-2xl shadow-[0_0_40px_rgba(0,242,254,0.2)] overflow-hidden p-6 text-center space-y-5 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-800/80 hover:bg-rose-950/60 text-slate-400 hover:text-rose-300 border border-slate-700 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Icon Header */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-[0_0_20px_rgba(0,242,254,0.2)]">
              <Lock className="w-8 h-8" />
            </div>
            <div className="absolute -bottom-2 -right-2 p-1 bg-slate-900 rounded-lg border border-cyan-500/40">
              <AlightMotionLogo size={20} />
            </div>
          </div>
        </div>

        {/* Heading & Text */}
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-[11px] font-mono text-cyan-300">
            <Sparkles className="w-3 h-3 text-cyan-400" /> AKSES DOWNLOAD TERKUNCI
          </span>
          <h3 className="text-xl font-extrabold text-white font-['JetBrains_Mono'] tracking-tight">
            Wajib Login / Daftar Dulu
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
            Untuk mengunduh preset <strong className="text-cyan-300 font-mono">{presetName || 'Alight Motion'}</strong> (Format 5MB & XML), silakan masuk atau buat akun baru terlebih dahulu.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5 pt-2">
          <button
            onClick={() => {
              onClose();
              onGoToLogin();
            }}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-slate-950 font-mono text-xs sm:text-sm font-bold shadow-lg shadow-cyan-500/25 transition-all flex items-center justify-center gap-2"
          >
            <LogIn className="w-4 h-4" />
            <span>LOGIN KE AKUN SAYA</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onGoToRegister();
            }}
            className="w-full py-3 px-4 rounded-xl bg-[#11192b] hover:bg-[#192540] text-cyan-300 border border-cyan-500/40 hover:border-cyan-400 font-mono text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2"
          >
            <UserPlus className="w-4 h-4 text-cyan-400" />
            <span>BELUM PUNYA AKUN? DAFTAR GRATIS</span>
          </button>
        </div>

        <p className="text-[11px] font-mono text-slate-500">
          ⚡ Setiap hari preset AM bakal bertambah!
        </p>

      </div>
    </div>
  );
};
