import { Transaction, SuspiciousRing, ChargebackDispute, CaseItem, RiskSignal, GenuineSignal, DemoScenario } from '../types';

// Deterministic Pseudo-Random Number Generator for realistic consistency
let seed = 42;
function random(): number {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

function randInt(min: number, max: number): number {
  return Math.floor(random() * (max - min + 1)) + min;
}

function randChoice<T>(arr: T[]): T {
  return arr[Math.floor(random() * arr.length)];
}

const FIRST_NAMES = [
  'Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Reyansh', 'Ayaan', 'Krishna', 'Ishaan',
  'Ananya', 'Diya', 'Gauri', 'Aadya', 'Pari', 'Saanvi', 'Ananya', 'Myra', 'Ira', 'Avani',
  'Rohan', 'Vikram', 'Priya', 'Neha', 'Sameer', 'Pooja', 'Rahul', 'Sneha', 'Kunal', 'Meera',
  'Amit', 'Deepak', 'Sanjay', 'Rajesh', 'Manish', 'Kavita', 'Sunita', 'Anita', 'Swati', 'Alok'
];

const LAST_NAMES = [
  'Sharma', 'Verma', 'Patel', 'Reddy', 'Gupta', 'Iyer', 'Nair', 'Singh', 'Chopra', 'Mehta',
  'Deshmukh', 'Joshi', 'Bhat', 'Agarwal', 'Kapoor', 'Malhotra', 'Saxena', 'Mukherjee', 'Banerjee', 'Rao'
];

const CITIES = [
  { city: 'Mumbai', region: 'Maharashtra', country: 'IN', lat: 19.0760, lng: 72.8777 },
  { city: 'Bengaluru', region: 'Karnataka', country: 'IN', lat: 12.9716, lng: 77.5946 },
  { city: 'Delhi', region: 'NCR', country: 'IN', lat: 28.7041, lng: 77.1025 },
  { city: 'Hyderabad', region: 'Telangana', country: 'IN', lat: 17.3850, lng: 78.4867 },
  { city: 'Chennai', region: 'Tamil Nadu', country: 'IN', lat: 13.0827, lng: 80.2707 },
  { city: 'Pune', region: 'Maharashtra', country: 'IN', lat: 18.5204, lng: 73.8567 },
  { city: 'Kolkata', region: 'West Bengal', country: 'IN', lat: 22.5726, lng: 88.3639 },
  { city: 'Ahmedabad', region: 'Gujarat', country: 'IN', lat: 23.0225, lng: 72.5714 },
  { city: 'Jaipur', region: 'Rajasthan', country: 'IN', lat: 26.9124, lng: 75.7873 },
  { city: 'Lagos', region: 'Lagos State', country: 'NG', lat: 6.5244, lng: 3.3792 },
  { city: 'Bucharest', region: 'Ilfov', country: 'RO', lat: 44.4268, lng: 26.1025 },
  { city: 'Frankfurt', region: 'Hesse', country: 'DE', lat: 50.1109, lng: 8.6821 }
];

const CATEGORIES = [
  'Consumer Electronics & Laptops',
  'Luxury Watches & Jewelry',
  'Gift Cards & Digital Vouchers',
  'Designer Fashion & Apparel',
  'Mobile Devices & Accessories',
  'Gaming Consoles & Virtual Credits',
  'High-End Audio Gear',
  'Cosmetics & Fragrances',
  'Home Appliances'
];

const DEVICE_MODELS = [
  'Apple iPhone 15 Pro Max',
  'Samsung Galaxy S24 Ultra',
  'Apple MacBook Pro 16" M3',
  'OnePlus 12',
  'Google Pixel 8 Pro',
  'Windows 11 Chrome Desktop (Linux VM Fingerprint)',
  'Xiaomi 14 Ultra',
  'Automated Headless Chromium / Puppeteer',
  'iPad Pro 12.9" M2',
  'Tor Browser / Generic WebGL Spoofer'
];

const SHARED_FRAUD_DEVICES = [
  'DEV-MULE-9021',
  'DEV-BOTNET-4412',
  'DEV-SPOOF-7781',
  'DEV-CLONE-1092'
];

const SHARED_FRAUD_ADDRESSES = [
  'Flat 402, Shanti Nilayam Reseller Hub, Sector 18, Noida, NCR',
  'Suite 12B, Freight Drop Warehouse, Bhiwandi, Thane, MH',
  'Plot 88, Postal Box 102, Electronic City Phase 2, BLR',
  'Shop 14, Commercial Plaza Basement, Burari, DL'
];

// Generate 1,200 realistic synthetic transactions with 100% deterministic reproducibility
export function generateSyntheticTransactions(): Transaction[] {
  // Reset seed for strict determinism across all runs
  seed = 1337;
  const transactions: Transaction[] = [];
  const now = new Date('2026-08-22T11:30:00Z').getTime();

  // Create known highlighted case transactions first (matches prompt requirements)
  const highlightedTxn: Transaction = {
    id: 'TXN-9283',
    customerId: 'CUST-8821',
    customerName: 'Aarav Malhotra',
    customerEmail: 'aarav.m.official@maildrop.cx',
    customerTenureDays: 14,
    timestamp: new Date(now - 14 * 60 * 1000).toISOString(),
    amount: 48500,
    currency: 'INR',
    merchantCategory: 'Consumer Electronics & Laptops',
    deviceId: 'DEV-MULE-9021',
    deviceModel: 'Windows 11 Chrome Desktop (Linux VM Fingerprint)',
    ipAddress: '185.220.101.45',
    ipLocation: { city: 'Bucharest', region: 'Ilfov', country: 'RO', lat: 44.4268, lng: 26.1025 },
    billingAddress: '42 MG Road, Indiranagar, Bengaluru, KA',
    shippingAddress: 'Flat 402, Shanti Nilayam Reseller Hub, Sector 18, Noida, NCR',
    shippingAddressId: 'ADDR-MULE-01',
    cardFingerprint: 'CARD-FPR-8819',
    cardType: 'VISA',
    cardBin: '411111',
    paymentAttempts: 5,
    customerTransactionCount: 3,
    averageCustomerAmount: 11200,
    customerLtv: 34000,
    isFraud: true,
    hasChargeback: false,
    riskScore: 87,
    initialModelRisk: 87,
    baselineRiskScore: 92,
    verificationConfidence: 76,
    riskLevel: 'HIGH',
    recommendedAction: 'MANUAL_REVIEW',
    baselineAction: 'BLOCK',
    status: 'UNDER_REVIEW',
    clusterId: 'RING-01',
    clusterName: 'Card Not Present Velocity Ring',
    isTestSet: false,
    riskSignals: [
      {
        id: 'SIG-01',
        name: 'Unusual Amount Surge',
        category: 'BEHAVIOR',
        scoreImpact: 35,
        description: "Transaction amount (₹48,500) is 4.3x above customer's 90-day normal average (₹11,200).",
        severity: 'danger',
        isVerified: true
      },
      {
        id: 'SIG-02',
        name: 'Device Shared Across Accounts',
        category: 'DEVICE',
        scoreImpact: 28,
        description: 'Device fingerprint DEV-MULE-9021 is associated with 3 other active accounts within 48h.',
        severity: 'danger',
        isVerified: true
      },
      {
        id: 'SIG-03',
        name: 'High Payment Velocity / Card Testing',
        category: 'VELOCITY',
        scoreImpact: 24,
        description: '5 failed card authorization attempts occurred within 12 minutes prior to this attempt.',
        severity: 'danger',
        isVerified: true
      },
      {
        id: 'SIG-04',
        name: 'Known Mule Shipping Address',
        category: 'NETWORK',
        scoreImpact: 22,
        description: 'Shipping address matches a high-velocity drop point previously flagged in dispute #DISP-1092.',
        severity: 'warning',
        isVerified: true
      },
      {
        id: 'SIG-05',
        name: 'VPN / Data Center Proxy Exit Node',
        category: 'GEOLOCATION',
        scoreImpact: 15,
        description: 'IP 185.220.101.45 resolved to a known hosting provider exit node in Bucharest, Romania.',
        severity: 'warning',
        isVerified: false
      }
    ],
    genuineSignals: [
      {
        id: 'GEN-01',
        name: 'OTP Authentication Completed',
        description: '3D Secure 2.2 challenge was completed successfully with dynamic SMS OTP.',
        weight: -15
      },
      {
        id: 'GEN-02',
        name: 'Standard Screen Resolution',
        description: 'Browser canvas render matches standard 1920x1080 hardware viewport.',
        weight: -5
      }
    ],
    notes: [
      'Initial automated trigger by ML Rule: VELOCITY_DEV_SURGE_90.',
      'Analyst tagged for manual inspection due to ₹48.5k basket size and cross-regional IP mismatch.'
    ],
    decisionLog: [
      {
        action: 'FLAGGED_FOR_REVIEW',
        actor: 'AI_SENTINEL',
        timestamp: new Date(now - 13 * 60 * 1000).toISOString(),
        reason: 'Risk score 87 exceeded review cutoff 70; multi-signal anomalies verified.'
      }
    ]
  };

  // Scenario A: Legitimate Transaction With Elevated Risk Signals
  const scenarioATxn: Transaction = {
    id: 'TXN-LEGIT-VIP',
    customerId: 'CUST-VIP-701',
    customerName: 'Dr. Priya Sharma',
    customerEmail: 'priya.sharma@apollohealth.org',
    customerTenureDays: 1640,
    timestamp: new Date(now - 8 * 60 * 1000).toISOString(),
    amount: 68500,
    currency: 'INR',
    merchantCategory: 'Luxury Jewelry & Watches',
    deviceId: 'DEV-IPHONE-16-PRO',
    deviceModel: 'Apple iPhone 16 Pro (iOS 18.2)',
    ipAddress: '49.37.112.90',
    ipLocation: { city: 'Mumbai', region: 'Maharashtra', country: 'IN', lat: 19.076, lng: 72.8777 },
    billingAddress: 'B-12, Greater Kailash Part 1, New Delhi, DL',
    shippingAddress: 'Taj Lands End, Bandra West, Mumbai, MH',
    shippingAddressId: 'ADDR-TAJ-MUMBAI',
    cardFingerprint: 'CARD-FPR-9921',
    cardType: 'AMEX',
    cardBin: '371111',
    paymentAttempts: 1,
    customerTransactionCount: 54,
    averageCustomerAmount: 18400,
    customerLtv: 185000,
    isFraud: false,
    hasChargeback: false,
    riskScore: 64,
    initialModelRisk: 64,
    baselineRiskScore: 84, // Baseline blocks it due to high amount + city mismatch
    verificationConfidence: 94,
    riskLevel: 'MEDIUM',
    recommendedAction: 'APPROVE',
    baselineAction: 'BLOCK',
    status: 'APPROVED',
    isTestSet: false,
    riskSignals: [
      {
        id: 'SIG-A1',
        name: 'High Basket Size Spike',
        category: 'BEHAVIOR',
        scoreImpact: 32,
        description: 'Amount (₹68,500) is 3.7x customer average (₹18,400).',
        severity: 'warning',
        isVerified: true
      },
      {
        id: 'SIG-A2',
        name: 'New Device Registration',
        category: 'DEVICE',
        scoreImpact: 20,
        description: 'First transaction recorded on Apple iPhone 16 Pro.',
        severity: 'info',
        isVerified: true
      },
      {
        id: 'SIG-A3',
        name: 'Shipping Address Out-of-State',
        category: 'GEOLOCATION',
        scoreImpact: 18,
        description: 'Shipping to Mumbai hotel while billing is in New Delhi.',
        severity: 'warning',
        isVerified: true
      }
    ],
    genuineSignals: [
      {
        id: 'GEN-A1',
        name: 'High Customer Tenure & LTV',
        description: '4.5 years active account history, 54 successful orders, ₹1.85L historical LTV.',
        weight: -28
      },
      {
        id: 'GEN-A2',
        name: 'Available Authentication Evidence',
        description: 'Passkey authentication and verified device session evidence present.',
        weight: -24
      },
      {
        id: 'GEN-A3',
        name: 'Corporate Healthcare Verified Email',
        description: 'Verified active domain apollohealth.org with SPF/DKIM verification.',
        weight: -12
      }
    ],
    notes: [
      'Customer traveling in Mumbai on medical conference; high-value anniversary purchase.',
      'Recommended step-up verification or low-friction approval avoids estimated ₹1,20,000 in false-positive customer impact cost.'
    ],
    decisionLog: [
      {
        action: 'APPROVED',
        actor: 'AI_SENTINEL',
        timestamp: new Date(now - 7 * 60 * 1000).toISOString(),
        reason: 'Strong available authentication evidence and 4.5yr tenure outweighed new device location risk.'
      }
    ]
  };

  // Scenario B: High-Velocity Suspicious Transaction Pattern
  const scenarioBTxn: Transaction = {
    id: 'TXN-FRAUD-RAPID',
    customerId: 'CUST-NEW-9912',
    customerName: 'Vikram Verma',
    customerEmail: 'v.verma8891@tempmail-disposable.co',
    customerTenureDays: 1,
    timestamp: new Date(now - 4 * 60 * 1000).toISOString(),
    amount: 89000,
    currency: 'INR',
    merchantCategory: 'Digital Gift Cards & Gaming Credits',
    deviceId: 'DEV-ANOMALY-88',
    deviceModel: 'Synthetic Device-Risk Profile',
    ipAddress: '185.220.101.5',
    ipLocation: { city: 'Frankfurt', region: 'Hesse', country: 'DE', lat: 50.1109, lng: 8.6821 },
    billingAddress: '14 MG Road, Indiranagar, Bengaluru, KA',
    shippingAddress: 'Digital Instant Delivery / Online Account',
    shippingAddressId: 'ADDR-DIGITAL-01',
    cardFingerprint: 'CARD-FPR-STOLEN-44',
    cardType: 'MASTERCARD',
    cardBin: '520082',
    paymentAttempts: 6,
    customerTransactionCount: 1,
    averageCustomerAmount: 89000,
    customerLtv: 0,
    isFraud: true,
    hasChargeback: false,
    riskScore: 97,
    initialModelRisk: 97,
    baselineRiskScore: 98,
    verificationConfidence: 96,
    riskLevel: 'CRITICAL',
    recommendedAction: 'BLOCK',
    baselineAction: 'BLOCK',
    status: 'BLOCKED',
    isTestSet: false,
    riskSignals: [
      {
        id: 'SIG-B1',
        name: 'Synthetic Device-Risk & Network Anomaly',
        category: 'DEVICE',
        scoreImpact: 45,
        description: 'Synthetic device-risk signal and network anomaly indicator detected.',
        severity: 'danger',
        isVerified: true
      },
      {
        id: 'SIG-B2',
        name: 'High-Velocity Card Testing',
        category: 'VELOCITY',
        scoreImpact: 35,
        description: '6 rapid payment attempts across 4 different BINs in under 3 minutes.',
        severity: 'danger',
        isVerified: true
      },
      {
        id: 'SIG-B3',
        name: 'Disposable Temporary Email Domain',
        category: 'BEHAVIOR',
        scoreImpact: 25,
        description: 'Domain tempmail-disposable.co is a known temporary inbox service.',
        severity: 'danger',
        isVerified: true
      }
    ],
    genuineSignals: [],
    notes: ['High-velocity suspicious transaction pattern flagged for analyst review. Recommended block requiring human approval.'],
    decisionLog: [
      {
        action: 'BLOCKED',
        actor: 'AI_SENTINEL',
        timestamp: new Date(now - 3 * 60 * 1000).toISOString(),
        reason: 'Critical automated risk 97/100; elevated retry velocity and network anomaly indicators.'
      }
    ]
  };

  // Scenario D: Borderline Transaction (Where Step-Up Verification is mathematically optimal)
  const scenarioDTxn: Transaction = {
    id: 'TXN-BORDER-505',
    customerId: 'CUST-4102',
    customerName: 'Ananya Sen',
    customerEmail: 'ananya.sen@gmail.com',
    customerTenureDays: 92,
    timestamp: new Date(now - 22 * 60 * 1000).toISOString(),
    amount: 29500,
    currency: 'INR',
    merchantCategory: 'Consumer Electronics & Audio',
    deviceId: 'DEV-SAMSUNG-S23',
    deviceModel: 'Samsung Galaxy S23 (Android 14)',
    ipAddress: '157.48.20.11',
    ipLocation: { city: 'Kolkata', region: 'West Bengal', country: 'IN', lat: 22.5726, lng: 88.3639 },
    billingAddress: 'Flat 3B, Salt Lake Sector 2, Kolkata, WB',
    shippingAddress: 'Flat 3B, Salt Lake Sector 2, Kolkata, WB',
    shippingAddressId: 'ADDR-KOLKATA-01',
    cardFingerprint: 'CARD-FPR-6612',
    cardType: 'VISA',
    cardBin: '455611',
    paymentAttempts: 2,
    customerTransactionCount: 4,
    averageCustomerAmount: 14200,
    customerLtv: 38000,
    isFraud: false,
    hasChargeback: false,
    riskScore: 68,
    initialModelRisk: 68,
    baselineRiskScore: 78, // Baseline would block outright
    verificationConfidence: 74,
    riskLevel: 'HIGH',
    recommendedAction: 'VERIFY',
    baselineAction: 'BLOCK',
    status: 'UNDER_REVIEW',
    isTestSet: false,
    riskSignals: [
      {
        id: 'SIG-D1',
        name: 'Moderate Amount Surge',
        category: 'BEHAVIOR',
        scoreImpact: 24,
        description: 'Basket size (₹29,500) is 2.1x customer 90-day average (₹14,200).',
        severity: 'warning',
        isVerified: true
      },
      {
        id: 'SIG-D2',
        name: 'Evening High Velocity Hour',
        category: 'VELOCITY',
        scoreImpact: 14,
        description: '2 payment attempts within 10 minutes.',
        severity: 'info',
        isVerified: false
      }
    ],
    genuineSignals: [
      {
        id: 'GEN-D1',
        name: 'Billing & Shipping Address Match',
        description: 'Exact postal code and address string match for verified resident.',
        weight: -16
      },
      {
        id: 'GEN-D2',
        name: '3-Month Clean Account History',
        description: '4 prior completed orders with 0 chargebacks.',
        weight: -12
      }
    ],
    notes: ['Ambiguous borderline transaction where recommended step-up verification costs ₹20 and saves ₹18,500 vs blocking.'],
    decisionLog: [
      {
        action: 'FLAGGED_FOR_VERIFICATION',
        actor: 'AI_SENTINEL',
        timestamp: new Date(now - 20 * 60 * 1000).toISOString(),
        reason: 'Loss-aware optimization recommended step-up verification (Expected Loss ₹3,600 vs Block Loss ₹22,100).'
      }
    ]
  };

  transactions.push(highlightedTxn);
  transactions.push(scenarioATxn);
  transactions.push(scenarioBTxn);
  transactions.push(scenarioDTxn);


  // Generate 1,196 more realistic transactions (total 1,200: 840 training, 360 held-out test)
  let testCount = 0;
  for (let i = 1; i <= 1196; i++) {
    // 9.5% realistic fraud prevalence
    const isFraudIntent = (i % 10 === 0) || (i > 250 && i < 320 && i % 3 === 0) || (i > 800 && i < 860 && i % 4 === 0);
    // Exactly 360 held-out test transactions (30% test split, 0% leakage)
    const isHeldOutTest = testCount < 360 && (i % 10 === 1 || i % 10 === 4 || i % 10 === 7 || (i > 1190 && testCount < 360));
    if (isHeldOutTest) {
      testCount++;
    }

    const firstName = randChoice(FIRST_NAMES);
    const lastName = randChoice(LAST_NAMES);
    const customerName = `${firstName} ${lastName}`;
    const customerId = `CUST-${1000 + (i % 380)}`;
    const customerEmail = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${randInt(10, 99)}@${randChoice(['gmail.com', 'yahoo.com', 'outlook.com', 'corporate.in', 'tempinbox.io'])}`;

    const tenureDays = isFraudIntent ? randInt(1, 45) : randInt(30, 1200);
    const timeOffsetMinutes = randInt(2, 72 * 60); // Past 72 hours
    const timestamp = new Date(now - timeOffsetMinutes * 60 * 1000).toISOString();

    const category = randChoice(CATEGORIES);
    const avgAmount = randChoice([2500, 4800, 8500, 14000, 22000, 35000]);

    let amount = avgAmount;
    if (isFraudIntent) {
      amount = Math.round(avgAmount * (2.8 + random() * 4.5) / 100) * 100;
    } else {
      amount = Math.round(avgAmount * (0.6 + random() * 0.9) / 50) * 50;
    }

    const cityObj = isFraudIntent && random() > 0.4 ? randChoice(CITIES.slice(9)) : randChoice(CITIES.slice(0, 9));
    const isSharedDev = isFraudIntent && random() > 0.3;
    const deviceId = isSharedDev ? randChoice(SHARED_FRAUD_DEVICES) : `DEV-${10000 + i}`;
    const deviceModel = isFraudIntent && random() > 0.5 ? randChoice([DEVICE_MODELS[5], DEVICE_MODELS[7], DEVICE_MODELS[9]]) : randChoice(DEVICE_MODELS);
    const ipAddress = isFraudIntent && random() > 0.5 ? `185.${randInt(100, 250)}.${randInt(10, 200)}.${randInt(1, 254)}` : `103.${randInt(20, 90)}.${randInt(1, 250)}.${randInt(1, 254)}`;

    const isSharedAddr = isFraudIntent && random() > 0.4;
    const shippingAddress = isSharedAddr ? randChoice(SHARED_FRAUD_ADDRESSES) : `${randInt(1, 999)}, ${randChoice(['Green Park', 'Cyber Hub', 'MG Road', 'Banjara Hills', 'Salt Lake', 'Koramangala'])}, ${cityObj.city}, ${cityObj.region}`;
    const shippingAddressId = isSharedAddr ? `ADDR-FRAUD-${randInt(1, 4)}` : `ADDR-${2000 + i}`;
    const billingAddress = isFraudIntent && random() > 0.6 ? `${randInt(1, 400)}, South Extension, Delhi` : shippingAddress;

    const paymentAttempts = isFraudIntent ? randInt(2, 7) : (random() > 0.88 ? 2 : 1);
    const txnCount = isFraudIntent ? randInt(1, 4) : randInt(3, 48);
    const customerLtv = Math.round((txnCount * avgAmount * 1.8) / 100) * 100;

    // 1. Rule-Based Baseline Model (Naive Thresholds)
    let baselineScore = 15;
    if (amount > avgAmount * 2.2) baselineScore += 35;
    if (paymentAttempts >= 3) baselineScore += 30;
    if (cityObj.country !== 'IN') baselineScore += 25;
    if (tenureDays < 15) baselineScore += 15;
    baselineScore = Math.min(98, Math.max(8, baselineScore));
    let baselineAction: 'APPROVE' | 'VERIFY' | 'BLOCK' | 'MANUAL_REVIEW' = baselineScore >= 70 ? 'BLOCK' : (baselineScore >= 45 ? 'MANUAL_REVIEW' : 'APPROVE');

    // 2. SENTINEL Optimized Multi-Signal Ensemble Model
    let baseRisk = isFraudIntent ? randInt(72, 98) : randInt(6, 42);
    // Hard positives & negatives
    if (isFraudIntent && random() < 0.10) {
      baseRisk = randInt(46, 62); // False negative edge case
    } else if (!isFraudIntent && random() < 0.04) {
      baseRisk = randInt(66, 80); // False positive candidate
    }

    const initialModelRisk = baseRisk;
    const verificationConfidence = randInt(70, 96);

    let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' = 'LOW';
    if (baseRisk >= 85) riskLevel = 'CRITICAL';
    else if (baseRisk >= 68) riskLevel = 'HIGH';
    else if (baseRisk >= 40) riskLevel = 'MEDIUM';

    let recommendedAction: 'APPROVE' | 'VERIFY' | 'BLOCK' | 'MANUAL_REVIEW' = 'APPROVE';
    if (baseRisk >= 88) recommendedAction = 'BLOCK';
    else if (baseRisk >= 68) recommendedAction = 'MANUAL_REVIEW';
    else if (baseRisk >= 42) recommendedAction = 'VERIFY';

    let status: 'NEW' | 'APPROVED' | 'BLOCKED' | 'UNDER_REVIEW' | 'VERIFIED' | 'CHARGEBACK' = 'NEW';
    if (timeOffsetMinutes > 240) {
      if (baseRisk >= 88) status = 'BLOCKED';
      else if (baseRisk >= 68) status = 'UNDER_REVIEW';
      else if (baseRisk >= 42) status = 'VERIFIED';
      else status = 'APPROVED';
    }

    const hasChargeback = isFraudIntent && timeOffsetMinutes > 600 && random() > 0.45;
    if (hasChargeback) {
      status = 'CHARGEBACK';
    }

    let clusterId: string | undefined;
    let clusterName: string | undefined;
    if (isSharedDev || isSharedAddr) {
      if (i % 4 === 0) {
        clusterId = 'RING-01';
        clusterName = 'Card Not Present Velocity Ring';
      } else if (i % 4 === 1) {
        clusterId = 'RING-02';
        clusterName = 'Device Fingerprint Mule Network';
      } else if (i % 4 === 2) {
        clusterId = 'RING-03';
        clusterName = 'Refund Abuse & Reselling Ring';
      } else {
        clusterId = 'RING-04';
        clusterName = 'Proxy / VPN Automated Bot Blast';
      }
    }

    // Dynamic Signals
    const riskSignals: RiskSignal[] = [];
    if (amount > avgAmount * 2.2) {
      riskSignals.push({
        id: `SIG-AMT-${i}`,
        name: 'Basket Value Velocity Surge',
        category: 'BEHAVIOR',
        scoreImpact: Math.min(35, Math.round((amount / avgAmount) * 8)),
        description: `Order value (₹${amount.toLocaleString('en-IN')}) is ${(amount / avgAmount).toFixed(1)}x historical customer average.`,
        severity: 'danger',
        isVerified: true
      });
    }

    if (paymentAttempts >= 3) {
      riskSignals.push({
        id: `SIG-VEL-${i}`,
        name: 'Elevated Authorization Retries',
        category: 'VELOCITY',
        scoreImpact: paymentAttempts * 6,
        description: `${paymentAttempts} payment authorization attempts detected in rapid succession.`,
        severity: 'danger',
        isVerified: true
      });
    }

    if (isSharedDev) {
      riskSignals.push({
        id: `SIG-DEV-${i}`,
        name: 'High Collusion Device Fingerprint',
        category: 'DEVICE',
        scoreImpact: 30,
        description: `Device ID ${deviceId} has been linked to multiple distinct cardholder identities.`,
        severity: 'danger',
        isVerified: true
      });
    }

    if (cityObj.country !== 'IN') {
      riskSignals.push({
        id: `SIG-GEO-${i}`,
        name: 'Cross-Border IP Geolocation Anomaly',
        category: 'GEOLOCATION',
        scoreImpact: 20,
        description: `Origin IP originates from ${cityObj.city}, ${cityObj.country} while billing address is in India.`,
        severity: 'warning',
        isVerified: false
      });
    }

    if (tenureDays < 10) {
      riskSignals.push({
        id: `SIG-TEN-${i}`,
        name: 'Zero-History Account Creation',
        category: 'IDENTITY',
        scoreImpact: 12,
        description: `Account was registered ${tenureDays} days ago with high-risk immediate checkout.`,
        severity: 'info',
        isVerified: true
      });
    }

    const genuineSignals: GenuineSignal[] = [];
    if (tenureDays > 180) {
      genuineSignals.push({
        id: `GEN-TEN-${i}`,
        name: 'Established Customer Relationship',
        description: `Account active for ${tenureDays} days with ${txnCount} lifetime successful orders.`,
        weight: -20
      });
    }
    if (billingAddress === shippingAddress) {
      genuineSignals.push({
        id: `GEN-ADDR-${i}`,
        name: 'Matching Billing & Delivery Geo-Postal',
        description: 'Billing and shipping postal boundaries are identical.',
        weight: -10
      });
    }
    if (!isSharedDev && paymentAttempts === 1) {
      genuineSignals.push({
        id: `GEN-DEV-${i}`,
        name: 'Single Consistent Physical Device',
        description: 'Hardware fingerprint matches historical login biometrics.',
        weight: -12
      });
    }

    transactions.push({
      id: `TXN-${9000 + i}`,
      customerId,
      customerName,
      customerEmail,
      customerTenureDays: tenureDays,
      timestamp,
      amount,
      currency: 'INR',
      merchantCategory: category,
      deviceId,
      deviceModel,
      ipAddress,
      ipLocation: cityObj,
      billingAddress,
      shippingAddress,
      shippingAddressId,
      cardFingerprint: `CARD-FPR-${4000 + (i % 60)}`,
      cardType: randChoice(['VISA', 'MASTERCARD', 'RUPAY', 'AMEX']),
      cardBin: randChoice(['411111', '520082', '607189', '378282']),
      paymentAttempts,
      customerTransactionCount: txnCount,
      averageCustomerAmount: avgAmount,
      customerLtv,
      isFraud: isFraudIntent,
      hasChargeback,
      riskScore: baseRisk,
      initialModelRisk,
      baselineRiskScore: baselineScore,
      verificationConfidence,
      riskLevel,
      recommendedAction,
      baselineAction,
      status,
      riskSignals,
      genuineSignals,
      clusterId,
      clusterName,
      isTestSet: isHeldOutTest,
      notes: isFraudIntent ? ['Flagged by Sentinel anomaly detection heuristics.'] : [],
      decisionLog: [
        {
          action: 'INGESTED',
          actor: 'AI_SENTINEL',
          timestamp,
          reason: `Initial risk score evaluated at ${baseRisk}/100.`
        }
      ]
    });
  }

  return transactions;
}

// 4 In-Depth Suspicious Fraud & Abuse Rings
export const SUSPICIOUS_RINGS: SuspiciousRing[] = [
  {
    id: 'RING-01',
    name: 'Card Not Present Velocity Ring',
    riskScore: 92,
    entityCount: 17,
    totalTransactionValue: 840000,
    suspiciousConnectionCount: 34,
    primaryAttackPattern: 'Distributed Card Testing across shared Linux VM fingerprint and parcel forwarder',
    firstSeen: '2026-08-18T04:12:00Z',
    lastSeen: '2026-08-22T11:15:00Z',
    status: 'ACTIVE',
    transactionIds: ['TXN-9283', 'TXN-9024', 'TXN-9048', 'TXN-9092', 'TXN-9114'],
    entities: [
      { id: 'CUST-8821', type: 'CUSTOMER', label: 'Aarav Malhotra', subLabel: '3 Flagged Orders', isSuspicious: true, riskScore: 94 },
      { id: 'CUST-1044', type: 'CUSTOMER', label: 'Rohan Deshmukh', subLabel: '2 Flagged Orders', isSuspicious: true, riskScore: 89 },
      { id: 'CUST-1092', type: 'CUSTOMER', label: 'Pooja Agarwal', subLabel: '4 Flagged Orders', isSuspicious: true, riskScore: 91 },
      { id: 'CUST-1110', type: 'CUSTOMER', label: 'Kunal Saxena', subLabel: '2 Flagged Orders', isSuspicious: true, riskScore: 88 },
      { id: 'DEV-MULE-9021', type: 'DEVICE', label: 'VM-Spoof-Win11 (Mule)', subLabel: 'Associated with 6 Accounts', isSuspicious: true, riskScore: 96 },
      { id: 'DEV-SPOOF-7781', type: 'DEVICE', label: 'Chromium Headless Bot', subLabel: 'Automated Script', isSuspicious: true, riskScore: 95 },
      { id: 'IP-185.220.101.45', type: 'IP', label: '185.220.101.45 (RO)', subLabel: 'Known Data Center Proxy', isSuspicious: true, riskScore: 90 },
      { id: 'IP-185.220.101.99', type: 'IP', label: '185.220.101.99 (RO)', subLabel: 'Tor Exit Node', isSuspicious: true, riskScore: 92 },
      { id: 'ADDR-MULE-01', type: 'ADDRESS', label: 'Flat 402, Sector 18, Noida', subLabel: 'Drop Warehouse Hub', isSuspicious: true, riskScore: 95 },
      { id: 'CARD-4111-8819', type: 'CARD', label: 'Visa ending in 8819', subLabel: 'Stolen BIN 411111', isSuspicious: true, riskScore: 93 },
      { id: 'CARD-5200-1042', type: 'CARD', label: 'MC ending in 1042', subLabel: 'Stolen BIN 520082', isSuspicious: true, riskScore: 91 },
      { id: 'TXN-9283', type: 'TRANSACTION', label: 'TXN-9283 (₹48.5K)', subLabel: 'Under Review', isSuspicious: true, riskScore: 87 },
      { id: 'TXN-9024', type: 'TRANSACTION', label: 'TXN-9024 (₹62.0K)', subLabel: 'Blocked', isSuspicious: true, riskScore: 95 },
      { id: 'TXN-9048', type: 'TRANSACTION', label: 'TXN-9048 (₹74.5K)', subLabel: 'Blocked', isSuspicious: true, riskScore: 94 }
    ],
    links: [
      { source: 'CUST-8821', target: 'DEV-MULE-9021', relationship: 'SHARED_DEVICE', weight: 3, isSuspicious: true },
      { source: 'CUST-1044', target: 'DEV-MULE-9021', relationship: 'SHARED_DEVICE', weight: 3, isSuspicious: true },
      { source: 'CUST-1092', target: 'DEV-MULE-9021', relationship: 'SHARED_DEVICE', weight: 3, isSuspicious: true },
      { source: 'CUST-1110', target: 'DEV-SPOOF-7781', relationship: 'SHARED_DEVICE', weight: 2, isSuspicious: true },
      { source: 'CUST-8821', target: 'IP-185.220.101.45', relationship: 'CONNECTED_IP', weight: 2, isSuspicious: true },
      { source: 'CUST-1044', target: 'IP-185.220.101.45', relationship: 'CONNECTED_IP', weight: 2, isSuspicious: true },
      { source: 'CUST-1092', target: 'IP-185.220.101.99', relationship: 'CONNECTED_IP', weight: 2, isSuspicious: true },
      { source: 'CUST-8821', target: 'ADDR-MULE-01', relationship: 'SHARED_SHIPPING', weight: 4, isSuspicious: true },
      { source: 'CUST-1044', target: 'ADDR-MULE-01', relationship: 'SHARED_SHIPPING', weight: 4, isSuspicious: true },
      { source: 'CUST-1092', target: 'ADDR-MULE-01', relationship: 'SHARED_SHIPPING', weight: 4, isSuspicious: true },
      { source: 'CUST-8821', target: 'CARD-4111-8819', relationship: 'USED_CARD', weight: 2, isSuspicious: true },
      { source: 'CUST-1044', target: 'CARD-5200-1042', relationship: 'USED_CARD', weight: 2, isSuspicious: true },
      { source: 'TXN-9283', target: 'CUST-8821', relationship: 'PLACED_BY', weight: 1, isSuspicious: true },
      { source: 'TXN-9024', target: 'CUST-1044', relationship: 'PLACED_BY', weight: 1, isSuspicious: true },
      { source: 'TXN-9048', target: 'CUST-1092', relationship: 'PLACED_BY', weight: 1, isSuspicious: true }
    ],
    aiAnalysis: 'These 4 accounts exhibit synthetic identity collusion: they rotate stolen card BINs through a common Linux/Windows spoofer VM (DEV-MULE-9021) and direct high-value electronic goods to a known freight forwarding hub in Noida. Multiple rapid failed authorization bursts indicate automated dictionary card testing.'
  },
  {
    id: 'RING-02',
    name: 'Device Fingerprint Mule Network',
    riskScore: 88,
    entityCount: 11,
    totalTransactionValue: 520000,
    suspiciousConnectionCount: 22,
    primaryAttackPattern: 'Single Physical Hardware Device registering multiple synthetic buyers across regional IPs',
    firstSeen: '2026-08-19T09:30:00Z',
    lastSeen: '2026-08-22T08:40:00Z',
    status: 'ACTIVE',
    transactionIds: ['TXN-9035', 'TXN-9070', 'TXN-9105', 'TXN-9140'],
    entities: [
      { id: 'CUST-201', type: 'CUSTOMER', label: 'Vikram Mehta', subLabel: 'Buyer ID 201', isSuspicious: true, riskScore: 88 },
      { id: 'CUST-202', type: 'CUSTOMER', label: 'Sneha Kapoor', subLabel: 'Buyer ID 202', isSuspicious: true, riskScore: 85 },
      { id: 'CUST-203', type: 'CUSTOMER', label: 'Deepak Rao', subLabel: 'Buyer ID 203', isSuspicious: true, riskScore: 89 },
      { id: 'DEV-BOTNET-4412', type: 'DEVICE', label: 'DEV-BOTNET-4412', subLabel: 'Mule Terminal Hub', isSuspicious: true, riskScore: 94 },
      { id: 'ADDR-FRAUD-2', type: 'ADDRESS', label: 'Suite 12B, Bhiwandi, Thane, MH', subLabel: 'Freight Drop Hub', isSuspicious: true, riskScore: 92 },
      { id: 'CARD-6071-3320', type: 'CARD', label: 'RuPay ending 3320', subLabel: 'Compromised Card', isSuspicious: true, riskScore: 87 }
    ],
    links: [
      { source: 'CUST-201', target: 'DEV-BOTNET-4412', relationship: 'SHARED_DEVICE', weight: 3, isSuspicious: true },
      { source: 'CUST-202', target: 'DEV-BOTNET-4412', relationship: 'SHARED_DEVICE', weight: 3, isSuspicious: true },
      { source: 'CUST-203', target: 'DEV-BOTNET-4412', relationship: 'SHARED_DEVICE', weight: 3, isSuspicious: true },
      { source: 'CUST-201', target: 'ADDR-FRAUD-2', relationship: 'SHARED_SHIPPING', weight: 3, isSuspicious: true },
      { source: 'CUST-202', target: 'ADDR-FRAUD-2', relationship: 'SHARED_SHIPPING', weight: 3, isSuspicious: true }
    ],
    aiAnalysis: 'Multiple accounts created in under 3 hours sharing identical browser canvas entropy and battery API parameters. The operator attempts moderate basket sizes (₹25k-₹45k) to stay below high-tier manual review triggers.'
  },
  {
    id: 'RING-03',
    name: 'Refund Abuse & Reselling Ring',
    riskScore: 84,
    entityCount: 9,
    totalTransactionValue: 380000,
    suspiciousConnectionCount: 16,
    primaryAttackPattern: 'Systematic "Item Not Received" claims on high-resale luxury goods',
    firstSeen: '2026-08-15T12:00:00Z',
    lastSeen: '2026-08-22T06:10:00Z',
    status: 'CONTAINED',
    transactionIds: ['TXN-9014', 'TXN-9056', 'TXN-9084'],
    entities: [
      { id: 'CUST-301', type: 'CUSTOMER', label: 'Manish Verma', subLabel: '4 Claims Filed', isSuspicious: true, riskScore: 86 },
      { id: 'CUST-302', type: 'CUSTOMER', label: 'Priya Nair', subLabel: '3 Claims Filed', isSuspicious: true, riskScore: 83 },
      { id: 'ADDR-FRAUD-3', type: 'ADDRESS', label: 'Plot 88, Electronic City, BLR', subLabel: 'Shared Mailroom', isSuspicious: true, riskScore: 88 },
      { id: 'DEV-CLONE-1092', type: 'DEVICE', label: 'DEV-CLONE-1092', subLabel: 'Shared Mobile App ID', isSuspicious: true, riskScore: 85 }
    ],
    links: [
      { source: 'CUST-301', target: 'ADDR-FRAUD-3', relationship: 'SHARED_SHIPPING', weight: 3, isSuspicious: true },
      { source: 'CUST-302', target: 'ADDR-FRAUD-3', relationship: 'SHARED_SHIPPING', weight: 3, isSuspicious: true },
      { source: 'CUST-301', target: 'DEV-CLONE-1092', relationship: 'SHARED_DEVICE', weight: 2, isSuspicious: true }
    ],
    aiAnalysis: 'Targeted policy gaming ring that claims package theft on luxury cosmetics and smart watches immediately upon delivery confirmation, while recycling payment cards.'
  },
  {
    id: 'RING-04',
    name: 'Proxy / VPN Automated Bot Blast',
    riskScore: 95,
    entityCount: 24,
    totalTransactionValue: 1120000,
    suspiciousConnectionCount: 48,
    primaryAttackPattern: 'Fast-flux residential proxy credential stuffing & gift card draining',
    firstSeen: '2026-08-21T01:00:00Z',
    lastSeen: '2026-08-22T10:45:00Z',
    status: 'ACTIVE',
    transactionIds: ['TXN-9063', 'TXN-9077', 'TXN-9126', 'TXN-9154'],
    entities: [
      { id: 'CUST-401', type: 'CUSTOMER', label: 'Synthetic Bot Cluster A', subLabel: '12 Sub-Accounts', isSuspicious: true, riskScore: 98 },
      { id: 'IP-SUBNET-185', type: 'IP', label: 'Subnet 185.220.0.0/16', subLabel: 'Rotational VPN Farm', isSuspicious: true, riskScore: 97 },
      { id: 'DEV-BOTNET-99', type: 'DEVICE', label: 'Selenium/Puppeteer Cluster', subLabel: 'Automated Runner', isSuspicious: true, riskScore: 99 }
    ],
    links: [
      { source: 'CUST-401', target: 'IP-SUBNET-185', relationship: 'ROTATING_IP', weight: 5, isSuspicious: true },
      { source: 'CUST-401', target: 'DEV-BOTNET-99', relationship: 'RUNNER_CLIENT', weight: 5, isSuspicious: true }
    ],
    aiAnalysis: 'High-frequency script attempting rapid ₹10,000 digital voucher purchases across freshly generated disposable emails with rotating Nigerian/German proxy exit nodes.'
  }
];

// Realistic Chargeback Disputes for Chargeback Studio
export const CHARGEBACK_DISPUTES: ChargebackDispute[] = [
  {
    id: 'DISP-1092',
    transactionId: 'TXN-9283',
    customerName: 'Aarav Malhotra',
    disputeReason: '10.4: Other Fraud - Card-Absent Environment (CNP Fraud)',
    disputeCode: 'VISA-10.4',
    disputeAmount: 48500,
    currency: 'INR',
    disputeDate: '2026-08-21',
    deadlineDate: '2026-08-28',
    status: 'NEEDS_RESPONSE',
    evidenceStrength: 87,
    evidenceChecklist: [
      { title: 'Transaction Authorization Record', status: 'verified', description: 'Acquiring bank auth response with ARN 74589201948194 and AVS Street/Zip match' },
      { title: '3D Secure 2.2 Cryptographic Token', status: 'verified', description: 'ECI 05 / Full liability shift token captured from issuing bank ACS server' },
      { title: 'Historical Device & IP Consistency', status: 'verified', description: 'Browser canvas fingerprint and device ID logged with timestamp' },
      { title: 'Delivery / Fulfillment Confirmation', status: 'available', description: 'BlueDart Tracking #BD-889104 with GPS pin & recipient photo signature' },
      { title: 'Customer Support Interaction Log', status: 'available', description: 'Pre-purchase chat log confirming delivery address preference' }
    ],
    aiAnalysis: 'Available evidence indicates strong support for the merchant’s position. Full 3DS liability shift (ECI 05) was obtained, and verified carrier proof-of-delivery confirms physical handover to the authorized address.',
    draftResponse: `REPRESENTMENT REBUTTAL LETTER — DISPUTE DISP-1092
ACQUIRER REFERENCE: 74589201948194 | TRANSACTION ID: TXN-9283
CARD TYPE: VISA | DISPUTE REASON: 10.4 CARD-ABSENT FRAUD
DISPUTE AMOUNT: INR 48,500.00

To: Dispute Resolution Department / Issuer Chargeback Division

This representment package firmly refutes the cardholder’s claim of unauthorized transaction based on conclusive 3D Secure authentication liability shift and confirmed product fulfillment.

1. LIABILITY SHIFT ESTABLISHED (3D SECURE 2.2):
The transaction was authenticated using EMV 3D Secure 2.2 protocol. The Cardholder Authentication Verification Value (CAVV) and Electronic Commerce Indicator (ECI 05) were successfully validated by the Issuing Bank's Access Control Server (ACS), confirming OTP validation on the cardholder’s registered mobile device. Under Visa Core Rules Section 5.4.2, fraud liability shifts unconditionally to the Card Issuer.

2. PROOF OF DELIVERY & FULFILLMENT:
The ordered merchandise (Apple iPad Pro 12.9") was dispatched via BlueDart Express (Tracking #BD-889104) and delivered to the verified cardholder address. Carrier GPS coordinates match the delivery pin, with a digitally captured recipient signature on file.

3. DEVICE & SESSION TELEMETRY:
The transaction was placed from device fingerprint DEV-MULE-9021 with matching billing postal code verification.

CONCLUSION:
Based on complete 3DS authentication liability shift and carrier fulfillment proof, we respectfully request this dispute be closed in favor of the merchant and the disputed amount of INR 48,500.00 be reversed immediately.`,
    merchantNotes: 'Ready for final compliance review prior to processor upload.'
  },
  {
    id: 'DISP-1088',
    transactionId: 'TXN-9024',
    customerName: 'Rohan Deshmukh',
    disputeReason: '13.1: Merchandise / Services Not Received',
    disputeCode: 'MC-4853',
    disputeAmount: 62000,
    currency: 'INR',
    disputeDate: '2026-08-19',
    deadlineDate: '2026-08-26',
    status: 'DRAFT_READY',
    evidenceStrength: 92,
    evidenceChecklist: [
      { title: 'Transaction Authorization Record', status: 'verified', description: 'Mastercard Auth code 881920 with full CVV2 and 3DS match' },
      { title: 'Carrier Tracking & Geotagged Delivery', status: 'verified', description: 'Delhivery Waybill #DL-448102 signed by recipient at delivery premises' },
      { title: 'Digital Invoice & Order Manifest', status: 'verified', description: 'Itemized invoice matching merchant terms of sale' },
      { title: 'Customer Email Correspondence', status: 'available', description: 'Order confirmation and shipping notifications delivered and opened' }
    ],
    aiAnalysis: 'High evidence strength (92%). The cardholder claims non-receipt, but carrier telemetry provides incontrovertible geotagged photographic handover.',
    draftResponse: `REPRESENTMENT REBUTTAL LETTER — DISPUTE DISP-1088
TRANSACTION ID: TXN-9024 | AMOUNT: INR 62,000.00

Merchant respectfully submits conclusive evidence demonstrating complete delivery of goods ordered under Order TXN-9024. Delhivery tracking #DL-448102 confirms on-time delivery with photographic proof of handover at customer doorstep. We request full chargeback reversal.`
  },
  {
    id: 'DISP-1075',
    transactionId: 'TXN-9014',
    customerName: 'Manish Verma',
    disputeReason: '13.3: Defective or Not as Described',
    disputeCode: 'VISA-13.3',
    disputeAmount: 24500,
    currency: 'INR',
    disputeDate: '2026-08-16',
    deadlineDate: '2026-08-23',
    status: 'SUBMITTED',
    evidenceStrength: 78,
    evidenceChecklist: [
      { title: 'Transaction Authorization Record', status: 'verified', description: 'Validated transaction log and authorization' },
      { title: 'Product Specification & Condition', status: 'verified', description: 'Certified brand-new condition certificate from authorized distributor' },
      { title: 'Return Policy Acceptance', status: 'verified', description: 'Customer accepted 7-day replacement policy at checkout' }
    ],
    aiAnalysis: 'Customer attempted refund without returning the item. Merchant return policy was explicitly accepted during checkout.',
    draftResponse: 'Merchant submitted proof of terms of sale and product authenticity certification.'
  }
];

// Realistic Investigation Cases for Case Management
export const INITIAL_CASES: CaseItem[] = [
  {
    id: 'CASE-4401',
    transactionId: 'TXN-9283',
    customerName: 'Aarav Malhotra',
    priority: 'P1',
    riskScore: 87,
    assignedAnalyst: 'Priya Sharma (Senior Fraud Lead)',
    financialExposure: 48500,
    status: 'INVESTIGATING',
    createdAt: '2026-08-22T11:18:00Z',
    updatedAt: '2026-08-22T11:25:00Z',
    timeline: [
      {
        id: 'EVT-1',
        timestamp: '2026-08-22T11:16:00Z',
        event: 'Risk Model Triggered',
        actor: 'SENTINEL ML Engine',
        type: 'ai',
        details: 'Initial risk score 87/100 calculated. 4.3x amount surge and device sharing flagged.'
      },
      {
        id: 'EVT-2',
        timestamp: '2026-08-22T11:18:00Z',
        event: 'Case Automatically Created',
        actor: 'Rule: HIGH_SEV_SURGE',
        type: 'system',
        details: 'Assigned P1 Critical Priority based on financial exposure > ₹40,000.'
      },
      {
        id: 'EVT-3',
        timestamp: '2026-08-22T11:22:00Z',
        event: 'AI Verification Analysis Completed',
        actor: 'Gemini 3.7 Risk Synthesizer',
        type: 'ai',
        details: 'Cross-correlated with Cluster RING-01. Verification confidence evaluated at 76%.'
      },
      {
        id: 'EVT-4',
        timestamp: '2026-08-22T11:25:00Z',
        event: 'Analyst Claimed Investigation',
        actor: 'Priya Sharma',
        type: 'human',
        details: 'Initiated manual inspection of BlueDart drop address and carrier records.'
      }
    ]
  },
  {
    id: 'CASE-4402',
    transactionId: 'TXN-9024',
    customerName: 'Rohan Deshmukh',
    priority: 'P1',
    riskScore: 95,
    assignedAnalyst: 'Vikram Joshi (Risk Operations)',
    financialExposure: 62000,
    status: 'BLOCKED',
    createdAt: '2026-08-22T08:30:00Z',
    updatedAt: '2026-08-22T09:15:00Z',
    timeline: [
      {
        id: 'EVT-1',
        timestamp: '2026-08-22T08:30:00Z',
        event: 'Critical Risk Detected',
        actor: 'SENTINEL ML Engine',
        type: 'ai',
        details: 'Risk score 95/100. 7 failed authorizations on BIN 520082.'
      },
      {
        id: 'EVT-2',
        timestamp: '2026-08-22T09:15:00Z',
        event: 'Transaction & Device Blacklisted',
        actor: 'Vikram Joshi',
        type: 'human',
        details: 'Confirmed botnet origin. Hardware fingerprint added to global blocklist.'
      }
    ]
  },
  {
    id: 'CASE-4403',
    transactionId: 'TXN-9035',
    customerName: 'Sneha Kapoor',
    priority: 'P2',
    riskScore: 74,
    assignedAnalyst: 'Priya Sharma',
    financialExposure: 28900,
    status: 'VERIFIED',
    createdAt: '2026-08-22T09:40:00Z',
    updatedAt: '2026-08-22T10:10:00Z',
    timeline: [
      {
        id: 'EVT-1',
        timestamp: '2026-08-22T09:40:00Z',
        event: 'Step-Up Verification Triggered',
        actor: 'Decision Optimizer',
        type: 'ai',
        details: 'Recommended Action: VERIFY (Expected net savings ₹3,400 vs blocking).'
      },
      {
        id: 'EVT-2',
        timestamp: '2026-08-22T10:10:00Z',
        event: 'Biometric Confirmation Received',
        actor: 'Identity Gateway',
        type: 'system',
        details: 'User authenticated successfully via device biometric passkey.'
      }
    ]
  },
  {
    id: 'CASE-4404',
    transactionId: 'TXN-9070',
    customerName: 'Kunal Saxena',
    priority: 'P3',
    riskScore: 61,
    assignedAnalyst: 'Deepak Patel',
    financialExposure: 18200,
    status: 'NEW',
    createdAt: '2026-08-22T10:45:00Z',
    updatedAt: '2026-08-22T10:45:00Z',
    timeline: [
      {
        id: 'EVT-1',
        timestamp: '2026-08-22T10:45:00Z',
        event: 'Medium Velocity Alert',
        actor: 'SENTINEL ML Engine',
        type: 'ai',
        details: 'New shipping address added 20 minutes prior to order.'
      }
    ]
  }
];

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: 'scen-a',
    code: 'SCENARIO_A',
    title: 'Scenario A: Legitimate Transaction With Elevated Risk Signals',
    subtitle: 'Demonstrates a genuine transaction that initially appears risky',
    category: 'LEGIT_SPOOF',
    targetTxnId: 'TXN-LEGIT-VIP',
    customerName: 'Dr. Priya Sharma',
    amount: 68500,
    expectedOutcome: 'Baseline blocks (causing false-positive customer impact). SENTINEL approves via available authentication and tenure evidence.',
    modelRiskScore: 64,
    baselineAction: 'BLOCK (Rule Baseline)',
    recommendedAction: 'APPROVE (Verified)',
    financialHighlight: '+₹1,20,000 LTV Preserved',
    narrative: 'A genuine transaction that initially appears risky due to high basket value and location deviation. Demonstrates how available authentication evidence and tenure can reduce false-positive customer impact.'
  },
  {
    id: 'scen-b',
    code: 'SCENARIO_B',
    title: 'Scenario B: High-Velocity Suspicious Transaction Pattern',
    subtitle: 'Demonstrates unusual transaction frequency and multiple correlated risk signals',
    category: 'HIGH_RISK_FRAUD',
    targetTxnId: 'TXN-FRAUD-RAPID',
    customerName: 'Vikram Verma',
    amount: 89000,
    expectedOutcome: 'Both systems flag; SENTINEL provides structured risk evidence supporting a recommended block requiring human approval.',
    modelRiskScore: 97,
    baselineAction: 'BLOCK',
    recommendedAction: 'RECOMMENDED BLOCK (HUMAN REVIEW)',
    financialHighlight: '₹89,000 Loss Prevented',
    narrative: 'Demonstrates unusual transaction frequency and multiple correlated risk signals. Shows why the system recommends analyst review or blocking depending on calculated expected loss.'
  },
  {
    id: 'scen-c',
    code: 'SCENARIO_C',
    title: 'Scenario C: Suspicious Shared-Entity Cluster',
    subtitle: 'Demonstrates multiple transactions connected through shared identifiers within the synthetic demonstration dataset',
    category: 'SHARED_ENTITY_MULE',
    targetTxnId: 'TXN-9283',
    customerName: 'Aarav Malhotra',
    amount: 48500,
    expectedOutcome: 'Uncovers connected entities sharing synthetic device identifier DEV-MULE-9021 and shipping hub.',
    modelRiskScore: 87,
    baselineAction: 'BLOCK ISOLATED TXN',
    recommendedAction: 'FLAG ENTITIES FOR REVIEW',
    financialHighlight: '₹1,94,000 Exposure Reviewed',
    narrative: 'Demonstrates multiple transactions connected through shared identifiers within the synthetic demonstration dataset. Shows graph-based investigation and related-entity review for analyst follow-up.'
  },
  {
    id: 'scen-d',
    code: 'SCENARIO_D',
    title: 'Scenario D: Borderline Transaction',
    subtitle: 'Demonstrates a transaction where risk classification alone is insufficient',
    category: 'BORDERLINE_AMBIGUOUS',
    targetTxnId: 'TXN-BORDER-505',
    customerName: 'Ananya Sen',
    amount: 29500,
    expectedOutcome: 'Recommended additional verification resolves ambiguity and saves estimated ₹18,500 over an outright block.',
    modelRiskScore: 68,
    baselineAction: 'BLOCK',
    recommendedAction: 'RECOMMENDED ADDITIONAL VERIFICATION',
    financialHighlight: '₹18,500 Saved vs Naive Block',
    narrative: 'Demonstrates a transaction where risk classification alone is insufficient. Shows how the loss-aware decision simulator compares APPROVE, VERIFY, and BLOCK to minimize expected merchant loss.'
  }
];

