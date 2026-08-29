import React, { useState, useEffect, useRef } from 'react';
import { Preset } from '../types';
import { PresetCard } from './PresetCard';
import { Search, X, Terminal, Filter } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  presets: Preset[];
  onWatchVideo: (preset: Preset) => void;
  onDownload: (preset: Preset, type: '5mb' | 'xml') => void;
}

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

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  presets,
  onWatchVideo,
  onDownload
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredPresets = presets.filter(preset => {
    const matchesQuery = query === '' || 
      preset.name.toLowerCase().includes(query.toLowerCase()) ||
      preset.description.toLowerCase().includes(query.toLowerCase()) ||
      preset.category.toLowerCase().includes(query.toLowerCase()) ||
      (preset.soundName && preset.soundName.toLowerCase().includes(query.toLowerCase()));

    const matchesCategory = selectedCategory === 'Semua' || preset.category === selectedCategory;

    return matchesQuery && matchesCategory;
  });

  return (
    <div 
      id="search-modal-backdrop"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center p-3 sm:p-6 pt-14 sm:pt-20 bg-black/85 backdrop-blur-md animate-fadeIn"
    >
      <div 
        id="search-modal-container"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-[#090d16] border border-cyan-500/40 rounded-2xl shadow-[0_0_50px_rgba(0,242,254,0.2)] overflow-hidden flex flex-col max-h-[85vh]"
      >
        {/* Search Header Input */}
        <div className="p-4 bg-[#0c1220] border-b border-cyan-500/20 flex items-center space-x-3">
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            id="modal-search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama preset..."
            className="w-full bg-transparent text-sm sm:text-base font-mono text-white placeholder:text-slate-500 focus:outline-none"
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="text-xs font-mono text-slate-400 hover:text-white px-2"
            >
              Clear
            </button>
          )}
          <button
            id="close-search-modal-btn"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Pills Bar */}
        <div className="px-4 py-2.5 bg-[#080b13] border-b border-slate-800 flex items-center space-x-2 overflow-x-auto no-scrollbar">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-mono whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Result Container */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1">
          {filteredPresets.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredPresets.map(preset => (
                <PresetCard
                  key={preset.id}
                  preset={preset}
                  onWatchVideo={(p) => {
                    onClose();
                    onWatchVideo(p);
                  }}
                  onOpenVideo={(p) => {
                    onClose();
                    onWatchVideo(p);
                  }}
                  onDownload={onDownload}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 space-y-3">
              <Terminal className="w-12 h-12 text-slate-600 mx-auto" />
              <h4 className="text-base font-bold font-mono text-slate-300">
                Preset tidak ditemukan.
              </h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Coba gunakan kata kunci lain seperti "Velocity", "Kane", "Slowmo", atau pilih kategori "Semua".
              </p>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 bg-[#0c1220] border-t border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
          <span>Ditemukan: {filteredPresets.length} preset</span>
          <span>Tekan ESC untuk menutup</span>
        </div>
      </div>
    </div>
  );
};
