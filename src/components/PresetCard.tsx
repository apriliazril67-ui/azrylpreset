import React from 'react';
import { 
  Play, 
  Download, 
  FileCode, 
  Eye, 
  Sparkles, 
  ExternalLink,
  Flame
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Preset } from '../types';
import { AlightMotionLogo } from './AlightMotionLogo';

interface PresetCardProps {
  preset: Preset;
  onOpenVideo?: (preset: Preset) => void;
  onWatchVideo?: (preset: Preset) => void;
  onDownload: (preset: Preset, type: '5mb' | 'xml') => void;
}

export const PresetCard: React.FC<PresetCardProps> = ({
  preset,
  onOpenVideo,
  onWatchVideo,
  onDownload
}) => {
  const handleOpenVideo = () => {
    if (typeof onOpenVideo === 'function') {
      onOpenVideo(preset);
    } else if (typeof onWatchVideo === 'function') {
      onWatchVideo(preset);
    }
  };

  const triggerConfettiEffect = () => {
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#00f2fe', '#4facfe', '#38bdf8', '#ffffff']
    });
  };

  const handleDownload5MB = (e: React.MouseEvent) => {
    e.stopPropagation();
    triggerConfettiEffect();
    onDownload(preset, '5mb');
  };

  const handleDownloadXML = (e: React.MouseEvent) => {
    e.stopPropagation();
    triggerConfettiEffect();
    onDownload(preset, 'xml');
  };

  return (
    <div 
      id={`preset-card-${preset.id}`}
      className="group relative flex flex-col justify-between bg-[#0b101d]/90 hover:bg-[#0f172a]/95 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/60 shadow-lg hover:shadow-[0_0_25px_rgba(0,242,254,0.18)] transition-all duration-300 overflow-hidden transform hover:-translate-y-1"
    >
      {/* Top Visual Glow Line */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />

      <div>
        {/* Card Thumbnail / Preview Banner */}
        <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
          <img 
            src={preset.thumbnail || "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&auto=format&fit=crop&q=80"}
            alt={preset.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-85 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b101d] via-transparent to-black/30 pointer-events-none" />

          {/* Top floating badges */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            <div className="p-1 rounded-lg bg-black/70 backdrop-blur-md border border-cyan-500/30">
              <AlightMotionLogo size={20} glow={false} />
            </div>
            <span className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 rounded-md backdrop-blur-md">
              PRESET
            </span>
            {preset.featured && (
              <span className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-500/90 text-black rounded-md flex items-center gap-1">
                <Flame className="w-2.5 h-2.5" /> HOT
              </span>
            )}
          </div>

          {/* Category Tag (Top Right) */}
          <div className="absolute top-3 right-3">
            <span className="px-2.5 py-0.5 text-[10px] font-mono text-slate-200 bg-slate-950/80 border border-slate-700/60 rounded-md backdrop-blur-md">
              {preset.category}
            </span>
          </div>

          {/* Quick Preview Play Button Trigger (Overlay on hover) */}
          <button
            onClick={handleOpenVideo}
            className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-cyan-500/90 hover:bg-cyan-400 text-slate-950 flex items-center justify-center shadow-lg shadow-cyan-500/40 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-90 group-hover:scale-100"
            title="Tonton Preview Video"
          >
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </button>

          {/* Format Spec Footer (Inside image) */}
          <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-cyan-300 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-cyan-500/20">
            <span className="font-semibold">{preset.fileSize || '5MB • XML'}</span>
            <span className="text-slate-400 flex items-center gap-1">
              <Download className="w-3 h-3 text-cyan-400" />
              {(preset.downloadCount || 0).toLocaleString()} dl
            </span>
          </div>
        </div>

        {/* Card Details */}
        <div className="p-4 sm:p-5 space-y-3">
          <div>
            <h3 className="font-bold text-base sm:text-lg text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
              {preset.name}
            </h3>
            <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
              {preset.description}
            </p>
          </div>

          {/* Specs Micro Tags */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-[10px] font-mono text-slate-400">
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
              AM 4.0+
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-emerald-400">
              ✓ No Password
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-400">
              ✓ Instant Import
            </span>
          </div>
        </div>
      </div>

      {/* Card Action Buttons: 3 Specific Buttons requested */}
      <div className="p-4 pt-0 space-y-2">
        {/* Button 1: Lihat Video */}
        <button
          id={`btn-video-${preset.id}`}
          onClick={handleOpenVideo}
          className="w-full py-2 px-3 rounded-xl bg-slate-900/90 hover:bg-cyan-950/60 text-cyan-300 border border-cyan-500/30 hover:border-cyan-400 font-mono text-xs font-semibold transition-all flex items-center justify-center gap-2 group/btn"
        >
          <Eye className="w-3.5 h-3.5 text-cyan-400 group-hover/btn:scale-110 transition-transform" />
          <span>Lihat Video Review</span>
        </button>

        {/* Download Buttons Row: Download 5MB & Download XML */}
        <div className="grid grid-cols-2 gap-2">
          {/* Button 2: Download 5MB */}
          <button
            id={`btn-download-5mb-${preset.id}`}
            onClick={handleDownload5MB}
            className="py-2.5 px-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-slate-950 font-mono text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5 active:scale-95"
            title="Download Preset Format 5MB Alight Link"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download 5MB</span>
          </button>

          {/* Button 3: Download XML */}
          <button
            id={`btn-download-xml-${preset.id}`}
            onClick={handleDownloadXML}
            className="py-2.5 px-2.5 rounded-xl bg-[#131d33] hover:bg-[#1a2846] text-cyan-300 hover:text-white border border-cyan-500/40 hover:border-cyan-400 font-mono text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5 active:scale-95"
            title="Download File XML Alight Motion"
          >
            <FileCode className="w-3.5 h-3.5 text-cyan-400" />
            <span>Download XML</span>
          </button>
        </div>
      </div>

    </div>
  );
};
