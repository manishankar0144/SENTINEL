import React from 'react';
import { RiskLevel, RecommendedAction, TransactionStatus, CaseStatus } from '../../types';

export const RiskBadge: React.FC<{ level: RiskLevel; score?: number; size?: 'sm' | 'md' }> = ({
  level,
  score,
  size = 'md'
}) => {
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs font-semibold';

  if (level === 'CRITICAL') {
    return (
      <span className={`inline-flex items-center gap-1.5 rounded-md bg-rose-950/80 border border-rose-500/40 text-rose-300 font-mono ${sizeClasses}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
        CRITICAL {score !== undefined && `(${score})`}
      </span>
    );
  }
  if (level === 'HIGH') {
    return (
      <span className={`inline-flex items-center gap-1.5 rounded-md bg-orange-950/80 border border-orange-500/40 text-orange-300 font-mono ${sizeClasses}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
        HIGH {score !== undefined && `(${score})`}
      </span>
    );
  }
  if (level === 'MEDIUM') {
    return (
      <span className={`inline-flex items-center gap-1.5 rounded-md bg-amber-950/70 border border-amber-500/40 text-amber-300 font-mono ${sizeClasses}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
        MEDIUM {score !== undefined && `(${score})`}
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 font-mono ${sizeClasses}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
      LOW {score !== undefined && `(${score})`}
    </span>
  );
};

export const ActionBadge: React.FC<{ action: RecommendedAction }> = ({ action }) => {
  if (action === 'BLOCK') {
    return (
      <span className="px-2.5 py-0.5 rounded text-xs font-mono font-medium bg-rose-500/20 text-rose-300 border border-rose-500/30">
        BLOCK
      </span>
    );
  }
  if (action === 'VERIFY') {
    return (
      <span className="px-2.5 py-0.5 rounded text-xs font-mono font-medium bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
        VERIFY (3DS)
      </span>
    );
  }
  if (action === 'MANUAL_REVIEW') {
    return (
      <span className="px-2.5 py-0.5 rounded text-xs font-mono font-medium bg-amber-500/20 text-amber-300 border border-amber-500/30">
        MANUAL REVIEW
      </span>
    );
  }
  return (
    <span className="px-2.5 py-0.5 rounded text-xs font-mono font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
      APPROVE
    </span>
  );
};

export const StatusBadge: React.FC<{ status: TransactionStatus | CaseStatus }> = ({ status }) => {
  const styles: Record<string, string> = {
    APPROVED: 'bg-emerald-900/40 text-emerald-300 border-emerald-600/40',
    BLOCKED: 'bg-rose-900/40 text-rose-300 border-rose-600/40',
    UNDER_REVIEW: 'bg-amber-900/40 text-amber-300 border-amber-600/40',
    VERIFIED: 'bg-cyan-900/40 text-cyan-300 border-cyan-600/40',
    CHARGEBACK: 'bg-purple-900/40 text-purple-300 border-purple-600/40',
    NEW: 'bg-blue-900/40 text-blue-300 border-blue-600/40',
    INVESTIGATING: 'bg-amber-900/40 text-amber-300 border-amber-600/40',
    CLOSED: 'bg-slate-800 text-slate-300 border-slate-700'
  };

  return (
    <span className={`px-2 py-0.5 rounded text-xs font-mono border ${styles[status] || 'bg-slate-800 text-slate-300'}`}>
      {status}
    </span>
  );
};
