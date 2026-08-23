import React, { useState } from 'react';
import {
  Calculator,
  CheckCircle2,
  XCircle,
  Shield,
  TrendingDown,
  ArrowRight,
  Sparkles,
  Sliders,
  DollarSign,
  AlertCircle,
  HelpCircle,
  Layers,
  Scale
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { simulateDecision, DEFAULT_DECISION_CONFIG, DecisionConfig } from '../../utils/riskEngine';
import { formatINR } from '../../utils/riskEngine';

export const DecisionSimulatorPage: React.FC = () => {
  const { transactions, selectedTransaction, setSelectedTransactionId } = useApp();

  const activeTxn = selectedTransaction || transactions[0];

  const [config, setConfig] = useState<DecisionConfig>(DEFAULT_DECISION_CONFIG);
  const [customLtv, setCustomLtv] = useState<number>(activeTxn.customerLtv || 34000);
  const [customRisk, setCustomRisk] = useState<number>(activeTxn.riskScore);

  // Re-run simulation with active transaction and parameters
  const modifiedTxn = {
    ...activeTxn,
    riskScore: customRisk,
    customerLtv: customLtv
  };

  const simulation = simulateDecision(modifiedTxn, config);

  const chartData = [
    {
      action: 'OPTION A: APPROVE',
      netLoss: simulation.optionApprove.netLoss,
      color: '#ef4444',
      breakdown: `Expected Fraud: ₹${simulation.optionApprove.expectedFraudLoss.toLocaleString('en-IN')}`
    },
    {
      action: 'OPTION B: BLOCK',
      netLoss: simulation.optionBlock.netLoss,
      color: '#f97316',
      breakdown: `LTV Damage: ₹${simulation.optionBlock.customerLtvLost.toLocaleString('en-IN')}`
    },
    {
      action: 'OPTION C: VERIFY',
      netLoss: simulation.optionVerify.netLoss,
      color: '#10b981',
      breakdown: `Unit Cost: ₹${simulation.optionVerify.verificationCost} + Residual: ₹${simulation.optionVerify.residualRiskLoss.toLocaleString('en-IN')}`
    }
  ];

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-5 max-w-[1500px] mx-auto">
      {/* Top Banner */}
      <div className="p-4 rounded-lg bg-[#090e1a] border border-[#141f36] flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Calculator className="w-4 h-4 text-indigo-400" />
            <h2 className="text-sm font-semibold text-white font-sans">Loss-Aware Decision Optimizer</h2>
            <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
              Total Cost Minimization
            </span>
          </div>
          <p className="text-xs text-slate-300 mt-1 font-sans">
            Optimizes merchant financial outcome using expected loss formulation:
            <code className="ml-1.5 px-2 py-0.5 rounded bg-[#0c1221] text-indigo-300 font-mono text-[11px] border border-[#162138]">
              E[Loss] = P(Fraud)×FraudLoss + P(FalsePositive)×LTV_Lost + Cost_Verification
            </code>
          </p>
        </div>

        {/* Transaction Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-400">Target Order:</span>
          <select
            value={activeTxn.id}
            onChange={(e) => {
              setSelectedTransactionId(e.target.value);
              const found = transactions.find((t) => t.id === e.target.value);
              if (found) {
                setCustomLtv(found.customerLtv || 34000);
                setCustomRisk(found.riskScore);
              }
            }}
            className="bg-[#0d1424] border border-[#18253f] rounded-md px-2.5 py-1.5 text-xs text-indigo-300 font-mono focus:outline-none"
          >
            {transactions.slice(0, 15).map((t) => (
              <option key={t.id} value={t.id}>
                {t.id} — ₹{t.amount.toLocaleString('en-IN')} (Risk: {t.riskScore}%)
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 3 Interactive Decision Option Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* OPTION A: APPROVE */}
        <div
          className={`p-4 rounded-lg border flex flex-col justify-between transition-all ${
            simulation.recommendedOption === 'APPROVE'
              ? 'bg-[#091715] border-emerald-500 ring-1 ring-emerald-500'
              : 'bg-[#090e1a] border-[#141f36]'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-2.5 border-b border-[#141f36]">
              <span className="text-xs font-mono font-bold text-slate-300">OPTION A: APPROVE</span>
              <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-rose-500/15 text-rose-300 border border-rose-500/30">
                P(Fraud): {(simulation.fraudProbability * 100).toFixed(0)}%
              </span>
            </div>

            <div className="mt-3 space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between text-slate-400">
                <span>Expected Fraud Loss:</span>
                <span className="text-rose-400 font-bold tabular-nums">
                  ₹{simulation.optionApprove.expectedFraudLoss.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Chargeback Penalty Risk:</span>
                <span className="text-rose-400 font-bold tabular-nums">
                  ₹{simulation.optionApprove.chargebackPenalty.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>False Positive Cost:</span>
                <span className="text-emerald-400 font-bold tabular-nums">₹0</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Verification Cost:</span>
                <span className="text-emerald-400 font-bold tabular-nums">₹0</span>
              </div>
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-[#141f36] flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400 uppercase">Total Net Loss:</span>
            <span className="text-lg font-bold font-mono text-rose-400 tabular-nums">
              ₹{simulation.optionApprove.netLoss.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        {/* OPTION B: BLOCK */}
        <div
          className={`p-4 rounded-lg border flex flex-col justify-between transition-all ${
            simulation.recommendedOption === 'BLOCK'
              ? 'bg-[#1a0c0c] border-rose-500 ring-1 ring-rose-500'
              : 'bg-[#090e1a] border-[#141f36]'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-2.5 border-b border-[#141f36]">
              <span className="text-xs font-mono font-bold text-slate-300">OPTION B: BLOCK</span>
              <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-orange-500/15 text-orange-300 border border-orange-500/30">
                Direct Fraud = ₹0
              </span>
            </div>

            <div className="mt-3 space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between text-slate-400">
                <span>Direct Fraud Loss:</span>
                <span className="text-emerald-400 font-bold tabular-nums">₹0</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>False Positive Margin Loss:</span>
                <span className="text-orange-400 font-bold tabular-nums">
                  ₹{simulation.optionBlock.falsePositiveCost.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Customer LTV Destroyed:</span>
                <span className="text-rose-400 font-bold tabular-nums">
                  ₹{simulation.optionBlock.customerLtvLost.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Verification Cost:</span>
                <span className="text-emerald-400 font-bold tabular-nums">₹0</span>
              </div>
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-[#141f36] flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400 uppercase">Total Net Loss:</span>
            <span className="text-lg font-bold font-mono text-orange-400 tabular-nums">
              ₹{simulation.optionBlock.netLoss.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        {/* OPTION C: VERIFY */}
        <div
          className={`p-4 rounded-lg border flex flex-col justify-between transition-all ${
            simulation.recommendedOption === 'VERIFY'
              ? 'bg-[#091715] border-emerald-500 ring-1 ring-emerald-500'
              : 'bg-[#090e1a] border-[#141f36]'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-2.5 border-b border-[#141f36]">
              <span className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                OPTION C: VERIFY (3DS / SMS)
              </span>
              <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                {simulation.optionVerify.successRate}% Efficacy
              </span>
            </div>

            <div className="mt-3 space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between text-slate-400">
                <span>Verification Unit Fee:</span>
                <span className="text-cyan-300 font-bold tabular-nums">
                  ₹{simulation.optionVerify.verificationCost}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Residual Fraud Risk:</span>
                <span className="text-amber-400 font-bold tabular-nums">
                  ₹{simulation.optionVerify.residualRiskLoss.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Customer Insult Avoidance:</span>
                <span className="text-emerald-400 font-bold">95% Retained</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Net Savings vs Naive Block:</span>
                <span className="text-emerald-300 font-bold tabular-nums">
                  +{formatINR(simulation.expectedSavingsVsNaiveBlock)}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-[#141f36] flex items-center justify-between">
            <span className="text-[11px] font-semibold text-white uppercase">Total Net Loss:</span>
            <span className="text-xl font-bold font-mono text-emerald-400 tabular-nums">
              ₹{simulation.optionVerify.netLoss.toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </div>

      {/* Main Analysis: Visual Cost Chart & Interactive Parameter Tuning */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Expected Loss Comparison Chart (7 Cols) */}
        <div className="lg:col-span-7 p-4 rounded-lg bg-[#090e1a] border border-[#141f36] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="text-sm font-semibold text-white font-sans">Expected Financial Loss by Decision</h3>
                <p className="text-xs text-slate-400">
                  Lower is better. Demonstrates why step-up verification yields superior economics.
                </p>
              </div>
              <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                RECOMMENDED: {simulation.recommendedOption}
              </span>
            </div>

            <div className="h-60 w-full mt-3">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
                  <XAxis dataKey="action" stroke="#64748b" fontSize={10} tickLine={false} />
                  <YAxis
                    stroke="#64748b"
                    fontSize={10}
                    tickLine={false}
                    tickFormatter={(val) => `₹${(val / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0c1221',
                      borderColor: '#162138',
                      borderRadius: '6px',
                      fontSize: '11px',
                      fontFamily: 'monospace'
                    }}
                    formatter={(val: any) => [`₹${Number(val).toLocaleString('en-IN')}`, 'Expected Net Loss']}
                  />
                  <Bar dataKey="netLoss" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Reasoning Callout */}
          <div className="p-3 rounded-md bg-[#0c1221] border border-[#162138] mt-3 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
            <p className="text-xs text-slate-300 leading-relaxed font-sans">{simulation.reasoning}</p>
          </div>
        </div>

        {/* Right: Real-time Economic Sliders & Policy Parameters (5 Cols) */}
        <div className="lg:col-span-5 p-4 rounded-lg bg-[#090e1a] border border-[#141f36] space-y-3.5">
          <div className="flex items-center justify-between pb-2.5 border-b border-[#141f36]">
            <div className="flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-indigo-400" />
              <h3 className="text-sm font-semibold text-white font-sans">Loss Model Parameters</h3>
            </div>
            <span className="text-[10px] font-mono text-slate-400 uppercase">Live Sensitivity</span>
          </div>

          {/* Slider 1: Fraud Probability */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">Transaction Risk Score:</span>
              <span className="font-bold text-rose-400 tabular-nums">{customRisk}/100 ({customRisk}%)</span>
            </div>
            <input
              type="range"
              min={5}
              max={99}
              step={1}
              value={customRisk}
              onChange={(e) => setCustomRisk(Number(e.target.value))}
              className="w-full accent-indigo-500 bg-[#0d1424] h-1.5 rounded"
            />
          </div>

          {/* Slider 2: Customer LTV */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">Customer Lifetime Value (LTV):</span>
              <span className="font-bold text-cyan-300 tabular-nums">₹{customLtv.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min={5000}
              max={150000}
              step={5000}
              value={customLtv}
              onChange={(e) => setCustomLtv(Number(e.target.value))}
              className="w-full accent-indigo-500 bg-[#0d1424] h-1.5 rounded"
            />
          </div>

          {/* Slider 3: Verification Unit Cost */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">Verification Challenge Unit Cost:</span>
              <span className="font-bold text-indigo-300 tabular-nums">₹{config.verificationUnitCost}</span>
            </div>
            <input
              type="range"
              min={5}
              max={150}
              step={5}
              value={config.verificationUnitCost}
              onChange={(e) =>
                setConfig((prev) => ({ ...prev, verificationUnitCost: Number(e.target.value) }))
              }
              className="w-full accent-indigo-500 bg-[#0d1424] h-1.5 rounded"
            />
          </div>

          {/* Slider 4: Chargeback Penalty Fee */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">Chargeback Penalty Fee:</span>
              <span className="font-bold text-amber-300 tabular-nums">₹{config.chargebackFee}</span>
            </div>
            <input
              type="range"
              min={500}
              max={3500}
              step={250}
              value={config.chargebackFee}
              onChange={(e) =>
                setConfig((prev) => ({ ...prev, chargebackFee: Number(e.target.value) }))
              }
              className="w-full accent-indigo-500 bg-[#0d1424] h-1.5 rounded"
            />
          </div>

          <div className="pt-2 text-[11px] text-slate-400 font-sans leading-relaxed border-t border-[#141f36]">
            By adjusting Customer LTV and Verification Unit Cost, observe how SENTINEL’s decision boundaries dynamically shift between Direct Approval, Step-Up Verification, and Direct Blocking.
          </div>
        </div>
      </div>
    </div>
  );
};
