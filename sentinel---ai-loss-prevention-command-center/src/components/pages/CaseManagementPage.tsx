import React, { useState } from 'react';
import {
  FolderGit2,
  Clock,
  User,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  Plus,
  Send,
  Sparkles,
  MessageSquare,
  ArrowRight,
  Filter,
  Search,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CaseItem, CaseStatus, PriorityLevel } from '../../types';
import { RiskBadge, StatusBadge } from '../common/Badge';
import { formatINR } from '../../utils/riskEngine';

export const CaseManagementPage: React.FC = () => {
  const { cases, updateCaseStatus, setSelectedTransactionId, setActivePage } = useApp();

  const [selectedCaseId, setSelectedCaseId] = useState<string>(cases[0]?.id || 'CASE-4401');
  const [newNote, setNewNote] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const activeCase: CaseItem = cases.find((c) => c.id === selectedCaseId) || cases[0];

  const filteredCases = cases.filter((c) => statusFilter === 'ALL' || c.status === statusFilter);

  const handleAddNote = () => {
    if (!newNote.trim()) return;
    updateCaseStatus(activeCase.id, activeCase.status, newNote.trim());
    setNewNote('');
  };

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-5 max-w-[1500px] mx-auto">
      {/* Top Header */}
      <div className="p-3.5 rounded-lg bg-[#090e1a] border border-[#141f36] flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <FolderGit2 className="w-4 h-4 text-indigo-400" />
            <h2 className="text-sm font-semibold text-white font-sans">Investigation Queue & Audit Trail</h2>
            <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
              Human-in-the-Loop Workflow
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Full compliance audit logs tracking every automated model inference and manual analyst intervention.
          </p>
        </div>

        {/* Filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-400">Filter Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#0d1424] border border-[#18253f] rounded-md px-2.5 py-1.5 text-xs text-slate-200 font-mono focus:outline-none"
          >
            <option value="ALL">All Statuses</option>
            <option value="NEW">New (Unassigned)</option>
            <option value="INVESTIGATING">Investigating</option>
            <option value="VERIFIED">Verified</option>
            <option value="APPROVED">Approved</option>
            <option value="BLOCKED">Blocked</option>
          </select>
        </div>
      </div>

      {/* Main Grid: Case Queue (5 Cols) + Case Audit Dossier (7 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Investigation Cases Queue */}
        <div className="lg:col-span-5 p-4 rounded-lg bg-[#090e1a] border border-[#141f36] space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#141f36]">
            <h3 className="text-sm font-semibold text-white font-sans">Case Queue ({filteredCases.length})</h3>
            <span className="text-xs font-mono text-slate-400">SLA: &lt;15 mins</span>
          </div>

          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
            {filteredCases.map((c) => {
              const isSelected = selectedCaseId === c.id;
              return (
                <div
                  key={c.id}
                  onClick={() => setSelectedCaseId(c.id)}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-[#10192e] border-indigo-500/80'
                      : 'bg-[#0c1221] border-[#162138] hover:bg-[#101729]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-indigo-300">{c.id}</span>
                      <StatusBadge status={c.status} />
                    </div>
                    <span
                      className={`px-1.5 py-0.2 rounded text-[10px] font-mono font-bold ${
                        c.priority === 'P1'
                          ? 'bg-rose-950 text-rose-300 border border-rose-700/40'
                          : c.priority === 'P2'
                          ? 'bg-orange-950 text-orange-300 border border-orange-700/40'
                          : 'bg-amber-950 text-amber-300 border border-amber-700/40'
                      }`}
                    >
                      {c.priority} Priority
                    </span>
                  </div>

                  <h4 className="text-xs font-semibold text-white mt-1.5">
                    {c.customerName} ({c.transactionId})
                  </h4>

                  <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-slate-400">
                    <span className="tabular-nums">Exposure: {formatINR(c.financialExposure)}</span>
                    <span className="flex items-center gap-1 text-slate-300">
                      <User className="w-3 h-3 text-slate-400" />
                      <span>{c.assignedAnalyst}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Case Dossier & Timeline (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 rounded-lg bg-[#090e1a] border border-[#141f36] space-y-4">
            {/* Header */}
            <div className="flex items-start justify-between pb-3 border-b border-[#141f36]">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider">
                    AUDIT DOSSIER
                  </span>
                  <StatusBadge status={activeCase.status} />
                </div>
                <h3 className="text-base font-bold text-white mt-0.5">
                  {activeCase.customerName} — {activeCase.transactionId}
                </h3>
                <p className="text-xs text-slate-400 font-mono">Case ID: {activeCase.id}</p>
              </div>

              <button
                onClick={() => {
                  setSelectedTransactionId(activeCase.transactionId);
                  setActivePage('transactions');
                }}
                className="px-2.5 py-1 rounded bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 text-xs font-mono flex items-center gap-1 transition"
              >
                <span>Inspect {activeCase.transactionId}</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>

            {/* Case Meta info */}
            <div className="grid grid-cols-3 gap-2.5 p-2.5 rounded-md bg-[#0c1221] border border-[#162138] text-xs font-mono">
              <div>
                <span className="text-[9px] text-slate-400 uppercase block tracking-wider">Assigned Lead</span>
                <span className="text-white font-semibold truncate block text-xs">{activeCase.assignedAnalyst}</span>
              </div>
              <div>
                <span className="text-[9px] text-slate-400 uppercase block tracking-wider">Created At</span>
                <span className="text-slate-300 text-xs">
                  {new Date(activeCase.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <div>
                <span className="text-[9px] text-slate-400 uppercase block tracking-wider">Priority</span>
                <span className="text-rose-400 font-bold text-xs">{activeCase.priority}</span>
              </div>
            </div>

            {/* Complete Audit Trail Timeline */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-slate-400 font-bold tracking-wider">
                  Chronological Audit Trail ({activeCase.timeline.length} Events)
                </span>
                <span className="text-[10px] font-mono text-emerald-400">Tamper-Evident SHA-256</span>
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {activeCase.timeline.map((evt) => (
                  <div
                    key={evt.id}
                    className="p-2.5 rounded-md bg-[#0c1221] border border-[#162138] flex items-start justify-between gap-3 text-xs"
                  >
                    <div className="flex items-start gap-2">
                      <div
                        className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                          evt.type === 'ai'
                            ? 'bg-purple-400'
                            : evt.type === 'human'
                            ? 'bg-emerald-400'
                            : 'bg-indigo-400'
                        }`}
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-white text-xs">{evt.event}</span>
                          <span className="text-[10px] font-mono text-slate-400">by {evt.actor}</span>
                        </div>
                        <p className="text-[11px] text-slate-300 font-sans mt-0.5 leading-relaxed">
                          {evt.details}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 shrink-0">
                      {new Date(evt.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Add Analyst Note and Action Update */}
            <div className="pt-2.5 border-t border-[#141f36] space-y-2.5">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Record formal compliance note or investigation finding..."
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleAddNote();
                  }}
                  className="flex-1 bg-[#0d1424] border border-[#18253f] rounded-md px-3 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none font-sans"
                />
                <button
                  onClick={handleAddNote}
                  disabled={!newNote.trim()}
                  className="px-3 py-1.5 rounded-md bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-mono font-medium flex items-center gap-1 transition"
                >
                  <Send className="w-3 h-3" />
                  <span>Log Note</span>
                </button>
              </div>

              {/* Status Update Buttons */}
              <div className="grid grid-cols-3 gap-2 pt-0.5">
                <button
                  onClick={() => updateCaseStatus(activeCase.id, 'APPROVED', 'Senior analyst confirmed valid authentication.')}
                  className="py-1.5 rounded-md bg-emerald-950/60 hover:bg-emerald-950 border border-emerald-600/40 text-emerald-300 text-xs font-mono transition"
                >
                  Approve & Close
                </button>
                <button
                  onClick={() => updateCaseStatus(activeCase.id, 'VERIFIED', 'Step-up challenge delivered to cardholder.')}
                  className="py-1.5 rounded-md bg-cyan-950/60 hover:bg-cyan-950 border border-cyan-600/40 text-cyan-300 text-xs font-mono transition"
                >
                  Mark Verified (3DS)
                </button>
                <button
                  onClick={() => updateCaseStatus(activeCase.id, 'BLOCKED', 'Confirmed synthetic ring node. Entity blocked.')}
                  className="py-1.5 rounded-md bg-rose-950/60 hover:bg-rose-950 border border-rose-600/40 text-rose-300 text-xs font-mono transition"
                >
                  Block & Blacklist
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
