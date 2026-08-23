import React from 'react';

interface SentinelMarkProps {
  size?: number;
  className?: string;
  animated?: boolean;
  variant?: 'default' | 'compact' | 'light';
}

export const SentinelMark: React.FC<SentinelMarkProps> = ({
  size = 28,
  className = '',
  animated = false,
  variant = 'default'
}) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none shrink-0 ${className}`}
      style={{ width: size, height: size }}
      aria-label="SENTINEL Logo Mark"
    >
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient id="sentinelShieldGrad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6366F1" />
            <stop offset="0.5" stopColor="#4F46E5" />
            <stop offset="1" stopColor="#06B6D4" />
          </linearGradient>

          <linearGradient id="sentinelCoreGlow" x1="16" y1="16" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#818CF8" />
            <stop offset="1" stopColor="#3B82F6" />
          </linearGradient>

          <filter id="sentinelGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Protective Geometric Shield Boundary */}
        <polygon
          points="24,3 43,12 43,30 24,45 5,30 5,12"
          fill="#090E1A"
          stroke="url(#sentinelShieldGrad)"
          strokeWidth="2.2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* Inner Secondary Perimeter Contour */}
        <polygon
          points="24,8 38,15 38,28 24,39 10,28 10,15"
          fill="#0C1322"
          stroke="#1E2B48"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Signal Radar Sweeps (Concentric Arcs) */}
        <path
          d="M 17,21 A 8,8 0 0,1 31,21"
          stroke="#38BDF8"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M 13,17 A 13,13 0 0,1 35,17"
          stroke="#818CF8"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M 9,13 A 18,18 0 0,1 39,13"
          stroke="#6366F1"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.35"
        />

        {/* Central Decision Nexus (Convergence Point) */}
        <polygon
          points="24,20 28,27 20,27"
          fill="url(#sentinelCoreGlow)"
          stroke="#A5B4FC"
          strokeWidth="1"
        />

        {/* Tri-Node Decision Telemetry Rays */}
        {/* Approve Node (Top Left Branch) */}
        <line x1="24" y1="20" x2="16" y2="15" stroke="#34D399" strokeWidth="1.2" strokeLinecap="round" opacity="0.9" />
        <circle cx="16" cy="15" r="1.5" fill="#34D399" />

        {/* Verify Node (Apex Top Center) */}
        <line x1="24" y1="20" x2="24" y2="10" stroke="#38BDF8" strokeWidth="1.2" strokeLinecap="round" opacity="0.9" />
        <circle cx="24" cy="10" r="1.5" fill="#38BDF8" />

        {/* Block / Prevention Node (Top Right Branch) */}
        <line x1="24" y1="20" x2="32" y2="15" stroke="#F87171" strokeWidth="1.2" strokeLinecap="round" opacity="0.9" />
        <circle cx="32" cy="15" r="1.5" fill="#F87171" />

        {/* Bottom Consequence Anchor */}
        <line x1="24" y1="27" x2="24" y2="35" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="24" cy="35" r="2" fill="#818CF8" />

        {/* Active Scan Indicator Dot */}
        {animated && (
          <circle cx="24" cy="23" r="2.5" fill="#FFFFFF" opacity="0.9" className="animate-ping" />
        )}
      </svg>
    </div>
  );
};

interface SentinelLogoProps {
  size?: number;
  className?: string;
  showSubtitle?: boolean;
  animated?: boolean;
  onClick?: () => void;
}

export const SentinelLogo: React.FC<SentinelLogoProps> = ({
  size = 28,
  className = '',
  showSubtitle = true,
  animated = false,
  onClick
}) => {
  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 select-none ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      <SentinelMark size={size} animated={animated} />
      <div className="flex flex-col min-w-0">
        <div className="flex items-center gap-1.5 leading-none">
          <span className="font-mono font-bold tracking-[0.14em] text-slate-100 text-sm">
            SENTINEL
          </span>
          <span className="px-1.2 py-0.2 rounded text-[8.5px] font-mono font-semibold bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
            CORE
          </span>
        </div>
        {showSubtitle && (
          <span className="text-[9.5px] font-sans tracking-[0.04em] text-slate-400 uppercase font-medium mt-1 leading-none truncate">
            AI Loss Prevention
          </span>
        )}
      </div>
    </div>
  );
};
