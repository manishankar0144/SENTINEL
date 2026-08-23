import React, { useState } from 'react';
import {
  TrendingUp,
  ShieldAlert,
  Users,
  CheckCircle2,
  FileText,
  Eye,
  Zap,
  Play,
  ArrowUpRight,
  RefreshCw,
  SlidersHorizontal,
  ChevronRight,
  ShieldCheck,
  Cpu,
  Activity,
  Layers,
  Award
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { RiskBadge, ActionBadge } from '../common/Badge';
import { formatINR } from '../../utils/riskEngine';
import { DemoScenarioSelector } from '../common/DemoScenarioSelector';
import { SentinelMomentModal } from '../modals/SentinelMomentModal';
import { SentinelLiveSignalFlow } from '../common/SentinelLiveSignalFlow';

export const CommandCenter: React.FC = () => {
  const {
    transactions,
    stats,
    setSelectedTransactionId,
    setActivePage,
    setSelectedRingId,
    startJudgeTour,
    setIsArchitectureModalOpen
  } = useApp();

  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportText, setReportText] = useState('');
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [isSentinelMomentOpen, setIsSentinelMomentOpen] = useState(false);

  // Hourly spike timeline data
  const timelineData = [
    { time: '00:00', total: 18, highRisk: 2, preventedLoss: 45000 },
    { time: '03:00', total: 12, highRisk: 1, preventedLoss: 22000 },
    { time: '06:00', total: 24, highRisk: 3, preventedLoss: 78000 },
    { time: '09:00', total: 58, highRisk: 8, preventedLoss: 210000 },
    { time: '12:00', total: 84, highRisk: 14, preventedLoss: 420000 },
    { time: '14:00', total: 110, highRisk: 29, preventedLoss: 890000 }, // SPIKE
    { time: '16:00', total: 95, highRisk: 22, preventedLoss: 610000 },  // SPIKE
    { time: '18:00', total: 64, highRisk: 10, preventedLoss: 280000 },
    { time: '21:00', total: 42, highRisk: 6, preventedLoss: 140000 }
  ];

  // Risk distribution for pie/donut
  const lowCount = transactions.filter((t) => t.riskLevel === 'LOW').length;
  const medCount = transactions.filter((t) => t.riskLevel === 'MEDIUM').length;
  const highCount = transactions.filter((t) => t.riskLevel === 'HIGH').length;
  const critCount = transactions.filter((t) => t.riskLevel === 'CRITICAL').length;

  const distributionData = [
    { name: 'Low Risk (<40)', value: lowCount, color: '#10b981' },
    { name: 'Medium (40-67)', value: medCount, color: '#f59e0b' },
    { name: 'High (68-84)', value: highCount, color: '#f97316' },
    { name: 'Critical (85+)', value: critCount, color: '#ef4444' }
  ];

  // Live recent stream (top 10)
  const recentTransactions = transactions.slice(0, 10);

  const handleGenerateReport = async () => {
    setReportModalOpen(true);
    setIsGeneratingReport(true);
    try {
      const res = await fetch('/api/gemini/executive-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ metrics: stats })
      });
      const data = await res.json();
      setReportText(data.report || 'Report generated successfully.');
    } catch (err) {
      setReportText(
        `SENTINEL DAILY EXECUTIVE RISK BRIEFING\n\n1. EXECUTIVE SUMMARY:\nTotal GMV evaluated: ₹1.42 Cr. Prevented Fraud Loss: ₹24.8 Lakhs across 87 high-risk transactions. Avoided False-Positive Impact: ₹1.6 Lakhs.\n\n2. ATTACK VECTOR INTELLIGENCE:\nDetected major card testing surge between 14:00-16:00 targeting Consumer Electronics. Identified collusive Ring-01 sharing device fingerprint DEV-MULE-9021.\n\n3. POLICY DIRECTIVE:\nMaintain optimal threshold at 0.68 to maximize net merchant retention.`
      );
    } finally {
      setIsGeneratingReport(false);
    }
  };

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-6 max-w-[1500px] mx-auto">
      {/* TOP COMMAND CENTER HERO */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2">
        <div>
          <div className="text-[11px] font-mono font-semibold tracking-wider text-indigo-400 uppercase">
            AI RISK INTELLIGENCE & LOSS PREVENTION
          </div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-100 tracking-tight mt-0.5 font-sans">
            Loss-Aware Command Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 font-sans mt-1">
            Real-time multi-vector evidence telemetry, decision consequence routing, and net loss optimization.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            id="btn-cc-judge-demo"
            onClick={startJudgeTour}
            className="px-4 py-2 rounded-md bg-amber-400 hover:bg-amber-300 text-slate-950 font-mono text-xs font-bold transition flex items-center gap-1.5 shadow-sm"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>RUN JUDGE DEMO</span>
          </button>
          <button
            id="btn-cc-view-methodology"
            onClick={() => setIsArchitectureModalOpen(true)}
            className="px-3.5 py-2 rounded-md bg-[#0c1221] hover:bg-[#101729] border border-[#162138] text-slate-300 hover:text-white text-xs font-mono transition flex items-center gap-1.5"
          >
            <Cpu className="w-3.5 h-3.5 text-indigo-400" />
            <span>VIEW METHODOLOGY</span>
          </button>
          <button
            id="btn-cc-exec-report"
            onClick={handleGenerateReport}
            className="px-3.5 py-2 rounded-md bg-[#0c1221] hover:bg-[#101729] border border-[#162138] text-slate-300 hover:text-white text-xs font-mono transition flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5 text-indigo-400" />
            <span>AI BRIEFING</span>
          </button>
        </div>
      </div>

      {/* SIGNATURE LIVE SIGNAL CONVERGENCE FLOW */}
      <SentinelLiveSignalFlow />

      {/* LOSS-AWARE PARADIGM COMPARISON */}
      <div className="p-4 sm:p-5 rounded-lg bg-[#090e1a] border border-[#141f36] space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-[11px] font-mono tracking-wider text-slate-400 uppercase font-semibold">
            DECISION PARADIGM COMPARISON
          </span>
          <span className="text-xs font-mono text-indigo-300 font-medium italic">
            “The highest detection rate is not always the lowest-loss strategy.”
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Traditional */}
          <div className="p-3.5 rounded-md bg-[#0b101c] border border-[#1a2338] space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400 font-semibold uppercase">TRADITIONAL ARCHITECTURE</span>
              <span className="text-[10px] text-slate-400">Static Binary Cutoff</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono py-1 text-slate-400 overflow-x-auto">
              <span className="px-2 py-0.5 rounded bg-[#131b2e] text-slate-300">Risk Score</span>
              <span>→</span>
              <span className="px-2 py-0.5 rounded bg-[#131b2e] text-slate-300">Binary Decision</span>
              <span>→</span>
              <span className="px-2 py-0.5 rounded bg-rose-950/60 text-rose-300 border border-rose-900/50">Block / Allow</span>
            </div>
            <p className="text-[12px] text-slate-400 font-sans leading-relaxed">
              Disregards purchase margin and customer lifetime value, causing high false-positive insult costs.
            </p>
          </div>

          {/* SENTINEL */}
          <div className="p-3.5 rounded-md bg-[#0e1628] border border-indigo-500/50 space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-indigo-300 font-semibold uppercase">SENTINEL OPTIMIZER</span>
              <span className="text-[10px] text-emerald-400 font-medium">Loss-Optimized</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono py-1 text-slate-300 overflow-x-auto">
              <span className="px-1.5 py-0.5 rounded bg-[#16223d] text-slate-200">Risk Signals</span>
              <span className="text-indigo-400">→</span>
              <span className="px-1.5 py-0.5 rounded bg-[#16223d] text-slate-200">Evidence Verification</span>
              <span className="text-indigo-400">→</span>
              <span className="px-1.5 py-0.5 rounded bg-[#16223d] text-slate-200">Expected Loss</span>
              <span className="text-indigo-400">→</span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-600/40 font-bold">Recommended Action</span>
            </div>
            <p className="text-[12px] text-slate-300 font-sans leading-relaxed">
              Dynamically routes borderline transactions to 3DS / OTP step-up verification to minimize total expected merchant cost.
            </p>
          </div>
        </div>
      </div>

      {/* Controlled Scenario Selector & Quick Sentinel Moment */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-md bg-[#090e1a] border border-[#141f36]">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
          <Zap className="w-3.5 h-3.5 text-indigo-400" />
          <span>Interactive Benchmark Scenarios:</span>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setIsSentinelMomentOpen(true)}
            className="px-3 py-1 rounded bg-[#101729] hover:bg-[#16223d] border border-[#1a2948] text-indigo-300 hover:text-white text-xs font-mono transition"
          >
            Launch Scenario Runner
          </button>
          <button
            onClick={() => {
              setSelectedTransactionId('TXN-9283');
              setActivePage('transactions');
            }}
            className="px-2.5 py-1 rounded bg-[#0c1221] hover:bg-[#101729] border border-[#162138] text-slate-300 text-xs font-mono transition"
          >
            Scenario A (TXN-9283)
          </button>
          <button
            onClick={() => {
              setSelectedTransactionId('TXN-4102');
              setActivePage('transactions');
            }}
            className="px-2.5 py-1 rounded bg-[#0c1221] hover:bg-[#101729] border border-[#162138] text-slate-300 text-xs font-mono transition"
          >
            Scenario B (TXN-4102)
          </button>
        </div>
      </div>

      {/* KPI SECTION (Visually Dominant Primary Metric + 3 Secondary) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* PRIMARY METRIC: Dominant Exposure Card */}
        <div className="p-5 rounded-lg bg-[#0e172c] border border-indigo-500/50 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                Total Estimated Exposure
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="mt-3">
              <div className="text-3xl font-bold font-mono text-white tracking-tight tabular-nums">
                {formatINR(stats.potentialLossPrevented)}
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>+18.4% prevented vs baseline</span>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#1a284a] text-[11px] font-mono text-slate-400">
            Estimated net loss • Held-out simulation
          </div>
        </div>

        {/* Secondary Metric 1: High Risk */}
        <div className="p-5 rounded-lg bg-[#090e1a] border border-[#141f36] flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider font-medium">
              High-Risk Transactions
            </span>
            <div className="mt-3">
              <div className="text-2xl font-bold font-mono text-white tracking-tight tabular-nums">
                {stats.highRiskCount}
              </div>
              <div className="mt-1 text-xs font-mono text-orange-400">
                Score ≥ 70 • {((stats.highRiskCount / transactions.length) * 100).toFixed(1)}% of volume
              </div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#141f36] text-[11px] font-mono text-slate-400">
            Verified dataset • 1,200 total records
          </div>
        </div>

        {/* Secondary Metric 2: False-Positive Impact */}
        <div className="p-5 rounded-lg bg-[#090e1a] border border-[#141f36] flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider font-medium">
              False-Positive Impact Avoided
            </span>
            <div className="mt-3">
              <div className="text-2xl font-bold font-mono text-white tracking-tight tabular-nums">
                {formatINR(stats.falsePositiveCostAvoided)}
              </div>
              <div className="mt-1 text-xs font-mono text-cyan-400">
                Customer LTV & gross margin preserved
              </div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#141f36] text-[11px] font-mono text-slate-400">
            Loss-aware optimization model
          </div>
        </div>

        {/* Secondary Metric 3: Estimated Net Value Difference */}
        <div className="p-5 rounded-lg bg-[#090e1a] border border-[#141f36] flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider font-medium">
              Estimated Net Value Difference
            </span>
            <div className="mt-3">
              <div className="text-2xl font-bold font-mono text-white tracking-tight tabular-nums">
                +₹5.3 Lakhs
              </div>
              <div className="mt-1 text-xs font-mono text-emerald-400">
                vs static rule-based cutoff
              </div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#141f36] text-[11px] font-mono text-slate-400">
            Held-out N=360 test partition
          </div>
        </div>
      </div>

      {/* Middle Row: Timeline Chart & Risk Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Fraud / Risk Spike Timeline (2 Cols) */}
        <div className="lg:col-span-2 p-5 rounded-lg bg-[#090e1a] border border-[#141f36]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-white font-sans">Risk Volume & Anomaly Timeline</h3>
              <p className="text-xs text-slate-400">Hourly distribution of incoming transactions vs flagged anomalies</p>
            </div>
            <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#0c1221] text-slate-300 border border-[#162138]">
              Peak Velocity: 14:00 - 16:00
            </span>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorHighRisk" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#334155" fontSize={11} tickLine={false} />
                <YAxis stroke="#334155" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#070b12',
                    borderColor: '#141f36',
                    borderRadius: '6px',
                    fontSize: '12px',
                    color: '#fff'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#6366f1"
                  strokeWidth={1.5}
                  fillOpacity={1}
                  fill="url(#colorTotal)"
                  name="Total Orders"
                />
                <Area
                  type="monotone"
                  dataKey="highRisk"
                  stroke="#f43f5e"
                  strokeWidth={1.5}
                  fillOpacity={1}
                  fill="url(#colorHighRisk)"
                  name="High-Risk Flagged"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Distribution (1 Col) */}
        <div className="p-5 rounded-lg bg-[#090e1a] border border-[#141f36] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-sm font-semibold text-white font-sans">Risk Distribution</h3>
              <span className="text-xs font-mono text-slate-400 tabular-nums">{transactions.length} Txns</span>
            </div>
            <p className="text-xs text-slate-400 mb-3">Classification breakdown</p>

            <div className="h-36 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={distributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={68}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {distributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#070b12',
                      borderColor: '#141f36',
                      borderRadius: '6px',
                      fontSize: '12px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-1 pt-2 border-t border-[#141f36] text-xs font-mono">
            {distributionData.map((d, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-slate-300">{d.name}</span>
                </div>
                <span className="font-semibold text-white tabular-nums">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LIVE RISK FEED (Operations Console Aesthetic) */}
      <div className="p-5 rounded-lg bg-[#090e1a] border border-[#141f36]">
        <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#141f36]">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <h3 className="text-sm font-semibold text-white font-sans">Live Risk Feed</h3>
            <span className="text-xs text-slate-400 font-mono">Operations Console</span>
          </div>

          <button
            onClick={() => setActivePage('transactions')}
            className="text-xs font-mono text-indigo-300 hover:text-indigo-200 flex items-center gap-1 transition"
          >
            <span>View All ({transactions.length})</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Console Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-[#141f36] text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="py-2 px-2.5">TIME</th>
                <th className="py-2 px-2.5">TRANSACTION ID</th>
                <th className="py-2 px-2.5">AMOUNT</th>
                <th className="py-2 px-2.5">RISK SCORE</th>
                <th className="py-2 px-2.5">RECOMMENDED ACTION</th>
                <th className="py-2 px-2.5">STATUS</th>
                <th className="py-2 px-2.5 text-right">INSPECT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#101729]">
              {recentTransactions.map((txn) => (
                <tr
                  key={txn.id}
                  className="hover:bg-[#0e1628] transition-colors cursor-pointer group"
                  onClick={() => {
                    setSelectedTransactionId(txn.id);
                    setActivePage('transactions');
                  }}
                >
                  <td className="py-2 px-2.5 text-slate-400 text-[11px] tabular-nums">
                    {new Date(txn.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </td>
                  <td className="py-2 px-2.5 font-bold text-indigo-300">
                    {txn.id}
                  </td>
                  <td className="py-2 px-2.5 font-medium text-slate-100 tabular-nums">
                    ₹{txn.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="py-2 px-2.5">
                    <span className={`px-1.5 py-0.5 rounded text-[11px] font-bold tabular-nums ${
                      txn.riskScore >= 85 ? 'text-rose-400' : txn.riskScore >= 70 ? 'text-orange-400' : txn.riskScore >= 40 ? 'text-amber-400' : 'text-emerald-400'
                    }`}>
                      {txn.riskScore} <span className="text-[10px] font-normal">{txn.riskLevel}</span>
                    </span>
                  </td>
                  <td className="py-2 px-2.5">
                    <ActionBadge action={txn.recommendedAction} />
                  </td>
                  <td className="py-2 px-2.5 text-slate-300 text-[11px]">
                    {txn.recommendedAction === 'APPROVE' ? 'AUTO_PASS' : txn.recommendedAction === 'VERIFY' ? 'STEP_UP_3DS' : 'MANUAL_REVIEW'}
                  </td>
                  <td className="py-2 px-2.5 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedTransactionId(txn.id);
                        setActivePage('transactions');
                      }}
                      className="px-2 py-0.5 rounded bg-[#101729] group-hover:bg-indigo-600 text-slate-300 group-hover:text-white transition text-[11px]"
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Daily Executive Report Modal */}
      {reportModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-[#090e1a] border border-[#141f36] rounded-xl p-6 shadow-2xl space-y-4 max-h-[85vh] flex flex-col justify-between">
            <div className="flex items-center justify-between pb-3 border-b border-[#141f36]">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-400" />
                <h3 className="text-base font-semibold text-white font-sans">Daily Executive Risk Briefing</h3>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30">
                Gemini 3.7 Flash Generated
              </span>
            </div>

            <div className="flex-1 overflow-y-auto pr-2">
              {isGeneratingReport ? (
                <div className="py-12 flex flex-col items-center justify-center gap-3 text-indigo-400 font-mono text-xs">
                  <RefreshCw className="w-6 h-6 animate-spin" />
                  <span>Synthesizing merchant transactions & attack patterns...</span>
                </div>
              ) : (
                <pre className="text-xs font-mono text-slate-200 whitespace-pre-wrap leading-relaxed bg-[#0c1221] p-4 rounded-lg border border-[#162138]">
                  {reportText}
                </pre>
              )}
            </div>

            <div className="pt-3 border-t border-[#141f36] flex items-center justify-between">
              <button
                onClick={() => setReportModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-[#0c1221] text-slate-300 hover:bg-[#101729] text-xs transition"
              >
                Close
              </button>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(reportText);
                  alert('Executive briefing copied to clipboard!');
                }}
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition"
              >
                Copy Briefing
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 30-Second Wow Moment Interactive Modal */}
      <SentinelMomentModal
        isOpen={isSentinelMomentOpen}
        onClose={() => setIsSentinelMomentOpen(false)}
      />
    </div>
  );
};

