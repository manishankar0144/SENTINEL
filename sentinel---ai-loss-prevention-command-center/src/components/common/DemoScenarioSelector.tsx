import React from 'react';
import {
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  Network,
  Scale,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Play
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DEMO_SCENARIOS } from '../../data/mockData';
import { DemoScenario } from '../../types';
import { ProvenanceBadge } from './ProvenanceBadge';

interface DemoScenarioSelectorProps {
  onScenarioSelect?: (scenario: DemoScenario) => void;
  className?: string;
}

export const DemoScenarioSelector: React.FC<DemoScenarioSelectorProps> = ({
  onScenarioSelect,
  className = ''
}) => {
  const {
    setSelectedTransactionId,
    setActivePage,
    selectedTransactionId
  } = useApp();

  const handleSelectScenario = (scenario: DemoScenario) => {
    setSelectedTransactionId(scenario.targetTxnId);
    if (scenario.code === 'SCENARIO_C') {
      setActivePage('ring-detection');
    } else if (scenario.code === 'SCENARIO_D') {
      setActivePage('decision-simulator');
    } else {
      setActivePage('transactions');
    }
    if (onScenarioSelect) {
      onScenarioSelect(scenario);
    }
  };

  return (
    <div className={`p-4 rounded-xl bg-[#090e1c] border border-indigo-500/40 shadow-xl space-y-3 ${className}`}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-2.5 border-b border-[#1b273d]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-600/30 border border-indigo-500/50 flex items-center justify-center text-indigo-300">
            <Play className="w-3.5 h-3.5 fill-current" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-white font-mono uppercase tracking-wider">
              Controlled Judge Demo Scenarios
            </h3>
            <p className="text-[10px] text-slate-400 font-mono">
              Pre-calibrated reproducible test transactions from the deterministic dataset
            </p>
          </div>
        </div>

        <ProvenanceBadge type="HELD_OUT_TEST" customText="Reproducible PRNG Seed 1337" />
      </div>

      {/* 4 Controlled Scenarios Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {DEMO_SCENARIOS.map((scen) => {
          const isSelected = selectedTransactionId === scen.targetTxnId;

          let badgeIcon = <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />;
          let badgeColor = 'border-emerald-500/30 text-emerald-300 bg-emerald-950/40';

          if (scen.category === 'HIGH_RISK_FRAUD') {
            badgeIcon = <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />;
            badgeColor = 'border-rose-500/30 text-rose-300 bg-rose-950/40';
          } else if (scen.category === 'SHARED_ENTITY_MULE') {
            badgeIcon = <Network className="w-3.5 h-3.5 text-purple-400" />;
            badgeColor = 'border-purple-500/30 text-purple-300 bg-purple-950/40';
          } else if (scen.category === 'BORDERLINE_AMBIGUOUS') {
            badgeIcon = <Scale className="w-3.5 h-3.5 text-amber-400" />;
            badgeColor = 'border-amber-500/30 text-amber-300 bg-amber-950/40';
          }

          return (
            <div
              key={scen.id}
              onClick={() => handleSelectScenario(scen)}
              className={`p-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between space-y-2 ${
                isSelected
                  ? 'bg-[#11192e] border-indigo-500 shadow-lg shadow-indigo-950/50 ring-1 ring-indigo-500'
                  : 'bg-[#0d1424] border-[#1c2a44] hover:border-indigo-500/50 hover:bg-[#10192c]'
              }`}
            >
              {/* Top Tag & ID */}
              <div>
                <div className="flex items-center justify-between gap-1 mb-1.5">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono border flex items-center gap-1 ${badgeColor}`}>
                    {badgeIcon}
                    <span className="font-semibold">{scen.code.replace('_', ' ')}</span>
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 font-bold">
                    {scen.targetTxnId}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-white tracking-tight leading-snug">
                  {scen.subtitle}
                </h4>
                <div className="text-[11px] text-slate-300 font-mono mt-0.5">
                  {scen.customerName} • ₹{scen.amount.toLocaleString('en-IN')}
                </div>
              </div>

              {/* Middle Comparison info */}
              <div className="p-2 rounded-lg bg-[#070b14] border border-[#172236] space-y-1 text-[10px] font-mono">
                <div className="flex items-center justify-between text-slate-400">
                  <span>BASELINE:</span>
                  <span className="text-rose-400 font-semibold">{scen.baselineAction}</span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>SENTINEL:</span>
                  <span className="text-emerald-400 font-bold">{scen.recommendedAction}</span>
                </div>
                <div className="flex items-center justify-between text-slate-400 pt-1 border-t border-[#141c2c]">
                  <span>IMPACT:</span>
                  <span className="text-indigo-300 font-bold">{scen.financialHighlight}</span>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                className={`w-full py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-[#151f33] text-slate-300 hover:text-white hover:bg-indigo-600/60'
                }`}
              >
                <span>{isSelected ? 'Currently Loaded' : 'Load Scenario'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
