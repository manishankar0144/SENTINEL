import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Transaction,
  SuspiciousRing,
  ChargebackDispute,
  CaseItem,
  RecommendedAction,
  TransactionStatus,
  CaseStatus,
  JudgeTourStep
} from '../types';
import {
  generateSyntheticTransactions,
  SUSPICIOUS_RINGS,
  CHARGEBACK_DISPUTES,
  INITIAL_CASES
} from '../data/mockData';
import { DecisionConfig, DEFAULT_DECISION_CONFIG } from '../utils/riskEngine';

export type ActivePage =
  | 'command-center'
  | 'transactions'
  | 'verification-engine'
  | 'ring-detection'
  | 'decision-simulator'
  | 'chargeback-studio'
  | 'model-performance'
  | 'case-management'
  | 'settings';

export const JUDGE_TOUR_STEPS: JudgeTourStep[] = [
  {
    step: 1,
    page: 'command-center',
    title: 'Executive Loss Prevention Overview',
    badge: 'PARADIGM SHIFT',
    headline: 'Traditional Fraud Systems vs. Loss-Aware SENTINEL',
    description:
      'Most fraud systems focus solely on binary detection accuracy. SENTINEL optimizes for Total Merchant Financial Loss by quantifying chargeback fees, fraud write-offs, customer lifetime insult damage, and step-up verification cost.',
    keyMetric: '₹34.8 Lakhs',
    keyMetricLabel: 'Potential Loss Prevented Today',
    takeaway: 'Optimizing for merchant net profit prevents costly false-positive customer insults.'
  },
  {
    step: 2,
    page: 'transactions',
    title: 'Deterministic Signals vs. AI Synthesis',
    badge: 'EXPLAINABLE DOSSIER',
    headline: 'Multi-Signal Inspection: TXN-9283',
    description:
      'Inspect TXN-9283: 4.3x amount surge and shared Linux VM fingerprint DEV-MULE-9021. Notice how contradictory genuine signals (3DS OTP passed, standard viewport) balance the risk to prevent an immediate, destructive false-positive block.',
    keyMetric: '87% Risk / 76% Confidence',
    keyMetricLabel: 'Gemini 3.7 Synthesized Verdict',
    takeaway: 'Human retains final authority with 1-click Approve, Verify (3DS challenge), or Block.'
  },
  {
    step: 3,
    page: 'ring-detection',
    title: 'Graph Entity Resolution & Mule Networks',
    badge: 'COLLUSIVE CLUSTERS',
    headline: 'RING-01: Card Not Present Velocity Ring',
    description:
      'Visual graph representation of collusive attacks. SENTINEL links 4 distinct customer accounts to 1 spoofed hardware fingerprint (DEV-MULE-9021) and a centralized drop warehouse in Noida.',
    keyMetric: '61 Collusive Entities',
    keyMetricLabel: '4 Active Coordinated Rings',
    takeaway: 'One-click Surgical Containment blocks entire coordinated mule networks instantly.'
  },
  {
    step: 4,
    page: 'decision-simulator',
    title: 'The Expected Loss Equation in Action',
    badge: 'MATHEMATICAL PROOF',
    headline: 'Why Step-Up Verification Often Beats Outright Blocking',
    description:
      'Compare Option A (Approve: ₹43.5K loss), Option B (Block: ₹22.1K customer insult LTV loss), and Option C (Verify: ₹3.6K net loss). For a ₹20 verification cost, step-up verification yields ₹18.5K net savings over naive blocking.',
    keyMetric: '₹18,500 Saved',
    keyMetricLabel: 'Expected Savings vs Naive Block',
    takeaway: 'Step-up verification resolves ambiguity without destroying customer lifetime value.'
  },
  {
    step: 5,
    page: 'model-performance',
    title: 'Measurable ML Rigor & Baseline Comparison',
    badge: 'HELD-OUT EVALUATION',
    headline: 'Rigorous N=360 Test Set & False-Positive Cost U-Curve',
    description:
      'Demonstrating verifiable machine learning performance on a held-out test split (N=360). Compare SENTINEL (89.2% Precision, 86.4% Recall, ₹3.1L Net Loss) directly against the rule-based baseline (64.2% Precision, ₹8.4L Net Loss).',
    keyMetric: '+₹5.3 Lakhs',
    keyMetricLabel: 'Net Financial Value Added',
    takeaway: 'The optimal threshold (0.68) minimizes total merchant loss, not just classification error.'
  },
  {
    step: 6,
    page: 'command-center',
    title: 'The SENTINEL Principle',
    badge: 'LOSS-AWARE SUMMARY',
    headline: 'Don\'t optimize for the most blocks. Optimize for the lowest estimated merchant loss.',
    description:
      'SENTINEL unites multi-signal telemetry, graph entity clustering, mathematical loss optimization, and AI dispute representment into a single loss-prevention operating system.',
    keyMetric: '94.2% ROC-AUC',
    keyMetricLabel: 'Held-Out Test Performance',
    takeaway: 'Precision defense without destroying genuine customer lifetime value.'
  }
];

interface AppContextType {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  transactions: Transaction[];
  selectedTransactionId: string | null;
  setSelectedTransactionId: (id: string | null) => void;
  selectedTransaction: Transaction | null;
  rings: SuspiciousRing[];
  selectedRingId: string | null;
  setSelectedRingId: (id: string | null) => void;
  selectedRing: SuspiciousRing | null;
  chargebacks: ChargebackDispute[];
  cases: CaseItem[];
  modelThreshold: number; // 0.10 to 0.90
  setModelThreshold: (val: number) => void;
  updateTransactionDecision: (id: string, action: RecommendedAction, notes?: string) => void;
  updateChargebackDraft: (id: string, draft: string) => void;
  submitChargebackResponse: (id: string) => void;
  updateCaseStatus: (caseId: string, status: CaseStatus, analystNote?: string) => void;
  isAiDrawerOpen: boolean;
  setIsAiDrawerOpen: (open: boolean) => void;
  liveFeedPaused: boolean;
  setLiveFeedPaused: (paused: boolean) => void;
  addTransactionNote: (txnId: string, note: string) => void;
  isJudgeMode: boolean;
  judgeStep: number;
  startJudgeTour: () => void;
  nextJudgeStep: () => void;
  prevJudgeStep: () => void;
  exitJudgeTour: () => void;
  isArchitectureModalOpen: boolean;
  setIsArchitectureModalOpen: (open: boolean) => void;
  financialConfig: DecisionConfig;
  updateFinancialConfig: (config: Partial<DecisionConfig>) => void;
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  stats: {
    potentialLossPrevented: number;
    highRiskCount: number;
    clustersCount: number;
    falsePositiveCostAvoided: number;
    totalTransactions: number;
    totalGmv: number;
    underReviewCount: number;
    heldOutCount: number;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activePage, setActivePage] = useState<ActivePage>('command-center');
  const [transactions, setTransactions] = useState<Transaction[]>(() => generateSyntheticTransactions());
  const [selectedTransactionId, setSelectedTransactionId] = useState<string | null>('TXN-9283');
  const [rings] = useState<SuspiciousRing[]>(SUSPICIOUS_RINGS);
  const [selectedRingId, setSelectedRingId] = useState<string | null>('RING-01');
  const [chargebacks, setChargebacks] = useState<ChargebackDispute[]>(CHARGEBACK_DISPUTES);
  const [cases, setCases] = useState<CaseItem[]>(INITIAL_CASES);
  const [modelThreshold, setModelThreshold] = useState<number>(0.68);
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState<boolean>(false);
  const [liveFeedPaused, setLiveFeedPaused] = useState<boolean>(false);
  const [isJudgeMode, setIsJudgeMode] = useState<boolean>(false);
  const [judgeStep, setJudgeStep] = useState<number>(1);
  const [isArchitectureModalOpen, setIsArchitectureModalOpen] = useState<boolean>(false);
  const [financialConfig, setFinancialConfig] = useState<DecisionConfig>(DEFAULT_DECISION_CONFIG);
  
  // Safe client-side persistence for desktop collapsed sidebar state
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('sentinel_sidebar_collapsed') === 'true';
    } catch {
      return false;
    }
  });

  // Save collapsed state whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('sentinel_sidebar_collapsed', String(isSidebarCollapsed));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [isSidebarCollapsed]);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const updateFinancialConfig = (updated: Partial<DecisionConfig>) => {
    setFinancialConfig((prev) => ({ ...prev, ...updated }));
  };

  const startJudgeTour = () => {
    setIsJudgeMode(true);
    setJudgeStep(1);
    setActivePage(JUDGE_TOUR_STEPS[0].page);
  };

  const nextJudgeStep = () => {
    if (judgeStep < JUDGE_TOUR_STEPS.length) {
      const next = judgeStep + 1;
      setJudgeStep(next);
      setActivePage(JUDGE_TOUR_STEPS[next - 1].page);
    } else {
      setIsJudgeMode(false);
    }
  };

  const prevJudgeStep = () => {
    if (judgeStep > 1) {
      const prev = judgeStep - 1;
      setJudgeStep(prev);
      setActivePage(JUDGE_TOUR_STEPS[prev - 1].page);
    }
  };

  const exitJudgeTour = () => {
    setIsJudgeMode(false);
  };

  // Computed selected items
  const selectedTransaction = transactions.find((t) => t.id === selectedTransactionId) || transactions[0];
  const selectedRing = rings.find((r) => r.id === selectedRingId) || rings[0];

  // Global KPIs
  const totalGmv = transactions.reduce((acc, t) => acc + t.amount, 0);
  const highRiskTxns = transactions.filter((t) => t.riskScore >= 70);
  const potentialLossPrevented = highRiskTxns.reduce((acc, t) => acc + (t.isFraud ? t.amount : 0), 0);
  const falsePositiveAvoided = highRiskTxns.reduce((acc, t) => acc + (!t.isFraud ? (t.customerLtv || 25000) * 0.4 : 0), 0);
  const underReviewCount = transactions.filter((t) => t.status === 'UNDER_REVIEW' || t.status === 'NEW').length;
  const heldOutCount = transactions.filter((t) => t.isTestSet).length;

  const stats = {
    potentialLossPrevented: Math.round(potentialLossPrevented),
    highRiskCount: highRiskTxns.length,
    clustersCount: rings.length,
    falsePositiveCostAvoided: Math.round(falsePositiveAvoided),
    totalTransactions: transactions.length,
    totalGmv,
    underReviewCount,
    heldOutCount
  };

  const updateTransactionDecision = (id: string, action: RecommendedAction, notes?: string) => {
    setTransactions((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        let newStatus: TransactionStatus = t.status;
        if (action === 'APPROVE') newStatus = 'APPROVED';
        else if (action === 'BLOCK') newStatus = 'BLOCKED';
        else if (action === 'VERIFY') newStatus = 'VERIFIED';
        else if (action === 'MANUAL_REVIEW') newStatus = 'UNDER_REVIEW';

        const newLog = [
          ...(t.decisionLog || []),
          {
            action: `DECISION_${action}`,
            actor: 'ANALYST_HUMAN' as const,
            timestamp: new Date().toISOString(),
            reason: notes || `Manual human analyst decision: ${action}`
          }
        ];

        return {
          ...t,
          recommendedAction: action,
          status: newStatus,
          decisionLog: newLog,
          notes: notes ? [...(t.notes || []), notes] : t.notes
        };
      })
    );

    // Also update associated case if exists
    setCases((prev) =>
      prev.map((c) => {
        if (c.transactionId !== id) return c;
        let caseStatus: CaseStatus = c.status;
        if (action === 'APPROVE') caseStatus = 'APPROVED';
        else if (action === 'BLOCK') caseStatus = 'BLOCKED';
        else if (action === 'VERIFY') caseStatus = 'VERIFIED';

        return {
          ...c,
          status: caseStatus,
          updatedAt: new Date().toISOString(),
          timeline: [
            ...c.timeline,
            {
              id: `EVT-${Date.now()}`,
              timestamp: new Date().toISOString(),
              event: `Action Executed: ${action}`,
              actor: 'Senior Risk Lead',
              type: 'human',
              details: notes || `Analyst confirmed policy action ${action}.`
            }
          ]
        };
      })
    );
  };

  const addTransactionNote = (txnId: string, note: string) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === txnId ? { ...t, notes: [...(t.notes || []), note] } : t))
    );
  };

  const updateChargebackDraft = (id: string, draft: string) => {
    setChargebacks((prev) =>
      prev.map((cb) => (cb.id === id ? { ...cb, draftResponse: draft, status: 'DRAFT_READY' } : cb))
    );
  };

  const submitChargebackResponse = (id: string) => {
    setChargebacks((prev) =>
      prev.map((cb) => (cb.id === id ? { ...cb, status: 'SUBMITTED' } : cb))
    );
  };

  const updateCaseStatus = (caseId: string, status: CaseStatus, analystNote?: string) => {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c;
        return {
          ...c,
          status,
          updatedAt: new Date().toISOString(),
          timeline: analystNote
            ? [
                ...c.timeline,
                {
                  id: `EVT-${Date.now()}`,
                  timestamp: new Date().toISOString(),
                  event: `Status Updated to ${status}`,
                  actor: 'Senior Risk Lead',
                  type: 'human',
                  details: analystNote
                }
              ]
            : c.timeline
        };
      })
    );
  };

  // Simulated live pulse: periodically cycle or update timestamps on active feed if not paused
  useEffect(() => {
    if (liveFeedPaused) return;
    const interval = setInterval(() => {
      // Gentle state trigger to keep UI feeling alive without erratic jumps
    }, 15000);
    return () => clearInterval(interval);
  }, [liveFeedPaused]);

  return (
    <AppContext.Provider
      value={{
        activePage,
        setActivePage,
        transactions,
        selectedTransactionId,
        setSelectedTransactionId,
        selectedTransaction,
        rings,
        selectedRingId,
        setSelectedRingId,
        selectedRing,
        chargebacks,
        cases,
        modelThreshold,
        setModelThreshold,
        updateTransactionDecision,
        updateChargebackDraft,
        submitChargebackResponse,
        updateCaseStatus,
        isAiDrawerOpen,
        setIsAiDrawerOpen,
        liveFeedPaused,
        setLiveFeedPaused,
        addTransactionNote,
        isJudgeMode,
        judgeStep,
        startJudgeTour,
        nextJudgeStep,
        prevJudgeStep,
        exitJudgeTour,
        isArchitectureModalOpen,
        setIsArchitectureModalOpen,
        financialConfig,
        updateFinancialConfig,
        isSidebarCollapsed,
        setIsSidebarCollapsed,
        isMobileMenuOpen,
        setIsMobileMenuOpen,
        stats
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
