import React, { useState } from 'react';
import { Info, HelpCircle, X, Calculator, ShieldCheck, Database, Layers } from 'lucide-react';
import { ProvenanceBadge, ProvenanceType } from './ProvenanceBadge';

export interface MetricExplainer {
  title: string;
  provenanceType: ProvenanceType;
  provenanceLabel: string;
  formula: string;
  explanation: string;
  sourceOrDataset: string;
  assumptions: string[];
}

export const METRIC_EXPLAINERS: Record<string, MetricExplainer> = {
  'risk-score': {
    title: 'SENTINEL Multi-Signal Risk Score',
    provenanceType: 'DETERMINISTIC_SIGNAL',
    provenanceLabel: 'Deterministic Multi-Signal Model',
    formula: 'RiskScore = BaseRisk + ∑(AnomalyWeights) - ∑(GenuineWeights)',
    explanation:
      'Calculated deterministically by evaluating 32 simulated transaction attributes from the demonstration dataset including synthetic device-risk signals, velocity indicators, geocoding mismatch, behavioral deviations, and offset by counter-evidence (available authentication evidence, customer tenure, clean dispute history).',
    sourceOrDataset: 'Simulated transaction attributes from the demonstration dataset + deterministic rules engine',
    assumptions: ['Scale: 0 (Min Risk) to 100 (Max Risk)', 'Review cutoff: 70']
  },
  precision: {
    title: 'Precision (Positive Predictive Value)',
    provenanceType: 'HELD_OUT_TEST',
    provenanceLabel: 'Held-Out Test Set (N=360)',
    formula: 'Precision = True Positives / (True Positives + False Positives)',
    explanation:
      'Evaluated strictly on the held-out test split of 360 transactions (fixed PRNG seed 1337) never used in model tuning. Measures the proportion of flagged transactions that are ground-truth fraud.',
    sourceOrDataset: 'Held-Out Test Set (N=360, Seed 1337)',
    assumptions: ['Calculated at current operating cutoff (default 0.68)']
  },
  recall: {
    title: 'Recall (Sensitivity / Fraud Intercept Rate)',
    provenanceType: 'HELD_OUT_TEST',
    provenanceLabel: 'Held-Out Test Set (N=360)',
    formula: 'Recall = True Positives / (True Positives + False Negatives)',
    explanation:
      'Proportion of total actual fraudulent orders successfully flagged by the model on the held-out test set.',
    sourceOrDataset: 'Held-Out Test Set (N=360, Seed 1337)',
    assumptions: ['34 actual fraud cases in test set (9.4% prevalence)']
  },
  'expected-loss': {
    title: 'Expected Loss Optimization (Approve vs Block vs Verify)',
    provenanceType: 'SIMULATION_ASSUMPTION',
    provenanceLabel: 'Loss-Aware Optimization Formulation',
    formula: 'E[Loss_Verify] = C_unit + (1-η)·P(Fraud)·Amount + δ·P(Gen)·LTV',
    explanation:
      'Quantifies total merchant financial consequence under 3 distinct policy actions rather than binary classification. Accounts for simulated dispute fees, loss of gross profit margin, and false-positive customer impact cost.',
    sourceOrDataset: 'Configurable Financial Decision Model',
    assumptions: [
      'Dispute fee: ₹1,500/dispute',
      'Step-up verification cost: ₹20/challenge',
      'Verification fraud catch rate (η): 92%',
      'Customer step-up drop-off (δ): 5%'
    ]
  },
  'false-positive-cost': {
    title: 'False-Positive Customer Impact Cost',
    provenanceType: 'SIMULATION_ASSUMPTION',
    provenanceLabel: 'Configured Financial Assumption',
    formula: 'FP_Cost = Lost Gross Margin (25% × Amount) + Customer Impact Churn (65% × LTV)',
    explanation:
      'Estimates the simulated business impact when an honest customer is mistakenly blocked. Presented as a configurable simulation assumption based on lifetime value and churn rates.',
    sourceOrDataset: 'Merchant Unit Economics Engine',
    assumptions: ['Gross Margin: 25%', 'Customer LTV Churn Probability: 65%']
  },
  'cluster-risk': {
    title: 'Connected Entity Cluster Risk Score',
    provenanceType: 'DETERMINISTIC_SIGNAL',
    provenanceLabel: 'Graph Entity Resolution Engine',
    formula: 'ClusterRisk = Average(EntityRiskScores) + SharedIdentifierWeight',
    explanation:
      'Computed via connected components and shared identifier density (shared synthetic device identifier, network anomaly indicator, shared drop address).',
    sourceOrDataset: 'Graph Network Engine on Demonstration Dataset',
    assumptions: ['Minimum 3 connected entities to form a cluster']
  }
};

interface MetricInfoTooltipProps {
  metricKey: keyof typeof METRIC_EXPLAINERS;
  className?: string;
  size?: 'sm' | 'md';
}

export const MetricInfoTooltip: React.FC<MetricInfoTooltipProps> = ({
  metricKey,
  className = '',
  size = 'sm'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const info = METRIC_EXPLAINERS[metricKey];

  if (!info) return null;

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(true);
        }}
        className={`inline-flex items-center text-slate-400 hover:text-indigo-300 transition p-0.5 rounded ${className}`}
        title={`How is ${info.title} calculated?`}
      >
        <HelpCircle className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-[#0a0f1d] border border-[#223356] rounded-xl shadow-2xl p-5 space-y-4 text-left relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between pb-3 border-b border-[#1b273d]">
              <div>
                <div className="flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-indigo-400" />
                  <h4 className="text-sm font-bold text-white font-mono">{info.title}</h4>
                </div>
                <div className="mt-1">
                  <ProvenanceBadge type={info.provenanceType} customText={info.provenanceLabel} />
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Formula box */}
            <div className="p-3 rounded-lg bg-[#060a14] border border-[#162238] space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate-400 block">
                Mathematical Formula / Rule
              </span>
              <code className="text-xs font-mono text-emerald-300 font-bold block overflow-x-auto py-1">
                {info.formula}
              </code>
            </div>

            {/* Explanation */}
            <div className="space-y-1.5 text-xs text-slate-300 leading-relaxed font-sans">
              <span className="text-[10px] font-mono uppercase text-slate-400 block">
                Methodology & Traceability
              </span>
              <p>{info.explanation}</p>
            </div>

            {/* Source & Assumptions */}
            <div className="p-3 rounded-lg bg-[#0d1424] border border-[#1b273d] space-y-2 text-xs font-mono">
              <div>
                <span className="text-slate-400 text-[10px] block">DATA SOURCE:</span>
                <span className="text-slate-200 font-semibold">{info.sourceOrDataset}</span>
              </div>

              <div>
                <span className="text-slate-400 text-[10px] block">KEY MODEL ASSUMPTIONS:</span>
                <ul className="list-disc list-inside text-slate-300 text-[11px] space-y-0.5 mt-0.5">
                  {info.assumptions.map((asm, idx) => (
                    <li key={idx}>{asm}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer */}
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
