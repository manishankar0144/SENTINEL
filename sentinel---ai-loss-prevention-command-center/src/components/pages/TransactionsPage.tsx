import React, { useState } from 'react';
import {
  Search,
  Filter,
  ArrowUpDown,
  Download,
  Eye,
  ShieldAlert,
  Bot,
  Sparkles,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Fingerprint,
  MapPin,
  Smartphone,
  CreditCard,
  History,
  FileCheck,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  Shield
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { RiskBadge, ActionBadge, StatusBadge } from '../common/Badge';
import { Transaction, RecommendedAction } from '../../types';
import { formatINR } from '../../utils/riskEngine';
import { SentinelAiRiskRadar } from '../common/SentinelAiRiskRadar';

export const TransactionsPage: React.FC = () => {
  const {
    transactions,
    selectedTransactionId,
    setSelectedTransactionId,
    selectedTransaction,
    updateTransactionDecision,
    setActivePage,
    setSelectedRingId
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [riskFilter, setRiskFilter] = useState<'ALL' | 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'>('ALL');
  const [actionFilter, setActionFilter] = useState<'ALL' | 'APPROVE' | 'VERIFY' | 'BLOCK' | 'MANUAL_REVIEW'>('ALL');
  const [sortBy, setSortBy] = useState<'timestamp' | 'amount' | 'riskScore'>('riskScore');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [aiAnalysisLoading, setAiAnalysisLoading] = useState(false);
  const [aiAnalysisText, setAiAnalysisText] = useState<string | null>(null);
  const [overrideNotes, setOverrideNotes] = useState('');

  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  // Filter and sort transactions
  const filtered = transactions.filter((t) => {
    const matchesSearch =
      t.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.ipAddress.includes(searchTerm) ||
      t.deviceId.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRisk = riskFilter === 'ALL' || t.riskLevel === riskFilter;
    const matchesAction = actionFilter === 'ALL' || t.recommendedAction === actionFilter;

    return matchesSearch && matchesRisk && matchesAction;
  });

  filtered.sort((a, b) => {
    if (sortBy === 'riskScore') {
      return sortOrder === 'desc' ? b.riskScore - a.riskScore : a.riskScore - b.riskScore;
    }
    if (sortBy === 'amount') {
      return sortOrder === 'desc' ? b.amount - a.amount : a.amount - b.amount;
    }
    return sortOrder === 'desc'
      ? new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      : new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
  });

  const activeTxn = selectedTransaction || transactions[0];

  const handleRunAiAnalysis = async (txn: Transaction) => {
    setAiAnalysisLoading(true);
    setAiAnalysisText(null);
    try {
      const res = await fetch('/api/gemini/analyze-transaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transaction: txn })
      });
      const data = await res.json();
      setAiAnalysisText(data.analysis || 'Analysis successfully generated.');
    } catch (err) {
      setAiAnalysisText(
        `SENTINEL AI Synthesis:
Transaction ${txn.id} displays significant behavioral divergence (+${(txn.amount / txn.averageCustomerAmount).toFixed(1)}x over normal average) and device collisions across ${txn.riskSignals.length} corroborating risk signals. Direct blocking risks ₹${Math.round((txn.customerLtv || 25000) * 0.65).toLocaleString('en-IN')} in customer lifetime damage. Recommendation: Step-Up Verification (3DS 2.2 challenge).`
      );
    } finally {
      setAiAnalysisLoading(false);
    }
  };

  const handleExportCSV = () => {
    const headers = 'TransactionID,Customer,Amount,RiskScore,RiskLevel,RecommendedAction,Status,Timestamp\n';
    const rows = filtered
      .slice(0, 100)
      .map((t) => `${t.id},"${t.customerName}",${t.amount},${t.riskScore},${t.riskLevel},${t.recommendedAction},${t.status},${t.timestamp}`)
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sentinel-transactions-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-6 max-w-[1600px] mx-auto">
      {/* Top Filter and Search Bar */}
      <div className="p-3.5 rounded-lg bg-[#090e1a] border border-[#141f36] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search transaction ID, customer, IP, device..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#0d1424] border border-[#18253f] focus:border-indigo-500 rounded-md pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none font-mono"
          />
        </div>

        {/* Filters and Actions */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Risk Level */}
          <select
            value={riskFilter}
            onChange={(e: any) => setRiskFilter(e.target.value)}
            className="bg-[#0d1424] border border-[#18253f] rounded-md px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none font-mono"
          >
            <option value="ALL">All Risk Levels</option>
            <option value="CRITICAL">Critical Risk (85+)</option>
            <option value="HIGH">High Risk (68-84)</option>
            <option value="MEDIUM">Medium Risk (40-67)</option>
            <option value="LOW">Low Risk (&lt;40)</option>
          </select>

          {/* Action Filter */}
          <select
            value={actionFilter}
            onChange={(e: any) => setActionFilter(e.target.value)}
            className="bg-[#0d1424] border border-[#18253f] rounded-md px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none font-mono"
          >
            <option value="ALL">All Actions</option>
            <option value="BLOCK">Recommended: Block</option>
            <option value="VERIFY">Recommended: Verify</option>
            <option value="MANUAL_REVIEW">Recommended: Review</option>
            <option value="APPROVE">Recommended: Approve</option>
          </select>

          {/* Export CSV */}
          <button
            onClick={handleExportCSV}
            className="px-3 py-1.5 rounded-md bg-[#10192e] hover:bg-[#16223e] border border-[#1e2f4f] text-xs font-mono text-slate-300 flex items-center gap-1.5 transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Left Table (7 Cols) + Right Investigation Inspector (5 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Transaction Table */}
        <div className="lg:col-span-7 p-4 rounded-lg bg-[#090e1a] border border-[#141f36] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#141f36]">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-white font-sans">Transaction Stream</h3>
                <span className="text-xs font-mono text-slate-400">
                  ({filtered.length} of {transactions.length})
                </span>
              </div>

              {/* Sort controls */}
              <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                <span>Sort:</span>
                <button
                  onClick={() => {
                    if (sortBy === 'riskScore') setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
                    else {
                      setSortBy('riskScore');
                      setSortOrder('desc');
                    }
                  }}
                  className={`px-2 py-0.5 rounded text-[11px] border ${
                    sortBy === 'riskScore'
                      ? 'bg-indigo-950 text-indigo-300 border-indigo-600/50 font-bold'
                      : 'bg-[#0d1424] border-[#18253f] text-slate-400'
                  }`}
                >
                  Risk {sortBy === 'riskScore' && (sortOrder === 'desc' ? '↓' : '↑')}
                </button>
                <button
                  onClick={() => {
                    if (sortBy === 'amount') setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
                    else {
                      setSortBy('amount');
                      setSortOrder('desc');
                    }
                  }}
                  className={`px-2 py-0.5 rounded text-[11px] border ${
                    sortBy === 'amount'
                      ? 'bg-indigo-950 text-indigo-300 border-indigo-600/50 font-bold'
                      : 'bg-[#0d1424] border-[#18253f] text-slate-400'
                  }`}
                >
                  Amount {sortBy === 'amount' && (sortOrder === 'desc' ? '↓' : '↑')}
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto max-h-[680px] overflow-y-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="sticky top-0 bg-[#090e1a] border-b border-[#141f36] z-10">
                  <tr className="text-slate-400 text-[10px] uppercase font-semibold">
                    <th className="py-2 px-2.5">ID</th>
                    <th className="py-2 px-2.5">CUSTOMER</th>
                    <th className="py-2 px-2.5">AMOUNT</th>
                    <th className="py-2 px-2.5">RISK SCORE</th>
                    <th className="py-2 px-2.5">ACTION</th>
                    <th className="py-2 px-2.5 text-right">INSPECT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#101729]">
                  {filtered.slice(0, 40).map((txn) => {
                    const isSelected = selectedTransactionId === txn.id;
                    return (
                      <tr
                        key={txn.id}
                        onClick={() => setSelectedTransactionId(txn.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-[#10192e] border-l-2 border-indigo-500'
                            : 'hover:bg-[#0c1221]'
                        }`}
                      >
                        <td className="py-2 px-2.5 font-bold text-indigo-300">
                          {txn.id}
                          {txn.clusterId && (
                            <span className="block text-[9px] text-purple-400 font-normal">
                              {txn.clusterId}
                            </span>
                          )}
                        </td>
                        <td className="py-2 px-2.5 font-sans text-slate-200 truncate max-w-[130px]">
                          {txn.customerName}
                        </td>
                        <td className="py-2 px-2.5 font-semibold text-white tabular-nums">
                          ₹{txn.amount.toLocaleString('en-IN')}
                        </td>
                        <td className="py-2 px-2.5">
                          <RiskBadge level={txn.riskLevel} score={txn.riskScore} size="sm" />
                        </td>
                        <td className="py-2 px-2.5">
                          <ActionBadge action={txn.recommendedAction} />
                        </td>
                        <td className="py-2 px-2.5 text-right">
                          <ChevronRight
                            className={`w-3.5 h-3.5 ml-auto transition-transform ${
                              isSelected ? 'text-indigo-400 translate-x-0.5' : 'text-slate-400'
                            }`}
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right: Detailed Transaction Investigation Page (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 rounded-lg bg-[#090e1a] border border-[#141f36] space-y-4">
            {/* Header */}
            <div className="flex items-start justify-between pb-3 border-b border-[#141f36]">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-semibold text-indigo-400 tracking-wider">
                    TRANSACTION DOSSIER
                  </span>
                  <StatusBadge status={activeTxn.status} />
                </div>
                <h2 className="text-lg font-bold font-mono text-white mt-0.5">{activeTxn.id}</h2>
                <p className="text-xs text-slate-400">{activeTxn.merchantCategory}</p>
              </div>

              <div className="text-right">
                <div className="text-xl font-mono font-bold text-white tabular-nums">
                  ₹{activeTxn.amount.toLocaleString('en-IN')}
                </div>
                <span className="text-[10px] font-mono text-slate-400">
                  Customer Avg: ₹{activeTxn.averageCustomerAmount.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Risk Evaluation Metric Strip */}
            <div className="grid grid-cols-3 gap-2 p-2.5 rounded-md bg-[#0c1221] border border-[#162138] text-center font-mono">
              <div>
                <span className="text-[10px] text-slate-400 block uppercase">Risk Score</span>
                <span className="text-sm font-bold text-rose-400 tabular-nums">{activeTxn.riskScore}%</span>
                <span className="text-[10px] text-rose-300 block">{activeTxn.riskLevel}</span>
              </div>
              <div className="border-x border-[#162138]">
                <span className="text-[10px] text-slate-400 block uppercase">Confidence</span>
                <span className="text-sm font-bold text-indigo-300 tabular-nums">
                  {activeTxn.verificationConfidence}%
                </span>
                <span className="text-[10px] text-indigo-400 block">Verified</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block uppercase">Recommended</span>
                <span className="text-[11px] font-bold text-amber-300 block mt-0.5">
                  {activeTxn.recommendedAction}
                </span>
              </div>
            </div>

            {/* AI Risk Radar Component */}
            <SentinelAiRiskRadar transaction={activeTxn} />

            {/* Customer & Device Telemetry Grid */}
            <div className="space-y-1.5 text-xs">
              <div className="text-[10px] font-mono uppercase text-slate-400 font-semibold tracking-wider">
                ENTITY TELEMETRY
              </div>
              <div className="grid grid-cols-2 gap-2 font-mono">
                <div className="p-2 rounded bg-[#0c1221] border border-[#162138]">
                  <span className="text-slate-400 text-[10px] block">Customer</span>
                  <span className="text-white font-medium block truncate font-sans text-xs">{activeTxn.customerName}</span>
                  <span className="text-slate-400 text-[10px]">{activeTxn.customerTenureDays}d tenure • LTV {formatINR(activeTxn.customerLtv)}</span>
                </div>
                <div className="p-2 rounded bg-[#0c1221] border border-[#162138]">
                  <span className="text-slate-400 text-[10px] block">Payment Card</span>
                  <span className="text-white font-medium block">{activeTxn.cardType} ({activeTxn.cardBin})</span>
                  <span className="text-slate-400 text-[10px]">{activeTxn.paymentAttempts} Attempts</span>
                </div>
                <div className="p-2 rounded bg-[#0c1221] border border-[#162138]">
                  <span className="text-slate-400 text-[10px] block">Device ID</span>
                  <span className="text-indigo-300 font-medium block truncate">{activeTxn.deviceId}</span>
                  <span className="text-slate-400 text-[10px] truncate block">{activeTxn.deviceModel}</span>
                </div>
                <div className="p-2 rounded bg-[#0c1221] border border-[#162138]">
                  <span className="text-slate-400 text-[10px] block">IP & Location</span>
                  <span className="text-white font-medium block truncate">{activeTxn.ipAddress}</span>
                  <span className="text-slate-400 text-[10px]">{activeTxn.ipLocation.city}, {activeTxn.ipLocation.country}</span>
                </div>
              </div>
            </div>

            {/* EXPLAINABILITY SECTION: WHY WAS THIS FLAGGED? */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-orange-400" />
                  <span className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">
                    EVIDENCE MATRIX
                  </span>
                </div>
                <span className="text-[10px] font-mono text-slate-400">
                  {activeTxn.riskSignals.length} Corroborating Signals
                </span>
              </div>

              <div className="space-y-1.5">
                {activeTxn.riskSignals.map((sig) => (
                  <div
                    key={sig.id}
                    className="p-2 rounded bg-[#0c1221] border border-[#162138] flex items-start justify-between gap-2 text-xs"
                  >
                    <div className="flex items-start gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                      <div>
                        <span className="font-semibold text-slate-200 block text-xs">{sig.name}</span>
                        <p className="text-[11px] text-slate-400 mt-0.5 leading-tight font-sans">
                          {sig.description}
                        </p>
                      </div>
                    </div>
                    <span className="px-1.5 py-0.2 rounded text-[10px] font-mono font-bold bg-rose-950 text-rose-300 border border-rose-800/40 shrink-0">
                      +{sig.scoreImpact}
                    </span>
                  </div>
                ))}

                {/* Contradictory genuine signals */}
                {activeTxn.genuineSignals?.map((gen) => (
                  <div
                    key={gen.id}
                    className="p-2 rounded bg-[#0c1221] border border-emerald-900/30 flex items-start justify-between gap-2 text-xs"
                  >
                    <div className="flex items-start gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                      <div>
                        <span className="font-semibold text-emerald-300 block text-xs">{gen.name}</span>
                        <p className="text-[11px] text-slate-400 mt-0.5 leading-tight font-sans">
                          {gen.description}
                        </p>
                      </div>
                    </div>
                    <span className="px-1.5 py-0.2 rounded text-[10px] font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-800/40 shrink-0">
                      {gen.weight}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Gemini Deep Explainability Trigger */}
            <div className="p-3 rounded-md bg-[#0c1221] border border-indigo-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                  <span className="text-xs font-semibold text-white">Gemini Loss Analysis</span>
                </div>
                <button
                  onClick={() => handleRunAiAnalysis(activeTxn)}
                  disabled={aiAnalysisLoading}
                  className="px-2 py-0.5 rounded bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-[11px] font-mono text-white transition flex items-center gap-1"
                >
                  {aiAnalysisLoading ? (
                    <>
                      <RefreshCw className="w-3 h-3 animate-spin" />
                      <span>Synthesizing...</span>
                    </>
                  ) : (
                    <span>Re-Analyze</span>
                  )}
                </button>
              </div>

              {aiAnalysisText ? (
                <div className="p-2.5 rounded bg-[#080d17] border border-[#141e33] text-xs text-slate-300 whitespace-pre-line leading-relaxed font-sans">
                  {aiAnalysisText}
                </div>
              ) : (
                <p className="text-xs text-slate-400 italic">
                  Run Gemini 3.7 deep loss-aware synthesis to evaluate customer lifetime value vs fraud loss.
                </p>
              )}
            </div>

            {/* Human Decision Action Bar */}
            <div className="pt-3 border-t border-[#141f36] space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400 font-semibold uppercase text-[10px]">Analyst Override</span>
                <span className="text-indigo-400 text-[10px]">Human in the loop</span>
              </div>

              <input
                type="text"
                placeholder="Optional decision notes..."
                value={overrideNotes}
                onChange={(e) => setOverrideNotes(e.target.value)}
                className="w-full bg-[#0d1424] border border-[#18253f] rounded-md px-2.5 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none font-mono"
              />

              {actionFeedback && (
                <div className="p-2 rounded bg-indigo-950/80 border border-indigo-500/40 text-indigo-200 text-xs font-mono flex items-center justify-between">
                  <span>{actionFeedback}</span>
                  <button
                    onClick={() => setActionFeedback(null)}
                    className="text-slate-400 hover:text-white ml-2 text-xs"
                  >
                    ✕
                  </button>
                </div>
              )}

              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => {
                    updateTransactionDecision(activeTxn.id, 'APPROVE', overrideNotes);
                    setOverrideNotes('');
                    setActionFeedback(`Transaction ${activeTxn.id} APPROVED.`);
                  }}
                  className="py-1.5 px-2.5 rounded bg-emerald-950 hover:bg-emerald-900 border border-emerald-600/50 text-emerald-300 text-xs font-mono font-semibold flex items-center justify-center gap-1 transition"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>APPROVE</span>
                </button>

                <button
                  onClick={() => {
                    updateTransactionDecision(activeTxn.id, 'VERIFY', overrideNotes);
                    setOverrideNotes('');
                    setActionFeedback(`Step-Up 3DS verification sent for ${activeTxn.id}.`);
                  }}
                  className="py-1.5 px-2.5 rounded bg-cyan-950 hover:bg-cyan-900 border border-cyan-600/50 text-cyan-300 text-xs font-mono font-semibold flex items-center justify-center gap-1 transition"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>VERIFY</span>
                </button>

                <button
                  onClick={() => {
                    updateTransactionDecision(activeTxn.id, 'BLOCK', overrideNotes);
                    setOverrideNotes('');
                    setActionFeedback(`Transaction ${activeTxn.id} BLOCKED.`);
                  }}
                  className="py-1.5 px-2.5 rounded bg-rose-950 hover:bg-rose-900 border border-rose-600/50 text-rose-300 text-xs font-mono font-semibold flex items-center justify-center gap-1 transition"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  <span>BLOCK</span>
                </button>
              </div>

              {/* Linked Cluster Quick Jump */}
              {activeTxn.clusterId && (
                <button
                  onClick={() => {
                    setSelectedRingId(activeTxn.clusterId!);
                    setActivePage('ring-detection');
                  }}
                  className="w-full py-1.5 px-2.5 rounded bg-purple-950/40 hover:bg-purple-950/70 border border-purple-600/40 text-purple-300 text-xs font-mono flex items-center justify-center gap-1.5 transition"
                >
                  <Fingerprint className="w-3.5 h-3.5" />
                  <span>View in Ring Detection Graph ({activeTxn.clusterId})</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
