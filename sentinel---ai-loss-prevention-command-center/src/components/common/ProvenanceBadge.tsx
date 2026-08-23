import React from 'react';

export type ProvenanceType =
  | 'HELD_OUT_TEST'
  | 'LIVE_TELEMETRY'
  | 'SIMULATION_ASSUMPTION'
  | 'AI_INFERENCE'
  | 'DETERMINISTIC_SIGNAL';

interface ProvenanceBadgeProps {
  type: ProvenanceType;
  customText?: string;
  className?: string;
}

export const ProvenanceBadge: React.FC<ProvenanceBadgeProps> = ({
  type,
  customText,
  className = ''
}) => {
  let label = customText;
  let styleClasses = 'bg-slate-800 text-slate-300 border-slate-700';

  switch (type) {
    case 'HELD_OUT_TEST':
      label = label || 'Held-Out Test Set (N=360)';
      styleClasses = 'bg-emerald-950/80 text-emerald-300 border-emerald-600/40';
      break;
    case 'LIVE_TELEMETRY':
      label = label || 'Live Merchant Stream';
      styleClasses = 'bg-cyan-950/80 text-cyan-300 border-cyan-600/40';
      break;
    case 'SIMULATION_ASSUMPTION':
      label = label || 'Configurable Model Assumption';
      styleClasses = 'bg-amber-950/80 text-amber-300 border-amber-600/40';
      break;
    case 'AI_INFERENCE':
      label = label || 'Gemini 3.7 LLM Reasoning';
      styleClasses = 'bg-purple-950/80 text-purple-300 border-purple-600/40';
      break;
    case 'DETERMINISTIC_SIGNAL':
      label = label || 'Deterministic Signal';
      styleClasses = 'bg-indigo-950/80 text-indigo-300 border-indigo-600/40';
      break;
  }

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono border ${styleClasses} ${className}`}
      title={`Data Provenance: ${label}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
      <span>{label}</span>
    </span>
  );
};
