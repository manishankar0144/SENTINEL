import React, { useState, useEffect } from 'react';
import { SentinelMark } from './SentinelLogo';

interface SentinelBootSequenceProps {
  onComplete?: () => void;
}

export const SentinelBootSequence: React.FC<SentinelBootSequenceProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<number>(0);
  const [isVisible, setIsVisible] = useState<boolean>(true);

  useEffect(() => {
    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasBooted = sessionStorage.getItem('sentinel_boot_complete');

    if (prefersReducedMotion || hasBooted) {
      setIsVisible(false);
      onComplete?.();
      return;
    }

    // Step sequence:
    // Stage 0: 0ms - Shield contour appears
    // Stage 1: 300ms - Signal scanline travels
    // Stage 2: 700ms - Intelligence decision nodes ignite
    // Stage 3: 1100ms - Wordmark and Core lock-in
    // Stage 4: 1500ms - Fade out curtain
    const t1 = setTimeout(() => setStage(1), 300);
    const t2 = setTimeout(() => setStage(2), 700);
    const t3 = setTimeout(() => setStage(3), 1100);
    const t4 = setTimeout(() => {
      setStage(4);
      sessionStorage.setItem('sentinel_boot_complete', 'true');
    }, 1500);
    const t5 = setTimeout(() => {
      setIsVisible(false);
      onComplete?.();
    }, 1800);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ') {
        sessionStorage.setItem('sentinel_boot_complete', 'true');
        setIsVisible(false);
        onComplete?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onComplete]);

  const handleSkip = () => {
    sessionStorage.setItem('sentinel_boot_complete', 'true');
    setIsVisible(false);
    onComplete?.();
  };

  if (!isVisible) return null;

  return (
    <div
      onClick={handleSkip}
      className={`fixed inset-0 z-50 bg-[#070a11] flex flex-col items-center justify-center cursor-pointer select-none transition-opacity duration-300 ${
        stage === 4 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="SENTINEL System Initialization"
    >
      {/* Background Subtle Radar Grid */}
      <div className="absolute inset-0 sentinel-bg-grid opacity-30 pointer-events-none" />

      {/* Center Boot Hub */}
      <div className="relative flex flex-col items-center gap-5 z-10">
        {/* Animated Mark Container */}
        <div
          className={`relative transition-all duration-500 ease-out transform ${
            stage >= 0 ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
          }`}
        >
          {/* Signal Scan Wave */}
          {stage >= 1 && (
            <div className="absolute -inset-4 rounded-full border border-cyan-500/30 animate-ping opacity-40 pointer-events-none" />
          )}

          <SentinelMark size={72} animated={stage >= 2} />
        </div>

        {/* Wordmark & Intelligence Initializer */}
        <div
          className={`flex flex-col items-center transition-all duration-500 ease-out transform ${
            stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="text-xl font-mono font-bold tracking-[0.2em] text-white">
              SENTINEL
            </span>
            <span className="px-1.5 py-0.2 rounded text-[10px] font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
              v2.4
            </span>
          </div>

          <div
            className={`text-xs font-mono text-slate-400 tracking-wider mt-1.5 uppercase transition-opacity duration-400 ${
              stage >= 3 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Loss Prevention Command Center
          </div>
        </div>

        {/* Telemetry Status Line */}
        <div className="mt-4 flex items-center gap-3 text-[11px] font-mono text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${stage >= 1 ? 'bg-cyan-400' : 'bg-slate-700'}`} />
            <span>Signals</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${stage >= 2 ? 'bg-indigo-400' : 'bg-slate-700'}`} />
            <span>Decision Core</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${stage >= 3 ? 'bg-emerald-400' : 'bg-slate-700'}`} />
            <span>Loss Optimizer</span>
          </span>
        </div>
      </div>

      {/* Skip Button Hint */}
      <button
        onClick={handleSkip}
        className="absolute bottom-6 px-3 py-1 rounded bg-[#0d1424] border border-[#182338] text-[10px] font-mono text-slate-400 hover:text-slate-200 transition"
      >
        Press <span className="text-indigo-400 font-bold">ESC</span> or click to skip
      </button>
    </div>
  );
};
