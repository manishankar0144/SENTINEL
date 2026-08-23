import { Transaction, DecisionSimulationResult, ModelEvaluationMetrics } from '../types';

export interface DecisionConfig {
  chargebackFee: number; // e.g. 1500 INR
  profitMargin: number; // e.g. 0.25 (25%)
  verificationUnitCost: number; // e.g. 20 INR
  verificationEffectiveness: number; // e.g. 0.92 (92% fraud caught)
  stepUpFrictionDropoff: number; // e.g. 0.05 (5% genuine customers drop off)
}

export const DEFAULT_DECISION_CONFIG: DecisionConfig = {
  chargebackFee: 1500,
  profitMargin: 0.25,
  verificationUnitCost: 20,
  verificationEffectiveness: 0.92,
  stepUpFrictionDropoff: 0.05
};

export function simulateDecision(
  txn: Transaction,
  config: DecisionConfig = DEFAULT_DECISION_CONFIG
): DecisionSimulationResult {
  const pFraud = Math.max(0.01, Math.min(0.99, txn.riskScore / 100));
  const pGenuine = 1 - pFraud;
  const amount = txn.amount;
  const ltv = txn.customerLtv || amount * 2.5;

  // Option A: APPROVE
  const expectedFraudLossA = pFraud * (amount + config.chargebackFee);
  const netLossA = Math.round(expectedFraudLossA);

  // Option B: BLOCK
  const ltvDamageFraction = 0.65; // 65% of genuine customers never return after being falsely blocked
  const falsePositiveCostB = pGenuine * (amount * config.profitMargin + ltv * ltvDamageFraction);
  const netLossB = Math.round(falsePositiveCostB);

  // Option C: VERIFY
  const verificationCostC = config.verificationUnitCost;
  const uncaughtFraudC = (1 - config.verificationEffectiveness) * pFraud * (amount + config.chargebackFee);
  const customerDropoffC = config.stepUpFrictionDropoff * pGenuine * (amount * config.profitMargin + ltv * 0.2);
  const netLossC = Math.round(verificationCostC + uncaughtFraudC + customerDropoffC);

  let recommendedOption: 'APPROVE' | 'BLOCK' | 'VERIFY' = 'VERIFY';
  const minLoss = Math.min(netLossA, netLossB, netLossC);

  if (minLoss === netLossA) {
    recommendedOption = 'APPROVE';
  } else if (minLoss === netLossB) {
    recommendedOption = 'BLOCK';
  } else {
    recommendedOption = 'VERIFY';
  }

  const naiveBlockCost = netLossB;
  const selectedCost = minLoss;
  const expectedSavingsVsNaiveBlock = Math.max(0, naiveBlockCost - selectedCost);

  let reasoning = '';
  if (recommendedOption === 'VERIFY') {
    reasoning = `With a ${(pFraud * 100).toFixed(0)}% fraud probability, outright blocking incurs ₹${netLossB.toLocaleString('en-IN')} in false-positive lifetime value damage, while unverified approval risks ₹${netLossA.toLocaleString('en-IN')}. Step-up verification resolves ambiguity for just ₹${config.verificationUnitCost}, slashing total expected loss to ₹${netLossC.toLocaleString('en-IN')}.`;
  } else if (recommendedOption === 'APPROVE') {
    reasoning = `With low fraud risk (${(pFraud * 100).toFixed(0)}%), direct approval incurs minimal expected loss (₹${netLossA.toLocaleString('en-IN')}) while avoiding verification friction or customer insult costs.`;
  } else {
    reasoning = `With critical fraud probability (${(pFraud * 100).toFixed(0)}%) and high basket size (₹${amount.toLocaleString('en-IN')}), the fraud exposure heavily outweighs false-positive risk. Direct blocking prevents ₹${Math.round(expectedFraudLossA).toLocaleString('en-IN')} in direct exposure.`;
  }

  return {
    transactionId: txn.id,
    amount,
    customerLtv: ltv,
    fraudProbability: pFraud,
    optionApprove: {
      expectedFraudLoss: Math.round(pFraud * amount),
      chargebackPenalty: Math.round(pFraud * config.chargebackFee),
      falsePositiveCost: 0,
      netLoss: netLossA
    },
    optionBlock: {
      expectedFraudLoss: 0,
      falsePositiveCost: Math.round(pGenuine * amount * config.profitMargin),
      customerLtvLost: Math.round(pGenuine * ltv * ltvDamageFraction),
      netLoss: netLossB
    },
    optionVerify: {
      verificationCost: verificationCostC,
      residualRiskLoss: Math.round(uncaughtFraudC),
      netLoss: netLossC,
      successRate: Math.round(config.verificationEffectiveness * 100)
    },
    recommendedOption,
    expectedSavingsVsNaiveBlock,
    reasoning
  };
}

export const calculateDecisionLoss = simulateDecision;

export interface PerformanceMetricsExtended {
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
  falsePositiveCost: number;
  missedFraudCost: number;
  totalExpectedLoss: number;
}

export function calculateExactRocAuc(items: { score: number; isFraud: boolean }[]): number {
  if (!items || items.length === 0) return 0.5;
  const positives = items.filter((i) => i.isFraud).length;
  const negatives = items.length - positives;
  if (positives === 0 || negatives === 0) return 1.0;

  // Sort items descending by score
  const sorted = [...items].sort((a, b) => b.score - a.score);

  let tpCount = 0;
  let fpCount = 0;
  let prevFp = 0;
  let prevTp = 0;
  let auc = 0;

  for (let i = 0; i < sorted.length; i++) {
    if (sorted[i].isFraud) {
      tpCount++;
    } else {
      fpCount++;
      // Trapezoidal rule integration
      auc += ((tpCount + prevTp) * (fpCount - prevFp)) / 2;
      prevFp = fpCount;
      prevTp = tpCount;
    }
  }

  const maxArea = positives * negatives;
  return maxArea > 0 ? Number((auc / maxArea).toFixed(3)) : 0.5;
}

export function calculatePerformanceMetrics(
  transactions: Transaction[],
  thresholdDecimal: number = 0.68,
  useBaseline: boolean = false,
  config: DecisionConfig = DEFAULT_DECISION_CONFIG
): PerformanceMetricsExtended {
  // Use held-out test set (isTestSet === true) if present, otherwise all
  const evalSet = transactions.filter((t) => t.isTestSet) || transactions;
  const totalHeldOut = evalSet.length;

  let tp = 0;
  let fp = 0;
  let tn = 0;
  let fn = 0;

  let falsePositiveCost = 0;
  let missedFraudCost = 0;

  const scoreItems: { score: number; isFraud: boolean }[] = [];

  evalSet.forEach((txn) => {
    const score = useBaseline ? txn.baselineRiskScore || txn.riskScore : txn.riskScore;
    scoreItems.push({ score, isFraud: txn.isFraud });
    const isPredictedFraud = score / 100 >= thresholdDecimal;
    const isActuallyFraud = txn.isFraud;

    if (isPredictedFraud && isActuallyFraud) {
      tp++;
    } else if (isPredictedFraud && !isActuallyFraud) {
      fp++;
      falsePositiveCost += txn.amount * config.profitMargin + (txn.customerLtv || 25000) * 0.65;
    } else if (!isPredictedFraud && !isActuallyFraud) {
      tn++;
    } else if (!isPredictedFraud && isActuallyFraud) {
      fn++;
      missedFraudCost += txn.amount + config.chargebackFee;
    }
  });

  const precision = tp + fp > 0 ? tp / (tp + fp) : 1;
  const recall = tp + fn > 0 ? tp / (tp + fn) : 0;
  const f1Score = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;
  const accuracy = totalHeldOut > 0 ? (tp + tn) / totalHeldOut : 0;
  const rocAuc = calculateExactRocAuc(scoreItems);
  const totalExpectedLoss = Math.round(falsePositiveCost + missedFraudCost);

  return {
    totalHeldOut,
    threshold: thresholdDecimal,
    truePositives: tp,
    falsePositives: fp,
    trueNegatives: tn,
    falseNegatives: fn,
    precision,
    recall,
    f1Score,
    accuracy,
    rocAuc,
    falsePositiveCost: Math.round(falsePositiveCost),
    missedFraudCost: Math.round(missedFraudCost),
    totalExpectedLoss
  };
}

export function generateThresholdCurveData(
  transactions: Transaction[],
  useBaseline: boolean = false,
  config: DecisionConfig = DEFAULT_DECISION_CONFIG
) {
  const points = [];
  for (let t = 0.2; t <= 0.9; t += 0.05) {
    const m = calculatePerformanceMetrics(transactions, t, useBaseline, config);
    points.push({
      threshold: Number(t.toFixed(2)),
      precision: Number((m.precision * 100).toFixed(1)),
      recall: Number((m.recall * 100).toFixed(1)),
      fraudLoss: m.missedFraudCost,
      falsePositiveLoss: m.falsePositiveCost,
      totalMerchantLoss: m.totalExpectedLoss
    });
  }
  return points;
}

export function evaluateModelOnHeldOutSet(
  transactions: Transaction[],
  thresholdDecimal: number = 0.68,
  useBaseline: boolean = false,
  config: DecisionConfig = DEFAULT_DECISION_CONFIG
): ModelEvaluationMetrics {
  const m = calculatePerformanceMetrics(transactions, thresholdDecimal, useBaseline, config);
  const avgLossPerFraud = 34500;
  return {
    totalHeldOut: m.totalHeldOut,
    threshold: m.threshold,
    truePositives: m.truePositives,
    falsePositives: m.falsePositives,
    trueNegatives: m.trueNegatives,
    falseNegatives: m.falseNegatives,
    precision: m.precision,
    recall: m.recall,
    f1Score: m.f1Score,
    accuracy: m.accuracy,
    rocAuc: m.rocAuc,
    falsePositiveRate: m.falsePositives / (m.falsePositives + m.trueNegatives || 1),
    falseNegativeRate: m.falseNegatives / (m.falseNegatives + m.truePositives || 1),
    estimatedFraudLossActual: m.missedFraudCost + m.truePositives * avgLossPerFraud,
    estimatedLossPrevented: m.truePositives * avgLossPerFraud,
    falsePositiveCostIncurred: m.falsePositiveCost,
    netEconomicValue: m.truePositives * avgLossPerFraud - m.falsePositiveCost
  };
}

export function formatINR(val: number): string {
  if (Math.abs(val) >= 10000000) {
    return `₹${(val / 10000000).toFixed(2)} Cr`;
  }
  if (Math.abs(val) >= 100000) {
    return `₹${(val / 100000).toFixed(1)}L`;
  }
  if (Math.abs(val) >= 1000) {
    return `₹${(val / 1000).toFixed(1)}K`;
  }
  return `₹${val.toLocaleString('en-IN')}`;
}
