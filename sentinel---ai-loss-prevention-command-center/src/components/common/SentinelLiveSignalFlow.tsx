import React, { useState, useEffect } from 'react';
import { ShieldCheck, ShieldAlert, Lock, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';

interface SignalFlowProps {
  className?: string;
}

export const SentinelLiveSignalFlow: React.FC<SignalFlowProps> = ({ className = '' }) => {
  const [activeStep, setActiveStep] = useState<number>(0);

  useEffect(() => {
    // Subtle cyclical progression through the decision convergence pipeline
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`p-4 sm:p-5 rounded-lg bg-[#090e1a] border border-[#141f36] relative overflow-hidden ${className}`}>
      {/* Top Telemetry Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#141f36]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          <span className="text-[11px] font-mono font-semibold tracking-wider text-slate-300 uppercase">
            LIVE SIGNAL CONVERGENCE PIPELINE
          </span>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
          <span className="text-slate-400">Target:</span>
          <span className="text-indigo-300 font-bold">TXN-9283 (₹84,500)</span>
        </div>
      </div>

      {/* Main 4-Stage Horizontal Flow */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 relative">
        {/* Stage 1: Incoming Signal */}
        <div
          className={`p-3 rounded-md border transition-all duration-300 ${
            activeStep === 0
              ? 'bg-[#0e172c] border-indigo-500/80 shadow-sm shadow-indigo-950'
              : 'bg-[#0c1221] border-[#162138]'
          }`}
        >
          <div className="flex items-center justify-between text-[10px] font-mono mb-1.5">
            <span className="text-slate-400 uppercase font-semibold">01 INGEST</span>
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          </div>
          <div className="text-xs font-semibold text-white">48 Telemetry Points</div>
          <div className="mt-2 space-y-1 text-[10px] font-mono text-slate-400">
            <div className="flex justify-between">
              <span>Amount:</span>
              <span className="text-slate-200 tabular-nums">₹84,500</span>
            </div>
            <div className="flex justify-between">
              <span>Velocity:</span>
              <span className="text-amber-400">4.3x Baseline</span>
            </div>
          </div>
        </div>

        {/* Stage 2: Multi-Signal Synthesis */}
        <div
          className={`p-3 rounded-md border transition-all duration-300 ${
            activeStep === 1
              ? 'bg-[#0e172c] border-indigo-500/80 shadow-sm shadow-indigo-950'
              : 'bg-[#0c1221] border-[#162138]'
          }`}
        >
          <div className="flex items-center justify-between text-[10px] font-mono mb-1.5">
            <span className="text-slate-400 uppercase font-semibold">02 SYNTHESIS</span>
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
          </div>
          <div className="text-xs font-semibold text-white">Signal Corroboration</div>
          <div className="mt-2 space-y-1 text-[10px] font-mono text-slate-400">
            <div className="flex justify-between">
              <span>Device Canvas:</span>
              <span className="text-emerald-400">Consistent</span>
            </div>
            <div className="flex justify-between">
              <span>Cluster Ring:</span>
              <span className="text-rose-400">Collision (Ring-01)</span>
            </div>
          </div>
        </div>

        {/* Stage 3: Consequence Evaluation */}
        <div
          className={`p-3 rounded-md border transition-all duration-300 ${
            activeStep === 2
              ? 'bg-[#0e172c] border-indigo-500/80 shadow-sm shadow-indigo-950'
              : 'bg-[#0c1221] border-[#162138]'
          }`}
        >
          <div className="flex items-center justify-between text-[10px] font-mono mb-1.5">
            <span className="text-slate-400 uppercase font-semibold">03 LOSS SIM</span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          </div>
          <div className="text-xs font-semibold text-white">3-Way Consequence</div>
          <div className="mt-2 space-y-1 text-[10px] font-mono text-slate-400">
            <div className="flex justify-between">
              <span>Approve E[Loss]:</span>
              <span className="text-rose-400 tabular-nums">₹84,500</span>
            </div>
            <div className="flex justify-between">
              <span>Block Insult:</span>
              <span className="text-amber-400 tabular-nums">₹21,125</span>
            </div>
          </div>
        </div>

        {/* Stage 4: Minimum Estimated Loss Decision */}
        <div
          className={`p-3 rounded-md border transition-all duration-300 ${
            activeStep === 3
              ? 'bg-[#081816] border-emerald-500 shadow-sm shadow-emerald-950'
              : 'bg-[#081816] border-emerald-600/50'
          }`}
        >
          <div className="flex items-center justify-between text-[10px] font-mono mb-1.5">
            <span className="text-emerald-400 uppercase font-bold">04 OPTIMAL PATH</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          </div>
          <div className="text-xs font-bold text-emerald-300 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>STEP-UP 3DS</span>
          </div>
          <div className="mt-2 space-y-1 text-[10px] font-mono">
            <div className="flex justify-between text-slate-300">
              <span>Total E[Loss]:</span>
              <span className="text-emerald-300 font-bold tabular-nums">₹420</span>
            </div>
            <div className="flex justify-between text-slate-400 text-[9px]">
              <span>Savings:</span>
              <span className="text-emerald-400">98.0% vs Block</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
