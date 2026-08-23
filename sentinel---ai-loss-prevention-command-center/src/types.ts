export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type RecommendedAction = 'APPROVE' | 'VERIFY' | 'BLOCK' | 'MANUAL_REVIEW';

export type TransactionStatus = 'NEW' | 'APPROVED' | 'BLOCKED' | 'UNDER_REVIEW' | 'VERIFIED' | 'CHARGEBACK';

export type CaseStatus = 'NEW' | 'INVESTIGATING' | 'VERIFIED' | 'APPROVED' | 'BLOCKED' | 'CLOSED';

export type PriorityLevel = 'P1' | 'P2' | 'P3';

export interface RiskSignal {
  id: string;
  name: string;
  category: 'VELOCITY' | 'BEHAVIOR' | 'DEVICE' | 'NETWORK' | 'GEOLOCATION' | 'IDENTITY';
  scoreImpact: number; // e.g. +35
  description: string;
  severity: 'info' | 'warning' | 'danger';
  isVerified: boolean;
}

export interface GenuineSignal {
  id: string;
  name: string;
  description: string;
  weight: number; // e.g. -20
}

export interface Transaction {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerTenureDays: number;
  timestamp: string;
  amount: number;
  currency: string;
  merchantCategory: string;
  deviceId: string;
  deviceModel: string;
  ipAddress: string;
  ipLocation: {
    city: string;
    region: string;
    country: string;
    lat: number;
    lng: number;
  };
  billingAddress: string;
  shippingAddress: string;
  shippingAddressId: string;
  cardFingerprint: string;
  cardType: 'VISA' | 'MASTERCARD' | 'RUPAY' | 'AMEX';
  cardBin: string;
  paymentAttempts: number;
  customerTransactionCount: number;
  averageCustomerAmount: number;
  customerLtv: number;
  isFraud: boolean;
  hasChargeback: boolean;
  riskScore: number; // 0 - 100
  initialModelRisk: number; // 0 - 100
  baselineRiskScore: number; // Rule-based baseline score (0 - 100)
  verificationConfidence: number; // 0 - 100
  riskLevel: RiskLevel;
  recommendedAction: RecommendedAction;
  baselineAction: RecommendedAction;
  status: TransactionStatus;
  riskSignals: RiskSignal[];
  genuineSignals: GenuineSignal[];
  clusterId?: string;
  clusterName?: string;
  isTestSet?: boolean;
  notes?: string[];
  decisionLog?: {
    action: string;
    actor: 'AI_SENTINEL' | 'ANALYST_HUMAN';
    timestamp: string;
    reason: string;
  }[];
}

export interface ClusterEntity {
  id: string;
  type: 'CUSTOMER' | 'DEVICE' | 'IP' | 'ADDRESS' | 'CARD' | 'TRANSACTION';
  label: string;
  subLabel?: string;
  isSuspicious: boolean;
  riskScore: number;
}

export interface ClusterLink {
  source: string;
  target: string;
  relationship: string;
  weight: number;
  isSuspicious: boolean;
}

export interface SuspiciousRing {
  id: string;
  name: string;
  riskScore: number;
  entityCount: number;
  totalTransactionValue: number;
  suspiciousConnectionCount: number;
  primaryAttackPattern: string;
  firstSeen: string;
  lastSeen: string;
  status: 'ACTIVE' | 'CONTAINED' | 'DISRUPTED';
  entities: ClusterEntity[];
  links: ClusterLink[];
  transactionIds: string[];
  aiAnalysis?: string;
}

export interface ChargebackDispute {
  id: string;
  transactionId: string;
  customerName: string;
  disputeReason: string;
  disputeCode: string;
  disputeAmount: number;
  currency: string;
  disputeDate: string;
  deadlineDate: string;
  status: 'NEEDS_RESPONSE' | 'DRAFT_READY' | 'SUBMITTED' | 'WON' | 'LOST';
  evidenceStrength: number; // 0 - 100
  evidenceChecklist: {
    title: string;
    status: 'available' | 'verified' | 'missing';
    description: string;
  }[];
  aiAnalysis: string;
  draftResponse?: string;
  merchantNotes?: string;
}

export interface CaseItem {
  id: string;
  transactionId: string;
  customerName: string;
  priority: PriorityLevel;
  riskScore: number;
  assignedAnalyst: string;
  financialExposure: number;
  status: CaseStatus;
  createdAt: string;
  updatedAt: string;
  timeline: {
    id: string;
    timestamp: string;
    event: string;
    actor: string;
    type: 'ai' | 'human' | 'system';
    details: string;
  }[];
}

export interface DecisionSimulationResult {
  transactionId: string;
  amount: number;
  customerLtv: number;
  fraudProbability: number;
  optionApprove: {
    expectedFraudLoss: number;
    chargebackPenalty: number;
    falsePositiveCost: number;
    netLoss: number;
  };
  optionBlock: {
    expectedFraudLoss: number;
    falsePositiveCost: number;
    customerLtvLost: number;
    netLoss: number;
  };
  optionVerify: {
    verificationCost: number;
    residualRiskLoss: number;
    netLoss: number;
    successRate: number;
  };
  recommendedOption: 'APPROVE' | 'BLOCK' | 'VERIFY';
  expectedSavingsVsNaiveBlock: number;
  reasoning: string;
}

export interface ModelEvaluationMetrics {
  totalHeldOut: number;
  threshold: number;
  truePositives: number;
  falsePositives: number;
  trueNegatives: number;
  falseNegatives: number;
  precision: number;
  recall: number;
  f1Score: number;
  accuracy: number;
  rocAuc: number;
  falsePositiveRate: number;
  falseNegativeRate: number;
  estimatedFraudLossActual: number;
  estimatedLossPrevented: number;
  falsePositiveCostIncurred: number;
  netEconomicValue: number;
}

export interface ModelComparisonStats {
  modelName: string;
  precision: number;
  recall: number;
  f1Score: number;
  accuracy: number;
  falsePositiveCount: number;
  falseNegativeCount: number;
  totalLoss: number;
  savingsVsNaive: number;
  rocAuc: number;
  heldOutN: number;
}

export interface DemoScenario {
  id: string;
  code: 'SCENARIO_A' | 'SCENARIO_B' | 'SCENARIO_C' | 'SCENARIO_D';
  title: string;
  subtitle: string;
  category: 'LEGIT_SPOOF' | 'HIGH_RISK_FRAUD' | 'SHARED_ENTITY_MULE' | 'BORDERLINE_AMBIGUOUS';
  targetTxnId: string;
  customerName: string;
  amount: number;
  expectedOutcome: string;
  modelRiskScore: number;
  baselineAction: string;
  recommendedAction: string;
  financialHighlight: string;
  narrative: string;
}

export interface JudgeTourStep {
  step: number;
  page: 'command-center' | 'transactions' | 'verification-engine' | 'ring-detection' | 'decision-simulator' | 'model-performance';
  title: string;
  badge: string;
  headline: string;
  description: string;
  highlightSelector?: string;
  keyMetric: string;
  keyMetricLabel: string;
  takeaway: string;
}

export interface MetricProvenanceInfo {
  metricName: string;
  value: string | number;
  provenanceType: 'DETERMINISTIC' | 'HELD_OUT_EVALUATION' | 'SYNTHETIC_SIMULATION' | 'CONFIGURED_ASSUMPTION' | 'AI_REASONING';
  calculationMethod: string;
  formulaOrSource: string;
  assumptions: string[];
}



