import React, { useState, useEffect, useMemo } from 'react';
import { User, Preset, SystemStats } from './types';
import { presetService, authService } from './services/db';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PresetCard } from './components/PresetCard';
import { VideoModal } from './components/VideoModal';
import { WhatsAppPopup } from './components/WhatsAppPopup';
import { PromoBanner } from './components/PromoBanner';
import { PromoModal } from './components/PromoModal';
import { SearchModal } from './components/SearchModal';
import { AdminDashboard } from './components/AdminDashboard';
import { LoginPage } from './components/LoginPage';
import { RegisterPage } from './components/RegisterPage';
import { ProfileModal } from './components/ProfileModal';
import { AuthPromptModal } from './components/AuthPromptModal';
import { AlightMotionLogo } from './components/AlightMotionLogo';
import { 
  Terminal, 
  Filter, 
  CheckCircle2,
  ChevronUp
} from 'lucide-react';

const CATEGORIES = [
  'Semua',
  'Velocity',
  'Jedag Jedug',
  'Slowmo',
  'Color Grading',
  'Cinematic',
  'Typography',
  '3D Box',
  'Anime/AMV'
];

export default function App() {
  // Navigation & View State
  const [currentView, setCurrentView] = useState<'home' | 'catalog' | 'admin' | 'login' | 'register'>('home');
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Data State
  const [presets, setPresets] = useState<Preset[]>([]);
  const [stats, setStats] = useState<SystemStats>({ totalPresets: 0, totalUsers: 0, totalDownloads: 0, totalVideos: 0 });

  // Filter & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [sortBy, setSortBy] = useState<'popular' | 'latest' | 'name'>('popular');

  // Modals State
  const [activeVideoPreset, setActiveVideoPreset] = useState<Preset | null>(null);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isPromoModalOpen, setIsPromoModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isWhatsAppPopupForceOpen, setIsWhatsAppPopupForceOpen] = useState(false);
  const [authPromptState, setAuthPromptState] = useState<{ isOpen: boolean; preset?: Preset }>({ isOpen: false });

  // Toast / Status
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Load User & Presets on Mount with Real-Time Subscription
  useEffect(() => {
    const user = authService.getCurrentUser();
    setCurrentUser(user);

    // Subscribe to live presets (syncs immediately across all devices & tabs)
    const unsubscribePresets = presetService.subscribe((livePresets) => {
      setPresets(livePresets);
      setStats(presetService.getStats());
    });

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      unsubscribePresets();
    };
  }, []);

  // Update Data Helper
  const refreshData = () => {
    const loadedPresets = presetService.getAllPresets(true);
    setPresets(loadedPresets);
    setStats(presetService.getStats());
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Auth Handlers
  const handleLogin = async (username: string, passwordPlain: string) => {
    const res = await authService.login(username, passwordPlain);
    if (res.success && res.user) {
      setCurrentUser(res.user);
      refreshData();
    }
    return res;
  };

  const handleRegister = async (username: string, passwordPlain: string) => {
    const res = await authService.register(username, passwordPlain);
    if (res.success && res.user) {
      setCurrentUser(res.user);
      refreshData();
    }
    return res;
  };

  const handleLogout = () => {
    authService.logout();
    setCurrentUser(null);
    if (currentView === 'admin') {
      setCurrentView('home');
    }
    showToast('Berhasil logout dari sistem.');
  };

  // Preset Handlers
  const handleDownload = (preset: Preset, type: '5mb' | 'xml') => {
    // Check if user is authenticated
    if (!currentUser) {
      setAuthPromptState({
        isOpen: true,
        preset
      });
      return;
    }

    presetService.incrementDownload(preset.id);
    refreshData();

    const targetUrl = type === '5mb' ? preset.download5mb : preset.downloadXml;
    showToast(`Mengunduh Preset ${preset.name} (${type.toUpperCase()})...`);

    if (targetUrl && targetUrl !== '#') {
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleAddPreset = (newPreset: Omit<Preset, 'id' | 'createdAt' | 'updatedAt' | 'downloadCount'>) => {
    const created = presetService.addPreset(newPreset);
    setPresets(prev => [created, ...prev.filter(p => p.id !== created.id)]);
    setStats(presetService.getStats());
    showToast(`Preset "${created.name}" berhasil diposting & langsung tayang!`);
  };

  const handleUpdatePreset = (id: string, updates: Partial<Preset>) => {
    const updated = presetService.updatePreset(id, updates);
    setPresets(prev => prev.map(p => p.id === id ? updated : p));
    setStats(presetService.getStats());
    showToast(`Preset "${updated.name}" berhasil diperbarui! Perubahan langsung aktif.`);
  };

  const handleDeletePreset = (id: string) => {
    presetService.deletePreset(id);
    setPresets(prev => prev.filter(p => p.id !== id));
    setStats(presetService.getStats());
    showToast('Preset berhasil dihapus.');
  };

  // Filtered Presets for Public Catalog
  const displayedPresets = useMemo(() => {
    let result = presets.filter(p => p.published);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.soundName && p.soundName.toLowerCase().includes(q))
      );
    }

    if (selectedCategory !== 'Semua') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (sortBy === 'popular') {
      result.sort((a, b) => (b.downloadCount || 0) - (a.downloadCount || 0));
    } else if (sortBy === 'latest') {
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [presets, searchQuery, selectedCategory, sortBy]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#07090e] text-slate-100 relative selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Scanline Subtle Effect Overlay */}
      <div className="fixed inset-0 scanlines pointer-events-none z-30 opacity-40" />

      {/* Global Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-4 sm:right-8 z-50 px-4 py-3 rounded-xl bg-slate-900/95 border border-cyan-500/50 text-cyan-300 text-xs font-mono font-bold flex items-center space-x-2 shadow-[0_0_20px_rgba(0,242,254,0.25)] backdrop-blur-md animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Futuristic Navbar */}
      <Navbar
        currentUser={currentUser}
        currentView={currentView}
        onNavigate={(view) => {
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenSearch={() => setIsSearchModalOpen(true)}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenPromo={() => setIsPromoModalOpen(true)}
        onOpenWhatsApp={() => setIsWhatsAppPopupForceOpen(true)}
        onLogout={handleLogout}
      />

      {/* Dynamic Main Views */}
      <main className="flex-1">
        
        {/* VIEW 1 & 2: HOME & SEMUA PRESET */}
        {(currentView === 'home' || currentView === 'catalog') && (
          <div>
            {/* Hero Section on Home */}
            {currentView === 'home' && (
              <HeroSection
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onExploreClick={() => {
                  const el = document.getElementById('catalog-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                onOpenPromo={() => setIsPromoModalOpen(true)}
                stats={{
                  totalPresets: stats.totalPresets,
                  totalDownloads: stats.totalDownloads,
                  totalVideos: stats.totalVideos
                }}
              />
            )}

            {/* Catalog Section */}
            <section id="catalog-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              
              {/* Section Header with Category Pills & Sorting */}
              <div className="space-y-4 mb-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center space-x-3">
                    <AlightMotionLogo size={28} />
                    <div>
                      <h2 className="text-xl sm:text-2xl font-black text-white font-['JetBrains_Mono'] tracking-wide">
                        {currentView === 'catalog' ? 'SEMUA KOLEKSI PRESET AM' : 'KATALOG PRESET PILIHAN'}
                      </h2>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">
                        Download langsung format 5MB & XML tanpa ribet.
                      </p>
                    </div>
                  </div>

                  {/* Sort Filter Selector */}
                  <div className="flex items-center space-x-2 self-start sm:self-auto">
                    <span className="text-xs font-mono text-slate-400">Urutkan:</span>
                    <select
                      id="sort-presets-select"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      className="px-3 py-1.5 rounded-lg bg-[#0c1220] border border-slate-700 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400"
                    >
                      <option value="popular">🔥 Terpopuler (Download)</option>
                      <option value="latest">⚡ Terbaru Diupload</option>
                      <option value="name">🔤 Nama (A - Z)</option>
                    </select>
                  </div>
                </div>

                {/* Category Pills Slider */}
                <div className="flex items-center space-x-2 overflow-x-auto pb-2 no-scrollbar">
                  <Filter className="w-4 h-4 text-slate-400 shrink-0 ml-1" />
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-mono whitespace-nowrap transition-all duration-200 ${
                        selectedCategory === cat
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400 shadow-[0_0_12px_rgba(0,242,254,0.2)] font-bold'
                          : 'bg-slate-900/90 text-slate-400 hover:text-slate-200 border border-slate-800'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Promo Banner on Home View */}
              {currentView === 'home' && (
                <PromoBanner onOrderClick={() => setIsPromoModalOpen(true)} />
              )}

              {/* Preset Cards Grid */}
              {displayedPresets.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
                  {displayedPresets.map(preset => (
                    <PresetCard
                      key={preset.id}
                      preset={preset}
                      onWatchVideo={(p) => setActiveVideoPreset(p)}
                      onOpenVideo={(p) => setActiveVideoPreset(p)}
                      onDownload={handleDownload}
                    />
                  ))}
                </div>
              ) : (
                /* "Preset tidak ditemukan." */
                <div className="py-20 text-center space-y-4 rounded-2xl bg-[#090d16] border border-slate-800/80 p-8">
                  <Terminal className="w-16 h-16 text-slate-600 mx-auto animate-pulse" />
                  <h3 className="text-xl font-bold font-mono text-slate-300">
                    Preset tidak ditemukan.
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                    Tidak ada preset yang cocok dengan kata kunci "{searchQuery}" pada kategori "{selectedCategory}".
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('Semua');
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 transition-all"
                  >
                    Reset Filter Pencarian
                  </button>
                </div>
              )}

            </section>
          </div>
        )}

        {/* VIEW 3: ADMIN PANEL (/admin) */}
        {currentView === 'admin' && (
          <AdminDashboard
            currentUser={currentUser}
            presets={presets}
            stats={stats}
            onAddPreset={handleAddPreset}
            onUpdatePreset={handleUpdatePreset}
            onDeletePreset={handleDeletePreset}
            onWatchVideo={(p) => setActiveVideoPreset(p)}
            onBackToHome={() => setCurrentView('home')}
            onResetDefaults={() => {
              presetService.resetToDefault();
              refreshData();
              showToast('Database preset berhasil direset ke default.');
            }}
          />
        )}

        {/* VIEW 4: LOGIN */}
        {currentView === 'login' && (
          <LoginPage
            onLogin={handleLogin}
            onNavigateToRegister={() => setCurrentView('register')}
            onSuccess={(user) => {
              showToast(`Selamat datang kembali, ${user.username}!`);
              if (user.role === 'admin') {
                setCurrentView('admin');
              } else {
                setCurrentView('home');
              }
            }}
          />
        )}

        {/* VIEW 5: REGISTER */}
        {currentView === 'register' && (
          <RegisterPage
            onRegister={handleRegister}
            onNavigateToLogin={() => setCurrentView('login')}
            onSuccess={(user) => {
              showToast(`Akun ${user.username} berhasil dibuat!`);
              setCurrentView('home');
            }}
          />
        )}

      </main>

      {/* Floating Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          title="Kembali ke atas"
          className="fixed bottom-6 left-6 z-40 p-3 rounded-full bg-[#0c1220] border border-cyan-500/40 text-cyan-400 hover:text-white hover:bg-cyan-500/20 shadow-[0_0_20px_rgba(0,242,254,0.3)] transition-all duration-300"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* Footer */}
      <footer className="mt-16 border-t border-slate-800/80 bg-[#06080d] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center space-x-3 text-center md:text-left">
            <AlightMotionLogo size={32} />
            <div>
              <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400 font-['JetBrains_Mono'] text-sm tracking-wider">
                ALL PRESET AM AZRYL
              </span>
              <p className="text-xs text-slate-500 font-mono mt-0.5">
                Katalog Preset Alight Motion Futuristik Indonesia • 60 FPS Ready
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400">
            <button onClick={() => setCurrentView('home')} className="hover:text-cyan-400">Home</button>
            <span>•</span>
            <button onClick={() => setCurrentView('catalog')} className="hover:text-cyan-400">Semua Preset</button>
            <span>•</span>
            <button onClick={() => setIsPromoModalOpen(true)} className="text-amber-400 hover:underline">AM Premium 500P</button>
            <span>•</span>
            <button onClick={() => setIsWhatsAppPopupForceOpen(true)} className="text-emerald-400 hover:underline">Saluran WhatsApp</button>
          </div>

          <div className="text-xs font-mono text-slate-500 text-center md:text-right">
            <span>Crafted by AZRYL • Not affiliated with Alight Creative Inc.</span>
          </div>

        </div>
      </footer>

      {/* Video Review Modal */}
      <VideoModal
        preset={activeVideoPreset}
        onClose={() => setActiveVideoPreset(null)}
        onDownload={handleDownload}
      />

      {/* Real-time Search Modal */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        presets={presets.filter(p => p.published)}
        onWatchVideo={(p) => setActiveVideoPreset(p)}
        onDownload={handleDownload}
      />

      {/* WhatsApp Promotional Popup */}
      <WhatsAppPopup
        channelUrl="https://whatsapp.com/channel/0029VbCwLl7J3jv1QSig1V0C"
        forceOpen={isWhatsAppPopupForceOpen}
        onCloseManual={() => setIsWhatsAppPopupForceOpen(false)}
      />

      {/* AM Premium Promotional Modal */}
      <PromoModal
        isOpen={isPromoModalOpen}
        onClose={() => setIsPromoModalOpen(false)}
        orderUrl="https://axryl19-amprem.netlify.app/"
      />

      {/* User Profile Modal */}
      <ProfileModal
        user={currentUser}
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        onLogout={handleLogout}
        onGoToAdmin={() => setCurrentView('admin')}
      />

      {/* Auth Prompt Modal (Required Login/Register before Download) */}
      <AuthPromptModal
        isOpen={authPromptState.isOpen}
        presetName={authPromptState.preset?.name}
        onClose={() => setAuthPromptState({ isOpen: false })}
        onGoToLogin={() => {
          setAuthPromptState({ isOpen: false });
          setCurrentView('login');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onGoToRegister={() => {
          setAuthPromptState({ isOpen: false });
          setCurrentView('register');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

    </div>
  );
}
