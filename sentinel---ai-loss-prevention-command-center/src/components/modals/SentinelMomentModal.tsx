import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  X,
  Play,
  Pause,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Scale,
  Network,
  Cpu,
  Layers,
  TrendingDown,
  ShieldCheck,
  Zap,
  Info
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { calculateDecisionLoss, formatINR } from '../../utils/riskEngine';
import { DEMO_SCENARIOS } from '../../data/mockData';
import { ProvenanceBadge } from '../common/ProvenanceBadge';

interface SentinelMomentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SentinelMomentModal: React.FC<SentinelMomentModalProps> = ({
  isOpen,
  onClose
}) => {
  const {
    selectedTransaction,
    financialConfig,
    setSelectedTransactionId,
    setActivePage
  } = useApp();

  const [currentStage, setCurrentStage] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  // Default to Scenario C (TXN-9283) or selected
  const activeTxn = selectedTransaction || DEMO_SCENARIOS[2];
  const decisionLoss = calculateDecisionLoss(activeTxn, financialConfig);

  useEffect(() => {
    if (!isOpen) {
      setCurrentStage(1);
      return;
    }

    if (!isPlaying) return;

    const timer = setTimeout(() => {
      if (currentStage < 6) {
        setCurrentStage((prev) => prev + 1);
      } else {
        setIsPlaying(false);
      }
    }, 4500); // 4.5s per stage = ~27 seconds total

    return () => clearTimeout(timer);
  }, [isOpen, currentStage, isPlaying]);

  if (!isOpen) return null;

  const handleScenarioChange = (txnId: string) => {
    setSelectedTransactionId(txnId);
    setCurrentStage(1);
    setIsPlaying(true);
  };

  const handleRestart = () => {
    setCurrentStage(1);
    setIsPlaying(true);
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-4xl bg-[#090d18] border-2 border-indigo-500 rounded-2xl shadow-2xl overflow-hidden flex flex-col justify-between max-h-[92vh] animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-5 border-b border-[#1b253b] bg-[#0c1222] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/30 border border-indigo-500/50 flex items-center justify-center text-indigo-300">
              <Sparkles className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-white font-mono">
                  THE SENTINEL MOMENT
                </h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-semibold">
                  30-SECOND INTERACTIVE EXPERIENCE
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Witness how SENTINEL replaces binary blocking with loss-aware decision optimization.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-2.5 py-1 rounded-lg bg-[#141d30] hover:bg-[#1a2742] border border-[#233557] text-xs font-mono text-slate-300 flex items-center gap-1 transition"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause' : 'Auto Play'}</span>
            </button>
            <button
              onClick={handleRestart}
              className="p-1.5 rounded-lg bg-[#141d30] hover:bg-[#1a2742] text-slate-400 hover:text-white transition"
              title="Restart Sentinel Moment"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scenario Switcher Tabs */}
        <div className="px-5 py-2.5 bg-[#070a14] border-b border-[#162035] flex items-center justify-between text-xs font-mono overflow-x-auto gap-2">
          <span className="text-slate-400 text-[11px] whitespace-nowrap">DEMO TARGET:</span>
          <div className="flex items-center gap-2">
            {DEMO_SCENARIOS.map((scen) => (
              <button
                key={scen.id}
                onClick={() => handleScenarioChange(scen.targetTxnId)}
                className={`px-2.5 py-1 rounded text-xs transition whitespace-nowrap ${
                  activeTxn.id === scen.targetTxnId
                    ? 'bg-indigo-600 text-white font-bold'
                    : 'bg-[#0f1629] text-slate-300 hover:text-white border border-[#1d2b45]'
                }`}
              >
                {scen.code.replace('_', ' ')}: {scen.targetTxnId}
              </button>
            ))}
          </div>
        </div>

        {/* Progress Bar & Stage Indicator */}
        <div className="px-5 pt-3 pb-1 bg-[#090d18]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-indigo-400 font-bold">
              STAGE {currentStage} OF 6:
            </span>
            <span className="text-xs font-mono text-slate-400">
              {currentStage === 1 && 'TRANSACTION ARRIVES & SIGNALS INGESTED'}
              {currentStage === 2 && 'MULTI-SIGNAL RISK SCORING'}
              {currentStage === 3 && 'EVIDENCE VERIFICATION & CONTRADICTIONS'}
              {currentStage === 4 && 'FINANCIAL LOSS SIMULATION (A vs B vs C)'}
              {currentStage === 5 && 'LOWEST EXPECTED LOSS DECISION'}
              {currentStage === 6 && 'CONNECTED ENTITY GRAPH CLUSTER RESOLUTION'}
            </span>
          </div>

          <div className="grid grid-cols-6 gap-1.5 h-1.5 w-full bg-[#141c2c] rounded-full overflow-hidden">
            {[1, 2, 3, 4, 5, 6].map((stg) => (
              <div
                key={stg}
                className={`h-full transition-all duration-300 cursor-pointer ${
                  stg <= currentStage ? 'bg-indigo-500' : 'bg-transparent'
                }`}
                onClick={() => {
                  setCurrentStage(stg);
                  setIsPlaying(false);
                }}
              />
            ))}
          </div>
        </div>

        {/* Stage Content Body */}
        <div className="p-6 overflow-y-auto min-h-[340px] flex flex-col justify-center space-y-4">
          {/* STAGE 1: Transaction Arrives */}
          {currentStage === 1 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center justify-between pb-3 border-b border-[#1b253b]">
                <div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">Incoming Telemetry</span>
                  <h3 className="text-lg font-bold text-white font-mono">{activeTxn.id}</h3>
                  <span className="text-xs text-slate-300 font-sans">
                    Customer: <strong>{activeTxn.customerName}</strong> ({activeTxn.customerEmail})
                  </span>
                </div>
                <div className="text-right font-mono">
                  <span className="text-[10px] text-slate-400 block">TRANSACTION AMOUNT</span>
                  <span className="text-xl font-bold text-emerald-400">
                    ₹{activeTxn.amount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                <div className="p-3 rounded-lg bg-[#0d1424] border border-[#1b273d] space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase block">Device Telemetry</span>
                  <span className="text-slate-200 font-bold block truncate">{activeTxn.deviceId}</span>
                  <span className="text-[10px] text-slate-400 block truncate">{activeTxn.deviceModel}</span>
                </div>
                <div className="p-3 rounded-lg bg-[#0d1424] border border-[#1b273d] space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase block">IP Geolocation</span>
                  <span className="text-slate-200 font-bold block">{activeTxn.ipAddress}</span>
                  <span className="text-[10px] text-slate-400 block">
                    {activeTxn.ipLocation?.city}, {activeTxn.ipLocation?.country}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-[#0d1424] border border-[#1b273d] space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase block">Customer History</span>
                  <span className="text-slate-200 font-bold block">
                    {activeTxn.customerTransactionCount} Orders ({activeTxn.customerTenureDays} days)
                  </span>
                  <span className="text-[10px] text-slate-400 block">
                    Avg Order: ₹{activeTxn.averageCustomerAmount?.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* STAGE 2: Explain Risk Score */}
          {currentStage === 2 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center justify-between pb-3 border-b border-[#1b253b]">
                <div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">Multi-Signal Extraction</span>
                  <h3 className="text-base font-bold text-white font-mono">
                    Model Risk Assessment: {activeTxn.riskScore}/100
                  </h3>
                </div>
                <span className={`px-3 py-1 rounded text-xs font-mono font-bold border ${
                  activeTxn.riskScore >= 70
                    ? 'bg-rose-950/60 border-rose-600/50 text-rose-300'
                    : 'bg-amber-950/60 border-amber-600/50 text-amber-300'
                }`}>
                  {activeTxn.riskLevel} RISK
                </span>
              </div>

              <div className="space-y-2">
                <span className="text-[11px] font-mono text-slate-400 uppercase block">
                  Contributing Anomaly Signals ({activeTxn.riskSignals?.length || 0} Flags)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                  {activeTxn.riskSignals?.slice(0, 4).map((sig) => (
                    <div key={sig.id} className="p-2.5 rounded-lg bg-[#0d1424] border border-[#1a2336] flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-400 flex-shrink-0" />
                        <div>
                          <span className="text-white font-medium block">{sig.name}</span>
                          <span className="text-[10px] text-slate-400 block max-w-[240px] truncate">{sig.description}</span>
                        </div>
                      </div>
                      <span className="text-rose-400 font-bold">+{sig.scoreImpact}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STAGE 3: Evidence Verification */}
          {currentStage === 3 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center justify-between pb-2 border-b border-[#1b253b]">
                <div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">Evidence Rebuttal & Balancing</span>
                  <h3 className="text-base font-bold text-white font-mono">
                    Supporting Signals vs. Contradictory Genuine Evidence
                  </h3>
                </div>
                <ProvenanceBadge type="DETERMINISTIC_SIGNAL" customText="Dual-Sided Evidence Matrix" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                {/* Supporting Risk Evidence */}
                <div className="p-3.5 rounded-xl bg-[#140b0b] border border-rose-900/50 space-y-2">
                  <div className="flex items-center gap-1.5 text-rose-400 font-bold">
                    <AlertTriangle className="w-4 h-4" />
                    <span>SUSPICIOUS RISK FACTORS</span>
                  </div>
                  <ul className="space-y-1.5 text-slate-300 text-[11px]">
                    {activeTxn.riskSignals?.slice(0, 3).map((s) => (
                      <li key={s.id} className="flex items-start gap-1.5">
                        <span className="text-rose-400 font-bold">+</span>
                        <span>{s.description}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contradictory Genuine Evidence */}
                <div className="p-3.5 rounded-xl bg-[#0a1612] border border-emerald-900/50 space-y-2">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>GENUINE COUNTER-SIGNALS</span>
                  </div>
                  {activeTxn.genuineSignals && activeTxn.genuineSignals.length > 0 ? (
                    <ul className="space-y-1.5 text-slate-300 text-[11px]">
                      {activeTxn.genuineSignals.map((g) => (
                        <li key={g.id} className="flex items-start gap-1.5">
                          <span className="text-emerald-400 font-bold">-</span>
                          <span>{g.description}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-slate-400 text-[11px] italic">
                      Zero contradictory genuine evidence found.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STAGE 4: Simulate Decision Options */}
          {currentStage === 4 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center justify-between pb-2 border-b border-[#1b253b]">
                <div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">Expected Loss Equation</span>
                  <h3 className="text-base font-bold text-white font-mono">
                    Financial Consequence Simulation: Approve vs. Block vs. Verify
                  </h3>
                </div>
                <ProvenanceBadge type="SIMULATION_ASSUMPTION" customText="Loss Formulation" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                {/* Option A: Approve */}
                <div className="p-3 rounded-xl bg-[#0c1220] border border-[#1c2a44] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 font-bold">OPTION A: APPROVE</span>
                  </div>
                  <div className="text-lg font-bold text-rose-400">
                    {formatINR(decisionLoss.optionApprove.netLoss)}
                  </div>
                  <p className="text-[10px] text-slate-400 font-sans">
                    Zero customer friction, but merchant absorbs chargeback liability if fraudulent.
                  </p>
                </div>

                {/* Option B: Block */}
                <div className="p-3 rounded-xl bg-[#0c1220] border border-[#1c2a44] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 font-bold">OPTION B: BLOCK</span>
                  </div>
                  <div className="text-lg font-bold text-amber-400">
                    {formatINR(decisionLoss.optionBlock.netLoss)}
                  </div>
                  <p className="text-[10px] text-slate-400 font-sans">
                    Eliminates fraud loss, but incurs false-positive customer impact cost if genuine.
                  </p>
                </div>

                {/* Option C: Verify */}
                <div className="p-3 rounded-xl bg-[#0c1220] border border-cyan-500/50 space-y-2 shadow-md shadow-cyan-950/40">
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-300 font-bold">OPTION C: STEP-UP VERIFICATION</span>
                  </div>
                  <div className="text-lg font-bold text-emerald-400">
                    {formatINR(decisionLoss.optionVerify.netLoss)}
                  </div>
                  <p className="text-[10px] text-slate-400 font-sans">
                    For simulated ₹20 unit cost, catches 92% of fraud with only 5% customer drop-off.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* STAGE 5: Optimal Decision Highlight */}
          {currentStage === 5 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/70 via-[#0c1626] to-cyan-950/70 border-2 border-emerald-500/60 shadow-xl space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    <span className="text-xs font-mono font-bold uppercase text-emerald-400 tracking-wider">
                      Optimal Recommendation
                    </span>
                  </div>
                  <span className="text-xs font-mono text-emerald-300 font-bold">
                    Lowest Expected Merchant Loss
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white font-mono">
                      RECOMMENDED ACTION: {decisionLoss.recommendedOption}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 font-sans">
                      {decisionLoss.reasoning}
                    </p>
                  </div>
                  <div className="text-right font-mono hidden sm:block">
                    <span className="text-[10px] text-slate-400 block">EXPECTED SAVINGS</span>
                    <span className="text-base font-bold text-emerald-400">
                      +{formatINR(decisionLoss.expectedSavingsVsNaiveBlock)} vs. Block
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#070b14] border border-[#162136] text-xs font-sans text-slate-300 leading-relaxed">
                <strong>Core SENTINEL Insight:</strong> Traditional systems blindly block on high risk score. SENTINEL computes that step-up verification yields a net financial gain of {formatINR(decisionLoss.expectedSavingsVsNaiveBlock)} by protecting customer lifetime value.
              </div>
            </div>
          )}

          {/* STAGE 6: Network Context */}
          {currentStage === 6 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center justify-between pb-2 border-b border-[#1b253b]">
                <div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">Graph Entity Resolution</span>
                  <h3 className="text-base font-bold text-white font-mono">
                    Suspicious Shared-Entity Relationship Review
                  </h3>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  {activeTxn.clusterId ? `CLUSTER: ${activeTxn.clusterId}` : 'ISOLATED ENTITY'}
                </span>
              </div>

              <div className="p-4 rounded-xl bg-[#0c1224] border border-purple-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Network className="w-4 h-4 text-purple-400" />
                    <span className="text-xs font-mono font-bold text-white">
                      {activeTxn.clusterName || 'Entity Resolution Complete'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 font-sans">
                    {activeTxn.clusterId === 'RING-01'
                      ? 'Graph resolves 4 customer accounts linked to 1 shared synthetic device fingerprint and drop hub in Sector 18 Noida.'
                      : 'No shared entity ties found in demonstration dataset. Transaction is an isolated consumer event.'}
                  </p>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    setActivePage('ring-detection');
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-xs font-semibold text-white transition flex items-center gap-1.5 whitespace-nowrap shadow-md"
                >
                  <span>Review Graph</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-[#1b253b] bg-[#0c1222] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-400">
              Stage {currentStage} of 6
            </span>
          </div>

          <div className="flex items-center gap-2">
            {currentStage > 1 && (
              <button
                onClick={() => {
                  setCurrentStage((prev) => prev - 1);
                  setIsPlaying(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#141d30] hover:bg-[#1b2842] border border-[#233557] text-xs font-mono text-slate-300 transition"
              >
                Back
              </button>
            )}

            {currentStage < 6 ? (
              <button
                onClick={() => {
                  setCurrentStage((prev) => prev + 1);
                  setIsPlaying(false);
                }}
                className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition flex items-center gap-1"
              >
                <span>Next Stage</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={onClose}
                className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition"
              >
                Complete Experience
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
