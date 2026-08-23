import React, { useState } from 'react';
import {
  Scale,
  FileText,
  Sparkles,
  Send,
  CheckCircle2,
  Clock,
  AlertCircle,
  Copy,
  Download,
  ShieldCheck,
  RefreshCw,
  Eye,
  FileCheck,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ChargebackDispute } from '../../types';
import { formatINR } from '../../utils/riskEngine';

export const ChargebackStudioPage: React.FC = () => {
  const { chargebacks, updateChargebackDraft, submitChargebackResponse } = useApp();

  const [selectedDisputeId, setSelectedDisputeId] = useState<string>(chargebacks[0]?.id || 'DISP-1092');
  const [isDrafting, setIsDrafting] = useState(false);
  const [draftContent, setDraftContent] = useState<string>('');
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const activeDispute = chargebacks.find((c) => c.id === selectedDisputeId) || chargebacks[0];

  const handleGenerateAiResponse = async () => {
    setIsDrafting(true);
    try {
      const res = await fetch('/api/gemini/generate-chargeback-response', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dispute: activeDispute })
      });
      const data = await res.json();
      const generated = data.draftResponse || activeDispute.draftResponse || '';
      setDraftContent(generated);
      updateChargebackDraft(activeDispute.id, generated);
    } catch (err) {
      const fallback = activeDispute.draftResponse || 'Evidence packet compiled.';
      setDraftContent(fallback);
      updateChargebackDraft(activeDispute.id, fallback);
    } finally {
      setIsDrafting(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(draftContent || activeDispute.draftResponse || '');
    setFeedbackMsg('Dispute rebuttal response letter copied to clipboard!');
  };

  const handleSubmit = () => {
    submitChargebackResponse(activeDispute.id);
    setFeedbackMsg(`Representment packet for ${activeDispute.id} successfully submitted to card network.`);
  };

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-5 max-w-[1500px] mx-auto">
      {/* Top Header */}
      <div className="p-3.5 rounded-lg bg-[#090e1a] border border-[#141f36] flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-indigo-400" />
            <h2 className="text-sm font-semibold text-white font-sans">Dispute Resolution & Representment Studio</h2>
            <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-purple-500/15 text-purple-300 border border-purple-500/30">
              Automated Dispute Defense
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Turn evidence telemetry into high-win representment packets using Gemini-powered compelling rebuttal drafting.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-2.5 py-1.5 rounded-md bg-[#0c1221] border border-[#162138] text-xs font-mono">
            <span className="text-slate-400">Total Active Dispute Value: </span>
            <span className="font-bold text-white tabular-nums">
              {formatINR(chargebacks.reduce((acc, c) => acc + c.disputeAmount, 0))}
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Disputes Queue (5 Cols) + Evidence Packet & AI Drafter (7 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Dispute Queue (5 Cols) */}
        <div className="lg:col-span-5 p-4 rounded-lg bg-[#090e1a] border border-[#141f36] space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#141f36]">
            <div>
              <h3 className="text-sm font-semibold text-white font-sans">Active Disputes Queue</h3>
              <p className="text-xs text-slate-400">{chargebacks.length} cases awaiting evidence synthesis</p>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-bold">Avg Win Rate: 84%</span>
          </div>

          <div className="space-y-2">
            {chargebacks.map((cb) => {
              const isSelected = selectedDisputeId === cb.id;
              return (
                <div
                  key={cb.id}
                  onClick={() => {
                    setSelectedDisputeId(cb.id);
                    setDraftContent(cb.draftResponse || '');
                  }}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-[#10192e] border-indigo-500/80'
                      : 'bg-[#0c1221] border-[#162138] hover:bg-[#101729]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-indigo-300">{cb.id}</span>
                    <span
                      className={`px-1.5 py-0.2 rounded text-[10px] font-mono font-semibold ${
                        cb.status === 'SUBMITTED'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-700/40'
                          : cb.status === 'DRAFT_READY'
                          ? 'bg-purple-950 text-purple-300 border border-purple-700/40'
                          : 'bg-amber-950 text-amber-300 border border-amber-700/40'
                      }`}
                    >
                      {cb.status}
                    </span>
                  </div>

                  <div className="mt-1.5 flex items-baseline justify-between">
                    <div>
                      <span className="text-xs font-semibold text-white block">{cb.customerName}</span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        Code: {cb.disputeCode}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold font-mono text-white block tabular-nums">
                        ₹{cb.disputeAmount.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[10px] font-mono text-emerald-400">
                        {cb.evidenceStrength}% Strength
                      </span>
                    </div>
                  </div>

                  <div className="mt-2 pt-1.5 border-t border-[#141f36] flex items-center justify-between text-[10px] font-mono text-slate-400">
                    <span>Due: {cb.deadlineDate}</span>
                    <span className="flex items-center gap-1 text-indigo-300">
                      <span>Inspect Packet</span>
                      <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: AI Representment Builder & Evidence Packet (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 rounded-lg bg-[#090e1a] border border-[#141f36] space-y-4">
            {/* Header */}
            <div className="flex items-start justify-between pb-3 border-b border-[#141f36]">
              <div>
                <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider">
                  DISPUTE DOSSIER & REBUTTAL
                </span>
                <h3 className="text-base font-bold text-white mt-0.5">
                  {activeDispute.id} — {activeDispute.disputeCode}
                </h3>
                <p className="text-xs text-slate-400">Cardholder: {activeDispute.customerName}</p>
              </div>

              <div className="text-right font-mono">
                <span className="text-xl font-bold text-white tabular-nums">
                  ₹{activeDispute.disputeAmount.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-emerald-400 block font-semibold">
                  Evidence Strength: {activeDispute.evidenceStrength}%
                </span>
              </div>
            </div>

            {/* Compiled Evidence Telemetry */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-slate-400 font-semibold tracking-wider">
                  Compiled Merchant Evidence ({activeDispute.evidenceChecklist.length} Records)
                </span>
                <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Evidence Match</span>
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {activeDispute.evidenceChecklist.map((evi, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-md bg-[#0c1221] border border-[#162138] text-xs font-mono space-y-0.5"
                  >
                    <div className="flex items-center justify-between text-slate-400">
                      <span className="text-[9px] text-indigo-300 uppercase">EVIDENCE #{idx + 1}</span>
                      <span className="text-[9px] text-emerald-400">{evi.status}</span>
                    </div>
                    <span className="text-white font-semibold block text-xs">{evi.title}</span>
                    <p className="text-[11px] text-slate-400 font-sans leading-tight">
                      {evi.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Gemini AI Dispute Letter Drafter */}
            <div className="p-3 rounded-md bg-[#0c1221] border border-indigo-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                  <span className="text-xs font-semibold text-white">
                    Gemini 3.7 Representment Rebuttal Letter
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={handleGenerateAiResponse}
                    disabled={isDrafting}
                    className="px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-mono transition flex items-center gap-1"
                  >
                    {isDrafting ? (
                      <>
                        <RefreshCw className="w-3 h-3 animate-spin" />
                        <span>Drafting...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3 h-3" />
                        <span>Generate AI Packet</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleCopy}
                    className="p-1 rounded bg-[#10192e] hover:bg-[#16223e] border border-[#1e2f4f] text-slate-300 text-xs transition"
                    title="Copy Rebuttal Text"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {feedbackMsg && (
                <div className="p-2 rounded bg-emerald-950/80 border border-emerald-500/40 text-emerald-200 text-xs font-mono flex items-center justify-between">
                  <span>{feedbackMsg}</span>
                  <button
                    onClick={() => setFeedbackMsg(null)}
                    className="text-slate-400 hover:text-white ml-2 text-xs"
                  >
                    ✕
                  </button>
                </div>
              )}

              <textarea
                rows={9}
                value={draftContent || activeDispute.draftResponse || ''}
                onChange={(e) => setDraftContent(e.target.value)}
                placeholder="Click 'Generate AI Packet' to create an evidence-backed rebuttal response letter..."
                className="w-full bg-[#080d17] border border-[#141e33] focus:border-indigo-500 rounded p-2.5 text-xs font-mono text-slate-200 leading-relaxed focus:outline-none resize-none"
              />
            </div>

            {/* Action Bar */}
            <div className="pt-2 border-t border-[#141f36] flex items-center justify-between">
              <span className="text-xs text-slate-400 font-mono">
                Status: <strong className="text-white">{activeDispute.status}</strong>
              </span>

              <button
                onClick={handleSubmit}
                className="py-1.5 px-4 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-semibold flex items-center gap-1.5 transition shadow-sm"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Representment</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
