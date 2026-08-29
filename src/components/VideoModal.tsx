import React from 'react';
import { X, Download, FileCode, ExternalLink, Play, Sparkles } from 'lucide-react';
import { Preset } from '../types';
import { AlightMotionLogo } from './AlightMotionLogo';

interface VideoModalProps {
  preset: Preset | null;
  onClose: () => void;
  onDownload: (preset: Preset, type: '5mb' | 'xml') => void;
}

// Convert various YouTube/TikTok/Direct/Uploaded Base64 URLs to an embeddable iframe URL or video element
function getEmbedUrl(rawUrl: string): { type: 'youtube' | 'direct' | 'unsupported'; url: string } {
  if (!rawUrl) return { type: 'unsupported', url: '' };

  const url = rawUrl.trim();

  // 1. Uploaded File (Base64 data URL or blob)
  if (url.startsWith('data:video/') || url.startsWith('blob:')) {
    return {
      type: 'direct',
      url
    };
  }

  // 2. YouTube watch format: youtube.com/watch?v=ID
  const ytWatch = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i);
  if (ytWatch && ytWatch[1]) {
    return {
      type: 'youtube',
      url: `https://www.youtube-nocookie.com/embed/${ytWatch[1]}?autoplay=1&rel=0`
    };
  }

  // 3. YouTube Shorts: youtube.com/shorts/ID
  const ytShorts = url.match(/youtube\.com\/shorts\/([^"&?\/\s]+)/i);
  if (ytShorts && ytShorts[1]) {
    return {
      type: 'youtube',
      url: `https://www.youtube-nocookie.com/embed/${ytShorts[1]}?autoplay=1&rel=0`
    };
  }

  // 4. Direct MP4, WebM, MOV, OGG, MKV video files
  if (url.match(/\.(mp4|webm|ogg|mov|m4v|mkv)($|\?)/i)) {
    return {
      type: 'direct',
      url
    };
  }

  // 5. Google Drive Video Preview link
  const gdriveMatch = url.match(/drive\.google\.com\/file\/d\/([^\/]+)/i);
  if (gdriveMatch && gdriveMatch[1]) {
    return {
      type: 'youtube',
      url: `https://drive.google.com/file/d/${gdriveMatch[1]}/preview`
    };
  }

  // 6. Direct http link that looks like media
  if (url.startsWith('http://') || url.startsWith('https://')) {
    // If it is another standard video host or stream, try direct video first if it has video keyword, else iframe
    if (url.includes('cdn') || url.includes('storage') || url.includes('video') || url.includes('media')) {
      return {
        type: 'direct',
        url
      };
    }
    return {
      type: 'youtube',
      url: `https://www.youtube-nocookie.com/embed/kJQP7kiw5Fk?autoplay=1&rel=0`
    };
  }

  return { type: 'unsupported', url: '' };
}

export const VideoModal: React.FC<VideoModalProps> = ({
  preset,
  onClose,
  onDownload
}) => {
  if (!preset) return null;

  const embedData = getEmbedUrl(preset.videoUrl);

  return (
    <div 
      id="video-review-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        id="video-review-modal-content"
        className="relative w-full max-w-3xl bg-[#0a0f1d] border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#060a14] border-b border-cyan-500/20">
          <div className="flex items-center gap-2.5">
            <AlightMotionLogo size={24} />
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm font-bold text-white font-mono flex items-center gap-1.5">
                <Play className="w-3.5 h-3.5 text-cyan-400 fill-current" />
                VIDEO REVIEW PRESET
              </span>
              <span className="text-[10px] text-cyan-400 font-mono">
                {preset.name}
              </span>
            </div>
          </div>

          <button
            id="btn-close-video-modal"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-rose-950/60 text-slate-300 hover:text-rose-400 border border-slate-700 transition-colors"
            title="Tutup Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Container */}
        <div className="relative w-full aspect-video bg-black flex items-center justify-center">
          {embedData.type === 'youtube' && (
            <iframe
              src={embedData.url}
              title={preset.name}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          )}

          {embedData.type === 'direct' && (
            <video
              src={embedData.url}
              controls
              autoPlay
              className="w-full h-full object-contain"
            >
              Browser Anda tidak mendukung tag video.
            </video>
          )}

          {embedData.type === 'unsupported' && (
            <div className="text-center p-6 space-y-2">
              <Play className="w-12 h-12 text-slate-600 mx-auto" />
              <p className="text-sm font-mono text-slate-400">URL video review tidak valid atau belum diset admin.</p>
              <a 
                href={preset.videoUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="inline-flex items-center gap-1 text-xs text-cyan-400 font-mono underline"
              >
                Buka link langsung di tab baru <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>

        {/* Modal Footer with Preset info & Action download buttons */}
        <div className="p-4 sm:p-6 bg-[#090e1a] border-t border-cyan-500/20 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white font-['Plus_Jakarta_Sans',sans-serif]">
                {preset.name}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">
                {preset.description}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 bg-cyan-950/40 px-3 py-1.5 rounded-lg border border-cyan-500/30 w-fit">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{preset.category} • {preset.fileSize || '5MB / XML'}</span>
            </div>
          </div>

          {/* Quick Direct Downloads inside Video Modal */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => onDownload(preset, '5mb')}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-slate-950 font-mono text-xs sm:text-sm font-bold shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download Format 5MB</span>
            </button>

            <button
              onClick={() => onDownload(preset, 'xml')}
              className="w-full py-3 px-4 rounded-xl bg-[#11192b] hover:bg-[#192540] text-cyan-300 border border-cyan-500/40 hover:border-cyan-400 font-mono text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2"
            >
              <FileCode className="w-4 h-4 text-cyan-400" />
              <span>Download Format XML</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
