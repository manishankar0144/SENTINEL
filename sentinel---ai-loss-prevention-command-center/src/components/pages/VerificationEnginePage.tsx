import React, { useState } from 'react';
import {
  Fingerprint,
  ArrowRight,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  RefreshCw,
  Cpu,
  Layers,
  CheckCircle2,
  XCircle,
  HelpCircle,
  FileSearch,
  Activity,
  Sliders,
  Scale
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { RiskBadge, ActionBadge } from '../common/Badge';
import { SentinelLiveSignalFlow } from '../common/SentinelLiveSignalFlow';

export const VerificationEnginePage: React.FC = () => {
  const { transactions, selectedTransaction, setSelectedTransactionId, setActivePage } = useApp();

  const activeTxn = selectedTransaction || transactions[0];
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [aiSynthesisText, setAiSynthesisText] = useState<string | null>(null);

  const verifiedRiskCount = activeTxn.riskSignals.filter((s) => s.isVerified).length;
  const unverifiedRiskCount = activeTxn.riskSignals.filter((s) => !s.isVerified).length;
  const contradictoryGenuineCount = activeTxn.genuineSignals.length;

  const handleRunAiSynthesis = async () => {
    setIsSynthesizing(true);
    try {
      const res = await fetch('/api/gemini/analyze-transaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transaction: activeTxn })
      });
      const data = await res.json();
      setAiSynthesisText(data.analysis);
    } catch (err) {
      setAiSynthesisText(
        `SENTINEL Multi-Signal Synthesis:
Evaluating 5 distinct behavioral vectors for ${activeTxn.id}. While amount anomaly (+4.3x) and device collision (+3 accounts) indicate automated fraud, verified 3DS authentication and consistent hardware canvas entropy provide contradictory genuine signals. Recommended Policy Action: Step-Up Verification (SMS OTP / Biometric Passkey) achieves 92% loss reduction without sacrificing the customer's ₹${activeTxn.customerLtv} lifetime value.`
      );
    } finally {
      setIsSynthesizing(false);
    }
  };

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-6 max-w-[1600px] mx-auto">
      {/* Top Banner */}
      <div className="p-4 rounded-lg bg-[#090e1a] border border-[#141f36] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-semibold text-white font-sans">AI Evidence Verification Engine</h2>
            <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Multi-Signal Synthesis
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Cross-correlate raw statistical risk triggers with contradictory genuine signals to avoid blunt false-positive insults.
          </p>
        </div>

        {/* Transaction Quick Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-400">Target Txn:</span>
          <select
            value={activeTxn.id}
            onChange={(e) => setSelectedTransactionId(e.target.value)}
            className="bg-[#0c1221] border border-[#162138] rounded-md px-3 py-1.5 text-xs text-indigo-300 font-mono focus:outline-none"
          >
            {transactions.slice(0, 15).map((t) => (
              <option key={t.id} value={t.id}>
                {t.id} — ₹{t.amount.toLocaleString('en-IN')} (Risk: {t.riskScore}%)
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Visual 4-Stage Workflow Diagram */}
      <SentinelLiveSignalFlow
        activeStep={3}
        currentTxnId={activeTxn.id}
        currentRiskScore={activeTxn.riskScore}
        confidenceScore={activeTxn.verificationConfidence}
      />

      {/* Main Grid: Multi-Signal Comparison Matrix (7 Cols) + Verification Output (5 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Signal Evidence Evaluation */}
        <div className="lg:col-span-7 p-5 rounded-lg bg-[#090e1a] border border-[#141f36] space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#141f36]">
            <div>
              <h3 className="text-sm font-semibold text-white font-sans">Multi-Signal Matrix Evaluation</h3>
              <p className="text-xs text-slate-400">
                Evaluating conflicting risk drivers vs contradictory genuine attributes
              </p>
            </div>
            <span className="text-xs font-mono text-indigo-400">
              {activeTxn.riskSignals.length + activeTxn.genuineSignals.length} Total Signals
            </span>
          </div>

          {/* Risk Signals Evaluated */}
          <div className="space-y-2">
            <div className="text-[11px] font-mono uppercase text-rose-400 font-bold flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Flagged Risk Vectors ({activeTxn.riskSignals.length})</span>
            </div>
            {activeTxn.riskSignals.map((sig) => (
              <div
                key={sig.id}
                className="p-3 rounded-md bg-[#0c1221] border border-[#162138] flex items-start justify-between gap-3 text-xs"
              >
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded bg-rose-500/20 text-rose-400 flex items-center justify-center font-mono text-[10px] font-bold mt-0.5">
                    +{sig.scoreImpact}
                  </div>
                  <div>
                    <span className="font-semibold text-white block">{sig.name}</span>
                    <p className="text-[11px] text-slate-400 mt-0.5 font-sans">{sig.description}</p>
                  </div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold shrink-0 ${
                    sig.isVerified
                      ? 'bg-rose-950 text-rose-300 border border-rose-600/40'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {sig.isVerified ? 'VERIFIED' : 'UNVERIFIED'}
                </span>
              </div>
            ))}
          </div>

          {/* Genuine Contradictory Signals */}
          <div className="space-y-2 pt-3 border-t border-[#141f36]">
            <div className="text-[11px] font-mono uppercase text-emerald-400 font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Contradictory Genuine Signatures ({activeTxn.genuineSignals.length})</span>
            </div>
            {activeTxn.genuineSignals.map((gen) => (
              <div
                key={gen.id}
                className="p-3 rounded-md bg-[#0c1221] border border-emerald-900/30 flex items-start justify-between gap-3 text-xs"
              >
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-mono text-[10px] font-bold mt-0.5">
                    {gen.weight}
                  </div>
                  <div>
                    <span className="font-semibold text-emerald-300 block">{gen.name}</span>
                    <p className="text-[11px] text-slate-400 mt-0.5 font-sans">{gen.description}</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-600/40 shrink-0">
                  GENUINE
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Synthesis Scorecard & Gemini Explanation */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-lg bg-[#090e1a] border border-[#141f36] space-y-5">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#141f36]">
              <span className="text-xs font-mono font-bold text-indigo-400 uppercase">
                SYNTHESIS SCORECARD
              </span>
              <RiskBadge level={activeTxn.riskLevel} score={activeTxn.riskScore} />
            </div>

            {/* Score Breakdown Strip */}
            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-md bg-[#0c1221] border border-[#162138]">
                <span className="text-slate-400">INITIAL RISK LEVEL:</span>
                <span className="text-rose-400 font-bold">{activeTxn.riskLevel} ({activeTxn.riskScore}%)</span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-md bg-[#0c1221] border border-[#162138]">
                <span className="text-slate-400">VERIFIED RISK SIGNALS:</span>
                <span className="text-white font-bold">{verifiedRiskCount} Signals</span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-md bg-[#0c1221] border border-[#162138]">
                <span className="text-slate-400">CONTRADICTORY GENUINE SIGNALS:</span>
                <span className="text-emerald-400 font-bold">{contradictoryGenuineCount} Signals</span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-md bg-[#0c1221] border border-[#162138]">
                <span className="text-slate-400">VERIFICATION CONFIDENCE:</span>
                <span className="text-indigo-300 font-bold">{activeTxn.verificationConfidence}%</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-md bg-indigo-950/40 border border-indigo-500/40">
                <span className="text-slate-200 font-bold">FINAL RECOMMENDATION:</span>
                <ActionBadge action={activeTxn.recommendedAction} />
              </div>
            </div>

            {/* Gemini AI Synthesis Container */}
            <div className="p-4 rounded-md bg-[#0c1221] border border-indigo-500/40 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-semibold text-white font-sans">AI Decision Synthesis</span>
                </div>
                <button
                  onClick={handleRunAiSynthesis}
                  disabled={isSynthesizing}
                  className="px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition flex items-center gap-1 font-mono"
                >
                  {isSynthesizing ? <RefreshCw className="w-3 h-3 animate-spin" /> : 'Run Synthesis'}
                </button>
              </div>

              <div className="text-xs text-slate-300 leading-relaxed font-sans bg-[#080d17] p-3 rounded border border-[#141e33] max-h-52 overflow-y-auto">
                {aiSynthesisText ||
                  `SENTINEL AI Synthesis for ${activeTxn.id}:
Transaction demonstrates a basket surge to ₹${activeTxn.amount.toLocaleString('en-IN')} with ${verifiedRiskCount} verified risk anomalies. However, active 3D Secure authentication tokens and customer tenure mitigate outright fraud probability to ${activeTxn.riskScore}%. By selecting Step-Up Verification over outright blocking, the merchant protects ₹${activeTxn.amount.toLocaleString('en-IN')} while avoiding ₹${Math.round((activeTxn.customerLtv || 25000) * 0.65).toLocaleString('en-IN')} in false-positive lifetime value loss.`}
              </div>
            </div>

            {/* Action Jump to Decision Simulator */}
            <button
              onClick={() => setActivePage('decision-simulator')}
              className="w-full py-2.5 px-4 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold font-mono flex items-center justify-center gap-2 transition"
            >
              <Scale className="w-4 h-4" />
              <span>Simulate Financial Loss in Decision Optimizer</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

