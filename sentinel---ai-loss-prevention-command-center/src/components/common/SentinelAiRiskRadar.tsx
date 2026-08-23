import React from 'react';
import { Transaction } from '../../types';
import { ShieldAlert, ShieldCheck, Cpu, Smartphone, Globe, Activity, Users, Lock } from 'lucide-react';

interface AiRiskRadarProps {
  transaction: Transaction;
  className?: string;
}

export const SentinelAiRiskRadar: React.FC<AiRiskRadarProps> = ({ transaction, className = '' }) => {
  const verifiedGenuineCount = transaction.genuineSignals.length;
  const riskSignalsCount = transaction.riskSignals.length;

  const signals = [
    { label: 'Device Telemetry', value: transaction.deviceId.slice(0, 10), isRisk: transaction.riskScore > 60, icon: Smartphone },
    { label: 'IP Geolocation', value: transaction.location, isRisk: transaction.riskScore > 75, icon: Globe },
    { label: 'Velocity Delta', value: `${(transaction.amount / (transaction.averageCustomerAmount || 1)).toFixed(1)}x Normal`, isRisk: transaction.amount > (transaction.averageCustomerAmount || 1) * 2, icon: Activity },
    { label: 'Ring Resolution', value: transaction.riskScore > 80 ? 'Collusive Node' : 'Independent', isRisk: transaction.riskScore > 80, icon: Users },
    { label: 'Authentication', value: '3DS 2.2 Active', isRisk: false, icon: Lock },
    { label: 'Account History', value: `${transaction.customerLtv ? '₹' + Math.round(transaction.customerLtv / 1000) + 'k LTV' : 'Established'}`, isRisk: false, icon: Cpu }
  ];

  return (
    <div className={`p-4 rounded-lg bg-[#090e1a] border border-[#141f36] space-y-4 ${className}`}>
      {/* Top Header */}
      <div className="flex items-center justify-between pb-2.5 border-b border-[#141f36]">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-indigo-400" />
          <h3 className="text-xs font-semibold text-white font-sans uppercase tracking-wider">
            AI Signal Network & Evidence Balance
          </h3>
        </div>
        <span className="px-1.5 py-0.2 rounded text-[9.5px] font-mono bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
          Multi-Vector Corroboration
        </span>
      </div>

      {/* Signal Grid Matrix */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {signals.map((sig, idx) => {
          const Icon = sig.icon;
          return (
            <div
              key={idx}
              className={`p-2.5 rounded-md border text-xs font-mono transition-all ${
                sig.isRisk
                  ? 'bg-[#150f18] border-rose-500/30 text-rose-300'
                  : 'bg-[#0c1322] border-[#162238] text-slate-300'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                <span className="truncate">{sig.label}</span>
                <Icon className={`w-3 h-3 ${sig.isRisk ? 'text-rose-400' : 'text-indigo-400'}`} />
              </div>
              <div className="font-semibold text-slate-100 truncate text-[11px]">{sig.value}</div>
              <div className="mt-1 text-[9px]">
                {sig.isRisk ? (
                  <span className="text-rose-400 flex items-center gap-0.5">● Elevated Risk</span>
                ) : (
                  <span className="text-emerald-400 flex items-center gap-0.5">● Verified Neutral</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Dual-Sided Balance Visualizer */}
      <div className="pt-3 border-t border-[#141f36] space-y-2">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-rose-400 flex items-center gap-1 font-semibold">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Elevated Triggers ({riskSignalsCount})</span>
          </span>
          <span className="text-slate-400 text-[10px]">vs</span>
          <span className="text-emerald-400 flex items-center gap-1 font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Counter-Evidence ({verifiedGenuineCount})</span>
          </span>
        </div>

        {/* Proportional Balance Bar */}
        <div className="w-full h-2 rounded bg-[#070b12] border border-[#141f36] flex overflow-hidden">
          <div
            className="bg-rose-500/80 transition-all duration-500"
            style={{ width: `${Math.max(15, Math.min(85, (riskSignalsCount / (riskSignalsCount + verifiedGenuineCount || 1)) * 100))}%` }}
          />
          <div
            className="bg-emerald-500/80 transition-all duration-500"
            style={{ width: `${Math.max(15, Math.min(85, (verifiedGenuineCount / (riskSignalsCount + verifiedGenuineCount || 1)) * 100))}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-0.5">
          <span>Statistical Risk Contribution</span>
          <span>Behavioral Authenticity Weight</span>
        </div>
      </div>
    </div>
  );
};
