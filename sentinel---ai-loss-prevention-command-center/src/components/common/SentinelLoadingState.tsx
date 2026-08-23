import React, { useState, useEffect } from 'react';
import { SentinelMark } from './SentinelLogo';

interface SentinelLoadingStateProps {
  label?: string;
  className?: string;
}

export const SentinelLoadingState: React.FC<SentinelLoadingStateProps> = ({
  label,
  className = ''
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const steps = [
    'ANALYZING AVAILABLE SIGNALS',
    'CORRELATING EVIDENCE',
    'CALCULATING EXPECTED LOSS',
    'SYNTHESIZING POLICY RECOMMENDATION'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % steps.length);
    }, 1200);
    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <div className={`flex flex-col items-center justify-center p-8 text-center space-y-4 select-none ${className}`}>
      {/* Radar Scan Hub */}
      <div className="relative flex items-center justify-center">
        <div className="w-14 h-14 rounded-full border border-indigo-500/20 flex items-center justify-center relative">
          <div className="absolute inset-0 rounded-full border-t-2 border-indigo-500 animate-spin" />
          <SentinelMark size={24} animated={true} />
        </div>
      </div>

      {/* Rotating Status Copy */}
      <div className="space-y-1">
        <div className="text-xs font-mono font-bold tracking-wider text-indigo-300">
          {label || steps[stepIndex]}
        </div>
        <div className="text-[10px] font-mono text-slate-400">
          SENTINEL Real-Time Loss Engine
        </div>
      </div>
    </div>
  );
};

export const SentinelSkeletonCard: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`p-4 rounded-lg bg-[#090e1a] border border-[#141f36] space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="h-3 w-28 rounded skeleton-shimmer" />
        <div className="h-3 w-12 rounded skeleton-shimmer" />
      </div>
      <div className="h-7 w-36 rounded skeleton-shimmer" />
      <div className="h-2 w-full rounded skeleton-shimmer" />
    </div>
  );
};
