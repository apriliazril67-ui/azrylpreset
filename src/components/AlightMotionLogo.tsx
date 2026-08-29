import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
  glow?: boolean;
}

export const AlightMotionLogo: React.FC<LogoProps> = ({ 
  className = "w-8 h-8", 
  size = 32,
  glow = true 
}) => {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {glow && (
        <div 
          className="absolute inset-0 rounded-full blur-md opacity-70 bg-gradient-to-tr from-cyan-500 to-blue-500 pointer-events-none"
        />
      )}
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 transition-transform duration-300 hover:scale-105"
      >
        <defs>
          <linearGradient id="amGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f2fe" />
            <stop offset="50%" stopColor="#4facfe" />
            <stop offset="100%" stopColor="#00c6ff" />
          </linearGradient>
          <linearGradient id="amRing" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>
        
        {/* Background Disc */}
        <circle cx="50" cy="50" r="46" fill="url(#amRing)" stroke="#00f2fe" strokeWidth="2.5" strokeOpacity="0.4" />
        
        {/* Futuristic Grid inside logo */}
        <path d="M50 4 L50 96 M4 50 L96 50" stroke="#00f2fe" strokeWidth="0.5" strokeOpacity="0.2" />
        <circle cx="50" cy="50" r="28" stroke="#00f2fe" strokeWidth="0.5" strokeDasharray="3 3" strokeOpacity="0.3" />

        {/* Signature AM Swirl Curve */}
        <path
          d="M26 68 C 24 46, 44 26, 62 26 C 78 26, 82 44, 72 58 C 62 70, 42 66, 38 52 C 34 40, 46 36, 54 38 C 60 40, 62 48, 58 54"
          fill="none"
          stroke="url(#amGrad)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Core highlight dot */}
        <circle cx="58" cy="54" r="3" fill="#ffffff" />
      </svg>
    </div>
  );
};
