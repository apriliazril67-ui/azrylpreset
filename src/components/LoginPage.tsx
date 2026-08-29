import React, { useState } from 'react';
import { AlightMotionLogo } from './AlightMotionLogo';
import { Terminal, Lock, User as UserIcon, LogIn, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import { User } from '../types';

interface LoginPageProps {
  onLogin: (username: string, passwordPlain: string) => Promise<{ success: boolean; user?: User; error?: string }>;
  onNavigateToRegister: () => void;
  onSuccess: (user: User) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLogin,
  onNavigateToRegister,
  onSuccess
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!username.trim()) {
      setErrorMessage('Username tidak boleh kosong');
      return;
    }
    if (!password) {
      setErrorMessage('Password tidak boleh kosong');
      return;
    }

    setLoading(true);
    try {
      const res = await onLogin(username.trim(), password);
      if (res.success && res.user) {
        onSuccess(res.user);
      } else {
        setErrorMessage(res.error || 'Login gagal, periksa username dan password');
      }
    } catch {
      setErrorMessage('Terjadi kesalahan pada sistem authentication');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      
      {/* Background Cyber Glow & Grid */}
      <div className="absolute inset-0 cyber-grid opacity-60 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[110px] pointer-events-none" />

      {/* Main Terminal Card */}
      <div 
        id="login-card-container"
        className="relative w-full max-w-md bg-[#090d16]/95 border border-cyan-500/40 rounded-2xl shadow-[0_0_50px_rgba(0,242,254,0.15)] overflow-hidden backdrop-blur-xl animate-fadeIn"
      >
        {/* Terminal Header Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#0c1220] border-b border-cyan-500/20 font-mono text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
            <span className="text-slate-500 ml-2">auth_terminal.exe</span>
          </div>
          <span className="text-cyan-400 font-bold">SECURE_AUTH</span>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Brand Header */}
          <div className="text-center space-y-2">
            <div className="flex justify-center mb-2">
              <AlightMotionLogo size={48} />
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white font-['JetBrains_Mono'] tracking-wider">
              ALL PRESET AM AZRYL
            </h2>
            <div className="flex items-center justify-center space-x-1 font-mono text-xs text-cyan-300">
              <span>azryl_am@auth:~$ authenticate</span>
              <span className="cursor-blink" />
            </div>
          </div>

          {/* Error message alert */}
          {errorMessage && (
            <div 
              id="login-error-alert"
              className="p-3 rounded-xl bg-rose-950/80 border border-rose-500/50 text-rose-300 text-xs font-mono flex items-start space-x-2 animate-shake"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
            
            {/* Field: Username */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-bold block">
                Username / Nama
              </label>
              <div className="relative flex items-center">
                <UserIcon className="w-4 h-4 text-cyan-400 absolute left-3.5" />
                <input
                  id="login-username-input"
                  type="text"
                  required
                  autoFocus
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan username kamu"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all text-xs sm:text-sm"
                />
              </div>
            </div>

            {/* Field: Password */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-bold block">
                Password
              </label>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-cyan-400 absolute left-3.5" />
                <input
                  id="login-password-input"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all text-xs sm:text-sm font-sans"
                />
              </div>
            </div>

            {/* Button: LOGIN */}
            <button
              type="submit"
              id="login-submit-btn"
              disabled={loading}
              className="w-full py-3 rounded-xl font-mono text-xs sm:text-sm font-extrabold text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 shadow-[0_0_20px_rgba(0,242,254,0.3)] transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-70 mt-2"
            >
              {loading ? (
                <span className="flex items-center space-x-2">
                  <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  <span>MEMVERIFIKASI...</span>
                </span>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>[ LOGIN ]</span>
                </>
              )}
            </button>

          </form>

          {/* Link: Belum punya akun? Daftar */}
          <div className="text-center pt-1 border-t border-slate-800/80">
            <button
              id="goto-register-btn"
              onClick={onNavigateToRegister}
              className="text-xs font-mono text-slate-400 hover:text-cyan-300 transition-colors inline-flex items-center space-x-1.5"
            >
              <span>Belum punya akun?</span>
              <span className="text-cyan-400 font-bold underline">Daftar Akun Baru</span>
              <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
