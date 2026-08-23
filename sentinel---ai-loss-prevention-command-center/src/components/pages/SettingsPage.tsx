import React, { useState } from 'react';
import {
  Settings,
  Shield,
  Sliders,
  DollarSign,
  Bell,
  CheckCircle2,
  Lock,
  Save,
  RefreshCw,
  Server,
  Zap,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const SettingsPage: React.FC = () => {
  const { modelThreshold, setModelThreshold } = useApp();

  const [autoApproveCutoff, setAutoApproveCutoff] = useState(38);
  const [autoBlockCutoff, setAutoBlockCutoff] = useState(88);
  const [verificationCost, setVerificationCost] = useState(25);
  const [chargebackFine, setChargebackFine] = useState(1500);
  const [merchantMargin, setMerchantMargin] = useState(28);
  const [slackAlerts, setSlackAlerts] = useState(true);
  const [webhookUrl, setWebhookUrl] = useState('https://api.merchant-loss.corp/v1/sentinel/alerts');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-5 max-w-[1200px] mx-auto">
      {/* Top Header */}
      <div className="p-3.5 rounded-lg bg-[#090e1a] border border-[#141f36] flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Settings className="w-4 h-4 text-indigo-400" />
            <h2 className="text-sm font-semibold text-white font-sans">Risk Policy & Economic Settings</h2>
            <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
              Active Configuration
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Fine-tune automated decision cutoffs, unit costs for verification, and integration webhooks.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-3 py-1.5 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-medium flex items-center gap-1.5 transition"
        >
          <Save className="w-3.5 h-3.5" />
          <span>{savedSuccess ? 'Policies Saved!' : 'Save Policies'}</span>
        </button>
      </div>

      {savedSuccess && (
        <div className="p-2.5 rounded-md bg-emerald-950/60 border border-emerald-500/40 text-xs font-mono text-emerald-300 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>All risk thresholds and economic parameters successfully deployed to SENTINEL Core.</span>
        </div>
      )}

      {/* Grid: Policy Thresholds (6 Cols) + Economic Model & Integrations (6 Cols) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Card 1: Decision Cutoffs */}
        <div className="p-4 rounded-lg bg-[#090e1a] border border-[#141f36] space-y-3.5">
          <div className="flex items-center gap-2 pb-2.5 border-b border-[#141f36]">
            <Shield className="w-4 h-4 text-indigo-400" />
            <h3 className="text-sm font-semibold text-white font-sans">Decision Routing Brackets</h3>
          </div>

          {/* Auto-Approve Cutoff */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-300">Auto-Approve Threshold (&lt; X):</span>
              <span className="font-bold text-emerald-400 tabular-nums">{autoApproveCutoff}% Risk</span>
            </div>
            <input
              type="range"
              min={10}
              max={60}
              value={autoApproveCutoff}
              onChange={(e) => setAutoApproveCutoff(Number(e.target.value))}
              className="w-full accent-emerald-500 bg-[#0d1424] h-1.5 rounded cursor-pointer"
            />
            <p className="text-[10px] text-slate-400">
              Transactions below this risk score are approved without customer friction.
            </p>
          </div>

          {/* Step-Up Verification Bracket */}
          <div className="p-2.5 rounded-md bg-[#0c1221] border border-[#162138] text-xs font-mono">
            <div className="flex items-center justify-between text-slate-300">
              <span>Step-Up Challenge Bracket:</span>
              <span className="font-bold text-cyan-300 tabular-nums">
                {autoApproveCutoff}% — {autoBlockCutoff}%
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-sans mt-0.5 leading-relaxed">
              Transactions in this range trigger dynamic 3D Secure / OTP challenges to prevent false-positive customer impact and churn.
            </p>
          </div>

          {/* Auto-Block Cutoff */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-300">Auto-Block Threshold (≥ Y):</span>
              <span className="font-bold text-rose-400 tabular-nums">{autoBlockCutoff}% Risk</span>
            </div>
            <input
              type="range"
              min={70}
              max={98}
              value={autoBlockCutoff}
              onChange={(e) => setAutoBlockCutoff(Number(e.target.value))}
              className="w-full accent-rose-500 bg-[#0d1424] h-1.5 rounded cursor-pointer"
            />
            <p className="text-[10px] text-slate-400">
              Extreme anomalies and confirmed ring nodes exceeding this threshold are blocked immediately.
            </p>
          </div>
        </div>

        {/* Card 2: Economic Loss Model Parameters */}
        <div className="p-4 rounded-lg bg-[#090e1a] border border-[#141f36] space-y-3.5">
          <div className="flex items-center gap-2 pb-2.5 border-b border-[#141f36]">
            <DollarSign className="w-4 h-4 text-indigo-400" />
            <h3 className="text-sm font-semibold text-white font-sans">Economic Loss Model Inputs</h3>
          </div>

          <div className="space-y-2.5 font-mono text-xs">
            <div>
              <label className="block text-slate-400 mb-1 text-[10px] uppercase">Step-Up Challenge Unit Fee (₹)</label>
              <input
                type="number"
                value={verificationCost}
                onChange={(e) => setVerificationCost(Number(e.target.value))}
                className="w-full bg-[#0d1424] border border-[#18253f] rounded-md px-2.5 py-1.5 text-white focus:outline-none focus:border-indigo-500 tabular-nums"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1 text-[10px] uppercase">Payment Processor Chargeback Penalty (₹)</label>
              <input
                type="number"
                value={chargebackFine}
                onChange={(e) => setChargebackFine(Number(e.target.value))}
                className="w-full bg-[#0d1424] border border-[#18253f] rounded-md px-2.5 py-1.5 text-white focus:outline-none focus:border-indigo-500 tabular-nums"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1 text-[10px] uppercase">Estimated Gross Product Margin (%)</label>
              <input
                type="number"
                value={merchantMargin}
                onChange={(e) => setMerchantMargin(Number(e.target.value))}
                className="w-full bg-[#0d1424] border border-[#18253f] rounded-md px-2.5 py-1.5 text-white focus:outline-none focus:border-indigo-500 tabular-nums"
              />
            </div>
          </div>
        </div>

        {/* Card 3: Integrations & AI Engine Status */}
        <div className="p-4 rounded-lg bg-[#090e1a] border border-[#141f36] space-y-3.5 md:col-span-2">
          <div className="flex items-center justify-between pb-2.5 border-b border-[#141f36]">
            <div className="flex items-center gap-2">
              <Server className="w-4 h-4 text-indigo-400" />
              <h3 className="text-sm font-semibold text-white font-sans">System Integrations & AI Status</h3>
            </div>
            <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>All Systems Operational</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
            <div className="p-2.5 rounded-md bg-[#0c1221] border border-[#162138]">
              <div className="flex items-center justify-between text-slate-400 text-[10px]">
                <span>AI REASONING CORE</span>
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              </div>
              <span className="text-white font-bold block mt-1 text-xs">Gemini 3.7 Flash</span>
              <span className="text-[10px] text-emerald-400">Active (Server-Side Proxy)</span>
            </div>

            <div className="p-2.5 rounded-md bg-[#0c1221] border border-[#162138]">
              <div className="flex items-center justify-between text-slate-400 text-[10px]">
                <span>3D SECURE 2.2 CHALLENGE</span>
                <Lock className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <span className="text-white font-bold block mt-1 text-xs">EMVCo Compliant</span>
              <span className="text-[10px] text-emerald-400">Latency: 142ms</span>
            </div>

            <div className="p-2.5 rounded-md bg-[#0c1221] border border-[#162138]">
              <div className="flex items-center justify-between text-slate-400 text-[10px]">
                <span>GRAPH CLUSTER INDEX</span>
                <Zap className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <span className="text-white font-bold block mt-1 text-xs">HNSW Cosine Vector</span>
              <span className="text-[10px] text-emerald-400">61 Connected Nodes</span>
            </div>
          </div>

          {/* Webhook Alert URL */}
          <div className="space-y-1 font-mono text-xs">
            <label className="block text-slate-400 text-[10px] uppercase">Real-Time Risk Webhook Endpoint</label>
            <input
              type="text"
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
              className="w-full bg-[#0d1424] border border-[#18253f] rounded-md px-2.5 py-1.5 text-indigo-300 focus:outline-none focus:border-indigo-500 text-xs"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
