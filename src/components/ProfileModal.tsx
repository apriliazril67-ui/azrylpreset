import React from 'react';
import { User } from '../types';
import { AlightMotionLogo } from './AlightMotionLogo';
import { X, User as UserIcon, Shield, Calendar, LogOut, CheckCircle2, Terminal } from 'lucide-react';

interface ProfileModalProps {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
  onGoToAdmin?: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  user,
  isOpen,
  onClose,
  onLogout,
  onGoToAdmin
}) => {
  if (!isOpen || !user) return null;

  return (
    <div 
      id="profile-modal-backdrop"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
    >
      <div 
        id="profile-modal-container"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md bg-[#090d16] border border-cyan-500/40 rounded-2xl shadow-[0_0_50px_rgba(0,242,254,0.2)] overflow-hidden"
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#0c1220] border-b border-cyan-500/20 font-mono text-xs text-slate-300">
          <div className="flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-300 font-bold">USER_PROFILE_INFO</span>
          </div>
          <button 
            id="close-profile-modal-btn"
            onClick={onClose} 
            className="text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Card Body */}
        <div className="p-6 space-y-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 via-sky-500 to-emerald-500 p-0.5 shadow-[0_0_20px_rgba(0,242,254,0.3)]">
              <div className="w-full h-full bg-[#0d1322] rounded-2xl flex items-center justify-center text-2xl font-black font-mono text-cyan-300 uppercase">
                {user.username.substring(0, 2)}
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-bold text-white font-mono">{user.username}</h3>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                  user.role === 'admin' 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' 
                    : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                }`}>
                  {user.role.toUpperCase()}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                UID: {user.uid}
              </p>
            </div>
          </div>

          {/* Account Details Box */}
          <div className="bg-slate-900/80 rounded-xl border border-slate-800 p-4 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between text-slate-300">
              <span className="flex items-center space-x-2 text-slate-400">
                <Shield className="w-3.5 h-3.5 text-cyan-400" />
                <span>Hak Akses</span>
              </span>
              <span className="font-bold text-white uppercase">{user.role}</span>
            </div>

            <div className="flex items-center justify-between text-slate-300">
              <span className="flex items-center space-x-2 text-slate-400">
                <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                <span>Terdaftar Sejak</span>
              </span>
              <span className="text-slate-200">{new Date(user.createdAt).toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
            </div>

            <div className="flex items-center justify-between text-slate-300">
              <span className="flex items-center space-x-2 text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>Status Akun</span>
              </span>
              <span className="text-emerald-400 font-bold">AKTIF & TERVERIFIKASI</span>
            </div>
          </div>

          {/* Admin shortcut if role is admin */}
          {user.role === 'admin' && onGoToAdmin && (
            <button
              onClick={() => {
                onClose();
                onGoToAdmin();
              }}
              className="w-full py-2.5 px-3 rounded-xl text-xs font-mono font-bold text-rose-300 bg-rose-950/40 hover:bg-rose-900/60 border border-rose-500/40 transition-colors flex items-center justify-center space-x-2"
            >
              <Shield className="w-4 h-4 text-rose-400" />
              <span>Buka AZRYL Admin Panel</span>
            </button>
          )}

          {/* Logout Button */}
          <button
            id="profile-logout-btn"
            onClick={() => {
              onClose();
              onLogout();
            }}
            className="w-full py-2.5 px-3 rounded-xl text-xs font-mono font-bold text-rose-400 bg-slate-900 hover:bg-rose-500/10 border border-slate-800 hover:border-rose-500/30 transition-all flex items-center justify-center space-x-2"
          >
            <LogOut className="w-4 h-4" />
            <span>LOGOUT DARI AKUN</span>
          </button>
        </div>
      </div>
    </div>
  );
};
