import React, { useState, useRef, useEffect } from 'react';
import {
  Network,
  Users,
  Smartphone,
  MapPin,
  CreditCard,
  Globe,
  ShieldAlert,
  Sparkles,
  RefreshCw,
  Search,
  Filter,
  CheckCircle2,
  Lock,
  Layers,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Info
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SuspiciousRing, ClusterEntity } from '../../types';
import { formatINR } from '../../utils/riskEngine';

export const RingDetectionPage: React.FC = () => {
  const { rings, selectedRingId, setSelectedRingId, selectedRing, setActivePage, setSelectedTransactionId } = useApp();

  const [activeEntity, setActiveEntity] = useState<ClusterEntity | null>(null);
  const [filterType, setFilterType] = useState<string>('ALL');
  const [aiExplanationText, setAiExplanationText] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [ringStatus, setRingStatus] = useState<Record<string, string>>({});

  const [freezeFeedback, setFreezeFeedback] = useState<string | null>(null);

  const currentRing: SuspiciousRing = selectedRing || rings[0];

  useEffect(() => {
    if (currentRing.entities.length > 0) {
      setActiveEntity(currentRing.entities[0]);
    }
    setAiExplanationText(currentRing.aiAnalysis || null);
    setFreezeFeedback(null);
  }, [currentRing]);

  const handleFetchAiExplanation = async () => {
    setIsAiLoading(true);
    try {
      const res = await fetch('/api/gemini/explain-cluster', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cluster: currentRing })
      });
      const data = await res.json();
      setAiExplanationText(data.explanation || currentRing.aiAnalysis || '');
    } catch (err) {
      setAiExplanationText(currentRing.aiAnalysis || '');
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleFreezeCluster = () => {
    setRingStatus((prev) => ({ ...prev, [currentRing.id]: 'CONTAINED' }));
    setFreezeFeedback(`Surgical containment executed: All ${currentRing.entityCount} entities in cluster ${currentRing.name} flagged and restricted.`);
  };

  const getEntityIcon = (type: string) => {
    switch (type) {
      case 'CUSTOMER':
        return Users;
      case 'DEVICE':
        return Smartphone;
      case 'IP':
        return Globe;
      case 'ADDRESS':
        return MapPin;
      case 'CARD':
        return CreditCard;
      default:
        return ShieldAlert;
    }
  };

  const filteredEntities = currentRing.entities.filter((e) => filterType === 'ALL' || e.type === filterType);

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-5 max-w-[1500px] mx-auto">
      {/* Top Header Strip */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 p-3.5 rounded-lg bg-[#090e1a] border border-[#141f36]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
            <h2 className="text-sm font-semibold text-white font-sans">Abuse Graph & Collusive Ring Resolution</h2>
            <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-purple-500/15 text-purple-300 border border-purple-500/30 shrink-0">
              Entity Resolution
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Identify synthetic identity rings sharing hardware signatures, proxy IPs, and freight forwarder drop addresses.
          </p>
        </div>

        {/* Cluster Selector Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 md:pb-0">
          {rings.map((ring) => (
            <button
              key={ring.id}
              onClick={() => setSelectedRingId(ring.id)}
              className={`px-2.5 py-1 rounded-md text-xs font-mono transition shrink-0 flex items-center gap-1.5 border ${
                selectedRingId === ring.id
                  ? 'bg-purple-950/80 text-purple-200 border-purple-500/50 font-bold'
                  : 'bg-[#0d1424] text-slate-400 border-[#18253f] hover:text-slate-200'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              <span>{ring.id} ({ring.riskScore}%)</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Interactive Graph Visualizer (8 Cols) + Cluster Dossier (4 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        {/* Left: Interactive Entity Graph Canvas & Node Inspector */}
        <div className="lg:col-span-8 p-3 sm:p-4 rounded-lg bg-[#090e1a] border border-[#141f36] flex flex-col justify-between relative overflow-hidden min-h-[520px] sm:min-h-[600px]">
          {/* Top Control Bar inside canvas */}
          <div className="flex flex-wrap items-center justify-between gap-2 z-10 mb-3 bg-[#0d1424]/90 backdrop-blur p-2 rounded-md border border-[#18253f]">
            <div className="flex items-center gap-1.5 overflow-x-auto max-w-full">
              <span className="text-[11px] font-mono text-slate-400 uppercase font-semibold shrink-0">Filter:</span>
              {['ALL', 'CUSTOMER', 'DEVICE', 'IP', 'ADDRESS', 'CARD'].map((t) => (
                <button
                  key={t}
                  onClick={() => setFilterType(t)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono transition shrink-0 ${
                    filterType === t
                      ? 'bg-indigo-600 text-white font-bold'
                      : 'bg-[#121c33] text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Zoom & Reset controls */}
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => setZoomLevel((z) => Math.max(0.7, z - 0.1))}
                className="p-1.5 rounded bg-[#121c33] hover:bg-[#182645] text-slate-300 text-xs"
                title="Zoom Out"
                aria-label="Zoom Out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="text-[10px] font-mono text-slate-400 px-1 tabular-nums">
                {(zoomLevel * 100).toFixed(0)}%
              </span>
              <button
                onClick={() => setZoomLevel((z) => Math.min(1.4, z + 0.1))}
                className="p-1.5 rounded bg-[#121c33] hover:bg-[#182645] text-slate-300 text-xs"
                title="Zoom In"
                aria-label="Zoom In"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setZoomLevel(1)}
                className="p-1.5 rounded bg-[#121c33] hover:bg-[#182645] text-slate-300 text-xs flex items-center gap-1 font-mono text-[10px]"
                title="Reset Zoom"
                aria-label="Reset Zoom"
              >
                <RotateCcw className="w-3.5 h-3.5 text-indigo-400" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            </div>
          </div>

          {/* Interactive SVG Network Map */}
          <div className="flex-1 flex items-center justify-center relative overflow-hidden py-4">
            <svg
              className="w-full h-full min-h-[460px] select-none"
              viewBox="0 0 800 480"
              style={{ transform: `scale(${zoomLevel})`, transition: 'transform 0.2s ease-out' }}
            >
              {/* Dynamic SVG links */}
              <defs>
                <linearGradient id="linkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#818cf8" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity="0.8" />
                </linearGradient>
              </defs>

              {/* Background Graph Grid Dots */}
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="1" fill="#141e33" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#grid)" />

              {/* Render Connecting Edges */}
              <g className="links opacity-70">
                {/* Central Hub lines */}
                <line x1="400" y1="240" x2="200" y2="120" stroke="#f43f5e" strokeWidth="2" strokeDasharray="4 2" />
                <line x1="400" y1="240" x2="600" y2="120" stroke="#f43f5e" strokeWidth="2" strokeDasharray="4 2" />
                <line x1="400" y1="240" x2="200" y2="360" stroke="#818cf8" strokeWidth="1.5" />
                <line x1="400" y1="240" x2="600" y2="360" stroke="#818cf8" strokeWidth="1.5" />
                <line x1="200" y1="120" x2="100" y2="240" stroke="#ec4899" strokeWidth="1.5" />
                <line x1="600" y1="120" x2="700" y2="240" stroke="#ec4899" strokeWidth="1.5" />
                <line x1="200" y1="360" x2="400" y2="420" stroke="#f59e0b" strokeWidth="1.5" />
                <line x1="600" y1="360" x2="400" y2="420" stroke="#f59e0b" strokeWidth="1.5" />
              </g>

              {/* Primary Node 1: Central Shared Device Hub */}
              <g
                className="cursor-pointer transition-transform hover:scale-105"
                onClick={() => setActiveEntity(currentRing.entities.find((e) => e.type === 'DEVICE') || currentRing.entities[0])}
              >
                <circle cx="400" cy="240" r="34" fill="#141b36" stroke="#818cf8" strokeWidth="2" />
                <circle cx="400" cy="240" r="42" fill="none" stroke="#818cf8" strokeWidth="1" strokeDasharray="3 3" />
                <text x="400" y="243" textAnchor="middle" fill="#c7d2fe" fontSize="10" fontWeight="bold" fontFamily="monospace">
                  DEV-HUB
                </text>
                <text x="400" y="258" textAnchor="middle" fill="#818cf8" fontSize="8" fontFamily="monospace">
                  Shared VM (6 Accts)
                </text>
              </g>

              {/* Node 2: Customer A */}
              <g
                className="cursor-pointer hover:scale-105 transition-transform"
                onClick={() => setActiveEntity(currentRing.entities[0])}
              >
                <circle cx="200" cy="120" r="26" fill="#380614" stroke="#f43f5e" strokeWidth="2" />
                <text x="200" y="123" textAnchor="middle" fill="#fecdd3" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
                  Aarav M.
                </text>
                <text x="200" y="136" textAnchor="middle" fill="#fb7185" fontSize="7.5" fontFamily="monospace">
                  TXN-9283 (₹48.5K)
                </text>
              </g>

              {/* Node 3: Customer B */}
              <g
                className="cursor-pointer hover:scale-105 transition-transform"
                onClick={() => setActiveEntity(currentRing.entities[1] || currentRing.entities[0])}
              >
                <circle cx="600" cy="120" r="26" fill="#380614" stroke="#f43f5e" strokeWidth="2" />
                <text x="600" y="123" textAnchor="middle" fill="#fecdd3" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
                  Rohan D.
                </text>
                <text x="600" y="136" textAnchor="middle" fill="#fb7185" fontSize="7.5" fontFamily="monospace">
                  TXN-9024 (₹62K)
                </text>
              </g>

              {/* Node 4: Shared Drop Address Hub */}
              <g
                className="cursor-pointer hover:scale-105 transition-transform"
                onClick={() => setActiveEntity(currentRing.entities.find((e) => e.type === 'ADDRESS') || currentRing.entities[0])}
              >
                <circle cx="400" cy="420" r="28" fill="#240e4f" stroke="#a855f7" strokeWidth="2" />
                <text x="400" y="423" textAnchor="middle" fill="#e9d5ff" fontSize="9" fontWeight="bold" fontFamily="monospace">
                  ADDR-HUB
                </text>
                <text x="400" y="436" textAnchor="middle" fill="#c084fc" fontSize="7.5" fontFamily="monospace">
                  Noida Drop Center
                </text>
              </g>

              {/* Node 5: Romanian Proxy IP */}
              <g
                className="cursor-pointer hover:scale-105 transition-transform"
                onClick={() => setActiveEntity(currentRing.entities.find((e) => e.type === 'IP') || currentRing.entities[0])}
              >
                <circle cx="100" cy="240" r="24" fill="#111c2e" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="100" y="243" textAnchor="middle" fill="#bae6fd" fontSize="8.5" fontWeight="bold" fontFamily="monospace">
                  185.220.*
                </text>
                <text x="100" y="254" textAnchor="middle" fill="#38bdf8" fontSize="7" fontFamily="monospace">
                  Proxy Node
                </text>
              </g>

              {/* Node 6: Compromised Stolen Card BIN */}
              <g
                className="cursor-pointer hover:scale-105 transition-transform"
                onClick={() => setActiveEntity(currentRing.entities.find((e) => e.type === 'CARD') || currentRing.entities[0])}
              >
                <circle cx="700" cy="240" r="24" fill="#331402" stroke="#f59e0b" strokeWidth="1.5" />
                <text x="700" y="243" textAnchor="middle" fill="#fef3c7" fontSize="8.5" fontWeight="bold" fontFamily="monospace">
                  BIN 411111
                </text>
                <text x="700" y="254" textAnchor="middle" fill="#fbbf24" fontSize="7" fontFamily="monospace">
                  Card Testing
                </text>
              </g>
            </svg>
          </div>

          {/* Bottom Entity Chips List */}
          <div className="p-2.5 bg-[#0d1424]/90 backdrop-blur rounded-md border border-[#18253f] overflow-x-auto flex items-center gap-1.5">
            <span className="text-[10px] font-mono text-slate-400 uppercase shrink-0">Nodes ({currentRing.entities.length}):</span>
            {filteredEntities.map((ent) => {
              const Icon = getEntityIcon(ent.type);
              const isActive = activeEntity?.id === ent.id;
              return (
                <button
                  key={ent.id}
                  onClick={() => setActiveEntity(ent)}
                  className={`px-2 py-0.5 rounded text-[11px] font-mono flex items-center gap-1.5 shrink-0 transition border ${
                    isActive
                      ? 'bg-indigo-600 text-white border-indigo-400 font-bold'
                      : 'bg-[#101726] text-slate-300 border-[#1c2840] hover:bg-[#162238]'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  <span>{ent.label}</span>
                  {ent.isSuspicious && (
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Cluster Metrics & AI Explanation Panel (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-4 rounded-lg bg-[#090e1a] border border-[#141f36] space-y-4">
            {/* Header */}
            <div className="flex items-start justify-between pb-3 border-b border-[#141f36]">
              <div>
                <span className="text-[10px] font-mono font-bold text-purple-400 uppercase tracking-wider">
                  CLUSTER INTELLIGENCE
                </span>
                <h3 className="text-base font-bold text-white mt-0.5">{currentRing.name}</h3>
                <span className="text-xs text-slate-400 font-mono">ID: {currentRing.id}</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-rose-950 text-rose-300 border border-rose-800/40">
                {currentRing.riskScore}% RISK
              </span>
            </div>

            {/* 4 Stat KPIs */}
            <div className="grid grid-cols-2 gap-2 font-mono text-center">
              <div className="p-2.5 rounded-md bg-[#0c1221] border border-[#162138]">
                <span className="text-[10px] text-slate-400 uppercase block">Total Entities</span>
                <span className="text-lg font-bold text-white tabular-nums">{currentRing.entityCount}</span>
                <span className="text-[10px] text-purple-400 block">Nodes Linked</span>
              </div>
              <div className="p-2.5 rounded-md bg-[#0c1221] border border-[#162138]">
                <span className="text-[10px] text-slate-400 uppercase block">Total Volume</span>
                <span className="text-lg font-bold text-white tabular-nums">
                  {formatINR(currentRing.totalTransactionValue)}
                </span>
                <span className="text-[10px] text-rose-400 block">Gross Exposure</span>
              </div>
              <div className="p-2.5 rounded-md bg-[#0c1221] border border-[#162138]">
                <span className="text-[10px] text-slate-400 uppercase block">Suspicious Links</span>
                <span className="text-lg font-bold text-amber-300 tabular-nums">
                  {currentRing.suspiciousConnectionCount}
                </span>
                <span className="text-[10px] text-slate-400 block">Collusive Edges</span>
              </div>
              <div className="p-2.5 rounded-md bg-[#0c1221] border border-[#162138]">
                <span className="text-[10px] text-slate-400 uppercase block">Cluster Status</span>
                <span className="text-xs font-bold text-emerald-400 block mt-1">
                  {ringStatus[currentRing.id] || currentRing.status}
                </span>
              </div>
            </div>

            {/* AI Behavioral Synthesis Section */}
            <div className="p-3 rounded-md bg-[#0c1221] border border-indigo-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                  <span className="text-xs font-semibold text-white">AI Attack Vector Synthesis</span>
                </div>
                <button
                  onClick={handleFetchAiExplanation}
                  disabled={isAiLoading}
                  className="px-2 py-0.5 rounded bg-indigo-600 hover:bg-indigo-500 text-[10px] text-white font-mono flex items-center gap-1 transition"
                >
                  {isAiLoading ? <RefreshCw className="w-3 h-3 animate-spin" /> : 'Re-Evaluate'}
                </button>
              </div>

              <div className="text-xs text-slate-300 leading-relaxed font-sans bg-[#080d17] p-2.5 rounded border border-[#141e33] max-h-44 overflow-y-auto">
                {aiExplanationText || currentRing.aiAnalysis}
              </div>
            </div>

            {/* Selected Node Details */}
            {activeEntity && (
              <div className="p-3 rounded-md bg-[#0c1221] border border-[#162138] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                    Node Telemetry
                  </span>
                  <span className="text-[10px] font-mono text-rose-400 font-bold tabular-nums">
                    Risk: {activeEntity.riskScore}%
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-300 shrink-0">
                    <Info className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-bold text-white block truncate">{activeEntity.label}</span>
                    <span className="text-[10px] text-slate-400 block truncate">{activeEntity.subLabel}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-2 pt-2 border-t border-[#141f36]">
              {freezeFeedback && (
                <div className="p-2 rounded bg-emerald-950/80 border border-emerald-500/40 text-emerald-200 text-xs font-mono flex items-center justify-between">
                  <span>{freezeFeedback}</span>
                  <button
                    onClick={() => setFreezeFeedback(null)}
                    className="text-slate-400 hover:text-white ml-2 text-xs"
                  >
                    ✕
                  </button>
                </div>
              )}

              <button
                onClick={handleFreezeCluster}
                className="w-full py-2 px-3.5 rounded bg-rose-600 hover:bg-rose-500 text-white text-xs font-mono font-semibold flex items-center justify-center gap-1.5 transition shadow-sm"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Contain Ring ({currentRing.entityCount} Nodes)</span>
              </button>

              <button
                onClick={() => {
                  setSelectedTransactionId(currentRing.transactionIds[0] || 'TXN-9283');
                  setActivePage('transactions');
                }}
                className="w-full py-1.5 px-3.5 rounded bg-[#0e1628] hover:bg-[#141e35] border border-[#1c2944] text-slate-300 hover:text-white text-xs font-mono transition"
              >
                Inspect Lead Transaction ({currentRing.transactionIds[0] || 'TXN-9283'})
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
