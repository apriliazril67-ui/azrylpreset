import React, { useState } from 'react';
import { 
  Search, 
  User, 
  LogOut, 
  LogIn, 
  ShieldCheck, 
  Menu, 
  X, 
  Sparkles, 
  Flame, 
  Terminal,
  ChevronDown,
  MessageCircle
} from 'lucide-react';
import { AlightMotionLogo } from './AlightMotionLogo';
import { UserProfile } from '../types';

interface NavbarProps {
  currentUser: UserProfile | null;
  currentView: 'home' | 'catalog' | 'promo' | 'admin' | 'login' | 'register';
  onNavigate: (tab: 'home' | 'catalog' | 'promo' | 'admin' | 'login' | 'register') => void;
  onOpenSearch: () => void;
  onOpenProfile: () => void;
  onOpenPromo: () => void;
  onOpenWhatsApp: () => void;
  onLogout: () => void;
  totalPresetsCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  currentView,
  onNavigate,
  onOpenSearch,
  onOpenProfile,
  onOpenPromo,
  onOpenWhatsApp,
  onLogout,
  totalPresetsCount = 0
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 bg-[#090d16]/90 backdrop-blur-xl border-b border-cyan-500/20 shadow-lg shadow-black/50">
      {/* Top micro status bar */}
      <div className="hidden sm:flex items-center justify-between px-4 sm:px-6 py-1 bg-black/40 border-b border-cyan-950/60 text-[11px] font-mono text-slate-400">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-cyan-400 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            SYS.ONLINE
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400">DB_STATUS: <span className="text-emerald-400">READY</span></span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400">VER: <span className="text-cyan-300">3.4.0</span></span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-slate-400">INDEXED: <span className="text-cyan-400 font-semibold">{totalPresetsCount} PRESETS</span></span>
          <span className="text-slate-600">|</span>
          <span className="text-amber-400 flex items-center gap-1 font-medium">
            <Flame className="w-3 h-3 text-amber-400 animate-pulse" />
            AM PREMIUM 500P AVAILABLE
          </span>
        </div>
      </div>

      {/* Main navigation row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          
          {/* Logo & Brand Name */}
          <div 
            id="nav-brand-logo"
            onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <AlightMotionLogo size={34} />
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-extrabold tracking-wider text-base sm:text-lg bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400 bg-clip-text text-transparent group-hover:brightness-125 transition-all">
                  ALL PRESET AM AZRYL
                </span>
                <span className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-widest bg-cyan-950/80 text-cyan-400 border border-cyan-500/30 rounded">
                  v3.4
                </span>
              </div>
              <span className="text-[10px] font-mono text-slate-400 -mt-0.5 tracking-tight flex items-center gap-1">
                <Terminal className="w-2.5 h-2.5 text-cyan-400" />
                KATALOG PRESET ALIGHT MOTION
              </span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-1.5 font-medium text-sm">
            <button
              id="nav-btn-home"
              onClick={() => onNavigate('home')}
              className={`px-3.5 py-2 rounded-lg transition-all font-mono text-xs tracking-wide ${
                currentView === 'home'
                  ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 shadow-[0_0_12px_rgba(0,242,254,0.15)]'
                  : 'text-slate-300 hover:text-cyan-300 hover:bg-slate-800/40'
              }`}
            >
              [ HOME ]
            </button>

            <button
              id="nav-btn-catalog"
              onClick={() => onNavigate('catalog')}
              className={`px-3.5 py-2 rounded-lg transition-all font-mono text-xs tracking-wide ${
                currentView === 'catalog'
                  ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 shadow-[0_0_12px_rgba(0,242,254,0.15)]'
                  : 'text-slate-300 hover:text-cyan-300 hover:bg-slate-800/40'
              }`}
            >
              [ SEMUA PRESET ]
            </button>

            <button
              id="nav-btn-promo"
              onClick={onOpenPromo}
              className="px-3.5 py-2 rounded-lg transition-all font-mono text-xs tracking-wide flex items-center gap-1.5 text-amber-400/90 hover:text-amber-300 hover:bg-amber-500/10"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" />
              <span>PROMO 500P</span>
            </button>

            <button
              id="nav-btn-saluran-wa"
              onClick={onOpenWhatsApp}
              className="px-3.5 py-2 rounded-lg transition-all font-mono text-xs tracking-wide flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10"
              title="Saluran WhatsApp Azryl"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>SALURAN WA</span>
            </button>

            {currentUser?.role === 'admin' && (
              <button
                id="nav-btn-admin"
                onClick={() => onNavigate('admin')}
                className={`px-3.5 py-2 rounded-lg transition-all font-mono text-xs tracking-wide flex items-center gap-1.5 ${
                  currentView === 'admin'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                    : 'text-emerald-400 hover:text-emerald-300 hover:bg-emerald-950/40 border border-emerald-500/20'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>ADMIN PANEL</span>
              </button>
            )}
          </div>

          {/* Right Action Section */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick Search Button */}
            <button
              id="nav-btn-search-trigger"
              onClick={onOpenSearch}
              className="p-2 sm:px-3 sm:py-2 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-all flex items-center gap-2 font-mono text-xs"
              title="Cari preset..."
            >
              <Search className="w-4 h-4 text-cyan-400" />
              <span className="hidden sm:inline text-slate-400">Cari preset...</span>
              <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] bg-slate-800 text-slate-400 rounded border border-slate-700">
                /
              </kbd>
            </button>

            {/* User Auth Section */}
            {currentUser ? (
              <div className="relative">
                <button
                  id="nav-user-dropdown-btn"
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-cyan-500/30 text-slate-200 hover:border-cyan-400 transition-all"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-xs font-bold text-black uppercase">
                    {currentUser.username.charAt(0)}
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-medium text-slate-200 max-w-[100px] truncate">
                      {currentUser.username}
                    </span>
                    <span className="text-[9px] font-mono text-cyan-400 uppercase leading-none">
                      {currentUser.role}
                    </span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-0.5" />
                </button>

                {/* Dropdown Menu */}
                {profileDropdownOpen && (
                  <div 
                    id="nav-profile-dropdown"
                    className="absolute right-0 mt-2 w-52 bg-[#0d1322] border border-cyan-500/30 rounded-xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150"
                  >
                    <div className="px-3 py-2 border-b border-slate-800">
                      <p className="text-xs text-slate-400 font-mono">Logged in as</p>
                      <p className="text-sm font-bold text-cyan-300 font-mono">@{currentUser.username}</p>
                      <span className={`inline-block mt-1 px-2 py-0.5 text-[10px] rounded font-mono font-semibold ${
                        currentUser.role === 'admin' 
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                          : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      }`}>
                        ROLE: {currentUser.role.toUpperCase()}
                      </span>
                    </div>

                    {currentUser.role === 'admin' && (
                      <button
                        onClick={() => {
                          onNavigate('admin');
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full text-left flex items-center gap-2 px-3 py-2 mt-1 text-xs text-emerald-400 hover:bg-emerald-950/40 rounded-lg transition-colors font-mono"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        Admin Dashboard
                      </button>
                    )}

                    <button
                      id="nav-btn-logout"
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        onLogout();
                      }}
                      className="w-full text-left flex items-center gap-2 px-3 py-2 mt-1 text-xs text-rose-400 hover:bg-rose-950/40 rounded-lg transition-colors font-mono"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout / Keluar
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  id="nav-btn-login"
                  onClick={() => onNavigate('login')}
                  className="px-3 py-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 hover:bg-cyan-950/30 border border-cyan-500/30 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Masuk</span>
                </button>
                <button
                  id="nav-btn-register"
                  onClick={() => onNavigate('register')}
                  className="px-3 py-1.5 text-xs font-mono font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 rounded-lg shadow-[0_0_12px_rgba(0,242,254,0.3)] transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Daftar</span>
                </button>
              </div>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              id="nav-btn-mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg md:hidden bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-300 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div 
          id="nav-mobile-menu"
          className="md:hidden bg-[#0a0f1d] border-b border-cyan-500/30 px-4 pt-3 pb-5 space-y-2 animate-in slide-in-from-top duration-200"
        >
          <button
            onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-lg font-mono text-sm flex items-center gap-2 ${
              currentView === 'home' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-300 hover:bg-slate-800/40'
            }`}
          >
            <span>&gt;</span> HOME
          </button>

          <button
            onClick={() => { onNavigate('catalog'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-lg font-mono text-sm flex items-center gap-2 ${
              currentView === 'catalog' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-300 hover:bg-slate-800/40'
            }`}
          >
            <span>&gt;</span> SEMUA PRESET ({totalPresetsCount})
          </button>

          <button
            onClick={() => { onOpenPromo(); setMobileMenuOpen(false); }}
            className="w-full text-left px-4 py-2.5 rounded-lg font-mono text-sm flex items-center justify-between text-amber-400 hover:bg-amber-950/30"
          >
            <span className="flex items-center gap-2">
              <span>&gt;</span> PROMO AM PREMIUM
            </span>
            <span className="px-2 py-0.5 text-[10px] bg-amber-500 text-black font-bold rounded">500P</span>
          </button>

          <button
            onClick={() => { onOpenWhatsApp(); setMobileMenuOpen(false); }}
            className="w-full text-left px-4 py-2.5 rounded-lg font-mono text-sm flex items-center gap-2 text-emerald-400 hover:bg-emerald-950/30"
          >
            <MessageCircle className="w-4 h-4" />
            <span>SALURAN WHATSAPP AZRYL</span>
          </button>

          {currentUser?.role === 'admin' && (
            <button
              onClick={() => { onNavigate('admin'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-lg font-mono text-sm flex items-center gap-2 ${
                currentView === 'admin' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'text-emerald-400 hover:bg-emerald-950/30'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>ADMIN PANEL</span>
            </button>
          )}

          {!currentUser && (
            <div className="pt-3 border-t border-slate-800 flex gap-2">
              <button
                onClick={() => { onNavigate('login'); setMobileMenuOpen(false); }}
                className="flex-1 py-2.5 text-center text-xs font-mono text-cyan-300 border border-cyan-500/40 rounded-lg bg-cyan-950/30 cursor-pointer"
              >
                Masuk
              </button>
              <button
                onClick={() => { onNavigate('register'); setMobileMenuOpen(false); }}
                className="flex-1 py-2.5 text-center text-xs font-mono font-bold text-black bg-cyan-400 rounded-lg cursor-pointer"
              >
                Daftar
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};
