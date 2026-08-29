import React, { useState } from 'react';
import { AlightMotionLogo } from './AlightMotionLogo';
import { Terminal, Lock, User as UserIcon, UserPlus, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import { User } from '../types';
import confetti from 'canvas-confetti';

interface RegisterPageProps {
  onRegister: (username: string, passwordPlain: string) => Promise<{ success: boolean; user?: User; error?: string }>;
  onNavigateToLogin: () => void;
  onSuccess: (user: User) => void;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({
  onRegister,
  onNavigateToLogin,
  onSuccess
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!username.trim()) {
      setErrorMessage('Username tidak boleh kosong');
      return;
    }
    if (password.length < 4) {
      setErrorMessage('Password minimal 4 karakter');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage('Konfirmasi password tidak cocok');
      return;
    }

    setLoading(true);
    try {
      const res = await onRegister(username.trim(), password);
      if (res.success && res.user) {
        setSuccessMessage('Akun berhasil dibuat!');
        
        try {
          confetti({
            particleCount: 50,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch {
          // Ignore
        }

        setTimeout(() => {
          onSuccess(res.user!);
        }, 1000);
      } else {
        setErrorMessage(res.error || 'Pendaftaran gagal');
      }
    } catch {
      setErrorMessage('Terjadi error saat mendaftarkan akun');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      
      {/* Background Cyber Glow & Grid */}
      <div className="absolute inset-0 cyber-grid opacity-60 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-emerald-500/10 rounded-full blur-[110px] pointer-events-none" />

      {/* Main Terminal Register Card */}
      <div 
        id="register-card-container"
        className="relative w-full max-w-md bg-[#090d16]/95 border border-emerald-500/40 rounded-2xl shadow-[0_0_50px_rgba(16,185,129,0.15)] overflow-hidden backdrop-blur-xl animate-fadeIn"
      >
        {/* Terminal Header Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#0c1220] border-b border-emerald-500/20 font-mono text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
            <span className="text-slate-500 ml-2">register_account.sh</span>
          </div>
          <span className="text-emerald-400 font-bold">CREATE_USER</span>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Brand Header */}
          <div className="text-center space-y-2">
            <div className="flex justify-center mb-2">
              <AlightMotionLogo size={48} />
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white font-['JetBrains_Mono'] tracking-wider">
              DAFTAR AKUN BARU
            </h2>
            <p className="font-mono text-xs text-slate-400">
              Daftar akun gratis tanpa nomor HP untuk akses katalog preset.
            </p>
          </div>

          {/* Success Banner */}
          {successMessage && (
            <div 
              id="register-success-alert"
              className="p-4 rounded-xl bg-emerald-950/90 border-2 border-emerald-400 text-emerald-300 text-xs font-mono font-bold flex items-center space-x-2.5 shadow-[0_0_20px_rgba(16,185,129,0.3)] animate-pulse"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>{successMessage} Mengarahkan ke sistem...</span>
            </div>
          )}

          {/* Error message alert */}
          {errorMessage && (
            <div 
              id="register-error-alert"
              className="p-3 rounded-xl bg-rose-950/80 border border-rose-500/50 text-rose-300 text-xs font-mono flex items-start space-x-2 animate-shake"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
            
            {/* Field: Nama / Username */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-bold block">
                Nama / Username
              </label>
              <div className="relative flex items-center">
                <UserIcon className="w-4 h-4 text-emerald-400 absolute left-3.5" />
                <input
                  id="register-username-input"
                  type="text"
                  required
                  autoFocus
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Contoh: azryl_editor"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all text-xs sm:text-sm"
                />
              </div>
              <span className="text-[10px] text-slate-500 block">Hanya huruf, angka, dan underscore (_).</span>
            </div>

            {/* Field: Password */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-bold block">
                Password
              </label>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-emerald-400 absolute left-3.5" />
                <input
                  id="register-password-input"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 4 karakter"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all text-xs sm:text-sm font-sans"
                />
              </div>
            </div>

            {/* Field: Konfirmasi Password */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-bold block">
                Konfirmasi Password
              </label>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-emerald-400 absolute left-3.5" />
                <input
                  id="register-confirm-password-input"
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ulangi password di atas"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all text-xs sm:text-sm font-sans"
                />
              </div>
            </div>

            {/* Button: DAFTAR */}
            <button
              type="submit"
              id="register-submit-btn"
              disabled={loading || !!successMessage}
              className="w-full py-3 rounded-xl font-mono text-xs sm:text-sm font-extrabold text-slate-950 bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400 hover:from-emerald-300 hover:to-teal-200 shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-70 mt-2"
            >
              {loading ? (
                <span className="flex items-center space-x-2">
                  <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  <span>MEMPROSES AKUN...</span>
                </span>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>[ DAFTAR ]</span>
                </>
              )}
            </button>

          </form>

          {/* Link: Sudah punya akun? Login */}
          <div className="text-center pt-1 border-t border-slate-800/80">
            <button
              id="goto-login-btn"
              onClick={onNavigateToLogin}
              className="text-xs font-mono text-slate-400 hover:text-emerald-300 transition-colors inline-flex items-center space-x-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-emerald-400" />
              <span>Sudah punya akun?</span>
              <span className="text-emerald-400 font-bold underline">Login Disini</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
