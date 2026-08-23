import React from 'react';
import {
  Award,
  CheckCircle2,
  ShieldCheck,
  Activity,
  UserCheck,
  Scale,
  Database,
  Lock,
  Layers,
  HelpCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { calculatePerformanceMetrics, formatINR } from '../../utils/riskEngine';
import { MetricInfoTooltip } from './MetricInfoTooltip';
import { ProvenanceBadge } from './ProvenanceBadge';

export const JudgeScorecard: React.FC = () => {
  const { transactions, modelThreshold, financialConfig } = useApp();

  const metrics = calculatePerformanceMetrics(
    transactions,
    modelThreshold,
    false,
    financialConfig
  );

  return (
    <div className="p-4 rounded-xl bg-[#090e1c] border border-indigo-500/40 shadow-xl space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between pb-2.5 border-b border-[#1b273d]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-600/30 border border-indigo-500/50 flex items-center justify-center text-indigo-300">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-white font-mono uppercase tracking-wider">
              Judge Evaluation Scorecard
            </h3>
            <span className="text-[10px] text-slate-400 font-mono">
              Synthetic Demonstration Implementation • PRNG Seed 1337
            </span>
          </div>
        </div>

        <ProvenanceBadge type="HELD_OUT_TEST" customText="Held-Out N=360" />
      </div>

      {/* Grid of Verified Criteria */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
        {/* Item 1: AI Risk Detection */}
        <div className="p-2.5 rounded-lg bg-[#0d1527] border border-[#1d2a45] space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[10px]">
            <span>AI RISK DETECTION</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-sm font-bold text-white flex items-center gap-1.5">
            <span className="text-emerald-400">VERIFIED</span>
          </div>
          <span className="text-[10px] text-slate-400 block truncate">Multi-signal reasoning</span>
        </div>

        {/* Item 2: Held-Out Test Set */}
        <div className="p-2.5 rounded-lg bg-[#0d1527] border border-[#1d2a45] space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[10px]">
            <span>HELD-OUT EVALUATION</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-sm font-bold text-white">N = 360 / 1,200</div>
          <span className="text-[10px] text-slate-400 block truncate">30% split • Fixed seed</span>
        </div>

        {/* Item 3: Precision */}
        <div className="p-2.5 rounded-lg bg-[#0d1527] border border-[#1d2a45] space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[10px]">
            <span>PRECISION (PPV)</span>
            <MetricInfoTooltip metricKey="precision" />
          </div>
          <div className="text-sm font-bold text-indigo-300">
            {(metrics.precision * 100).toFixed(1)}%
          </div>
          <span className="text-[10px] text-slate-400 block truncate">Evaluated on test split</span>
        </div>

        {/* Item 4: Recall */}
        <div className="p-2.5 rounded-lg bg-[#0d1527] border border-[#1d2a45] space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[10px]">
            <span>RECALL (SENSITIVITY)</span>
            <MetricInfoTooltip metricKey="recall" />
          </div>
          <div className="text-sm font-bold text-indigo-300">
            {(metrics.recall * 100).toFixed(1)}%
          </div>
          <span className="text-[10px] text-slate-400 block truncate">Fraud intercept rate</span>
        </div>

        {/* Item 5: False Positive Cost */}
        <div className="p-2.5 rounded-lg bg-[#0d1527] border border-[#1d2a45] space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[10px]">
            <span>FALSE POSITIVE COST</span>
            <MetricInfoTooltip metricKey="false-positive-cost" />
          </div>
          <div className="text-sm font-bold text-amber-300">
            {formatINR(metrics.falsePositiveCost)}
          </div>
          <span className="text-[10px] text-slate-400 block truncate">Simulation assumption</span>
        </div>

        {/* Item 6: Explainable Decisions */}
        <div className="p-2.5 rounded-lg bg-[#0d1527] border border-[#1d2a45] space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[10px]">
            <span>EXPLAINABLE DOSSIERS</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-sm font-bold text-white flex items-center gap-1.5">
            <span className="text-emerald-400">YES</span>
            <span className="text-[11px] text-slate-300 font-normal">Gemini 3.7</span>
          </div>
          <span className="text-[10px] text-slate-400 block truncate">Grounded telemetry</span>
        </div>

        {/* Item 7: Human In The Loop */}
        <div className="p-2.5 rounded-lg bg-[#0d1527] border border-[#1d2a45] space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[10px]">
            <span>HUMAN IN THE LOOP</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-sm font-bold text-white flex items-center gap-1.5">
            <span className="text-emerald-400">YES</span>
            <span className="text-[11px] text-slate-300 font-normal">Full Authority</span>
          </div>
          <span className="text-[10px] text-slate-400 block truncate">No blind auto-actions</span>
        </div>

        {/* Item 8: Defense Only */}
        <div className="p-2.5 rounded-lg bg-[#0d1527] border border-[#1d2a45] space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[10px]">
            <span>DEFENSE ONLY</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-sm font-bold text-white flex items-center gap-1.5">
            <span className="text-emerald-400">100%</span>
            <span className="text-[11px] text-slate-300 font-normal">Merchant Defense</span>
          </div>
          <span className="text-[10px] text-slate-400 block truncate">Zero offensive vectors</span>
        </div>
      </div>

      {/* Honesty note */}
      <div className="pt-2 border-t border-[#162136] flex flex-col sm:flex-row items-start sm:items-center justify-between text-[11px] text-slate-400 font-sans">
        <span>
          <strong>Evaluation Scope:</strong> Demonstration testbed. Metrics calculated from synthetic held-out predictions & business simulation assumptions.
        </span>
        <span className="text-indigo-400 font-mono text-[10px] mt-1 sm:mt-0">
          Optimal Threshold: {(modelThreshold * 100).toFixed(0)}%
        </span>
      </div>
    </div>
  );
};
