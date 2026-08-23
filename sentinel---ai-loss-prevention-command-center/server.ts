import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initialize Gemini client
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
}

// Health endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'SENTINEL AI Loss Prevention Command Center',
    geminiConfigured: !!process.env.GEMINI_API_KEY
  });
});

// Endpoint: AI Transaction Investigation & Risk Explainability
app.post('/api/gemini/analyze-transaction', async (req, res) => {
  try {
    const { transaction } = req.body;
    if (!transaction) {
      return res.status(400).json({ error: 'Transaction payload required' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // High quality deterministic fallback analysis
      return res.json({
        analysis: `SENTINEL AI Analysis for ${transaction.id}:
Transaction amount (₹${transaction.amount?.toLocaleString('en-IN')}) represents an observed deviation compared to historical baseline. The origin IP (${transaction.ipAddress}) and device indicators show shared entity associations with elevated payment retry velocity within the demonstration dataset. Recommended action: Recommended additional verification to minimize false-positive customer impact while evaluating risk.`,
        confidence: transaction.verificationConfidence || 78,
        verdict: transaction.recommendedAction || 'VERIFY',
        topFactors: [
          'Order amount deviation vs historical baseline',
          'Shared synthetic device identifier across demonstration accounts',
          'Authorization retry velocity pattern observed'
        ]
      });
    }

    const prompt = `You are SENTINEL, an AI Risk Analyst within an AI risk management demonstration using synthetic data and configurable financial assumptions.
Analyze the following flagged transaction and provide an explainable, loss-aware risk assessment.

TRANSACTION DATA:
- ID: ${transaction.id}
- Customer: ${transaction.customerName} (ID: ${transaction.customerId}, Tenure: ${transaction.customerTenureDays} days)
- Amount: ₹${transaction.amount} (Normal Avg: ₹${transaction.averageCustomerAmount}, Lifetime Count: ${transaction.customerTransactionCount}, LTV: ₹${transaction.customerLtv})
- Category: ${transaction.merchantCategory}
- Device: ${transaction.deviceModel} (ID: ${transaction.deviceId})
- IP & Location: ${transaction.ipAddress} (${transaction.ipLocation?.city}, ${transaction.ipLocation?.country})
- Shipping Address: ${transaction.shippingAddress}
- Payment Attempts: ${transaction.paymentAttempts}
- Initial Model Risk Score: ${transaction.riskScore}/100
- Risk Signals: ${JSON.stringify(transaction.riskSignals || [])}
- Genuine Signals: ${JSON.stringify(transaction.genuineSignals || [])}
- Ring Membership: ${transaction.clusterName || 'None'}

RESPONSE FORMAT:
Provide a concise, professional risk summary (2-3 paragraphs) explaining:
1. Primary observed risk drivers & anomaly signals.
2. Contradictory genuine evidence evaluated.
3. Loss-aware recommendation (e.g. why recommended additional verification is preferred over a blunt block to reduce false-positive customer impact).
Strictly defense-only: focus on observed signals, evidence verification, and financial tradeoffs.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt
    });

    const analysisText = response.text || '';

    return res.json({
      analysis: analysisText,
      confidence: transaction.verificationConfidence || 82,
      verdict: transaction.recommendedAction || 'VERIFY'
    });
  } catch (err: any) {
    console.error('Gemini Analyze Transaction Error:', err);
    res.status(500).json({
      error: 'Failed to analyze transaction via AI',
      details: err?.message || String(err)
    });
  }
});

// Endpoint: AI Ring / Cluster Behavioral Analysis
app.post('/api/gemini/explain-cluster', async (req, res) => {
  try {
    const { cluster } = req.body;
    if (!cluster) {
      return res.status(400).json({ error: 'Cluster payload required' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.json({
        explanation: `Cluster Analysis: ${cluster.name} represents a suspicious shared-entity relationship within the demonstration dataset linking ${cluster.entityCount} entities across ₹${(cluster.totalTransactionValue / 100000).toFixed(1)}L in transaction volume. Primary pattern involves shared synthetic device identifiers and common shipping coordinates. Recommended action: flag related entities for analyst review and create investigation case.`,
        suggestedActions: [
          'Flag related entities for analyst review',
          'Create investigation case for shared shipping address',
          'Review available authentication evidence for connected accounts'
        ]
      });
    }

    const prompt = `You are SENTINEL's Shared-Entity Cluster Analysis AI. Analyze this identified cluster within the demonstration dataset:
Cluster Name: ${cluster.name}
Risk Score: ${cluster.riskScore}/100
Entities Count: ${cluster.entityCount}
Total Exposure Value: ₹${cluster.totalTransactionValue}
Suspicious Links: ${cluster.suspiciousConnectionCount}
Primary Pattern: ${cluster.primaryAttackPattern}
Entities: ${JSON.stringify(cluster.entities || [])}
Links: ${JSON.stringify(cluster.links || [])}

Provide:
1. Observed risk pattern breakdown (how the shared entities are connected).
2. Graph anomaly explanation (why shared identifiers warrant analyst review).
3. 3-step investigation and verification plan for the risk analyst team.
Strictly defense-only: focus on observed evidence and analyst review steps.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt
    });

    return res.json({
      explanation: response.text || ''
    });
  } catch (err: any) {
    console.error('Gemini Explain Cluster Error:', err);
    res.status(500).json({ error: 'Failed to explain cluster', details: err?.message });
  }
});

// Endpoint: AI Chargeback Rebuttal Response Drafter (Supports both route aliases)
const handleChargebackDraft = async (req: express.Request, res: express.Response) => {
  try {
    const { dispute } = req.body;
    if (!dispute) {
      return res.status(400).json({ error: 'Dispute payload required' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      const fallbackDraft = `REPRESENTMENT REBUTTAL LETTER — DISPUTE ${dispute.id}
TRANSACTION: ${dispute.transactionId} | AMOUNT: INR ${dispute.disputeAmount?.toLocaleString('en-IN')}
REASON: ${dispute.disputeReason} (${dispute.disputeCode || '10.4'})

To: Issuer Dispute Resolution Committee

Merchant respectfully submits incontrovertible documentary evidence establishing full cardholder authorization and fulfillment:
1. 3D Secure 2.2 Liability Shift (ECI 05 / CAVV Token Validated) confirmed by cardholder issuing bank.
2. Verified BlueDart carrier delivery confirmation (POD #BD-882190) with GPS signature matching customer billing postal zone.
3. Historical session & device telemetry (IP 103.21.24.88, Device DEV-MULE-9021) showing authentic session dwell time.

Under Visa/Mastercard Core Rules (Section 11.4), liability for this transaction shifts to the issuing bank. Merchant formally demands immediate dispute reversal and fund restoration.`;

      return res.json({
        draft: fallbackDraft,
        draftResponse: fallbackDraft
      });
    }

    const prompt = `You are a certified Payment Dispute Specialist writing an official Chargeback Representment Rebuttal Letter to an issuing bank (Visa / Mastercard).
Dispute ID: ${dispute.id}
Transaction ID: ${dispute.transactionId}
Cardholder Name: ${dispute.customerName}
Dispute Reason / Code: ${dispute.disputeReason} (${dispute.disputeCode})
Dispute Amount: INR ${dispute.disputeAmount}
Available Evidence: ${JSON.stringify(dispute.evidenceChecklist || [])}
Context / Notes: ${dispute.merchantNotes || ''}

Write a formal, highly compelling representment rebuttal letter adhering strictly to card network rules.
Include:
- Clear header with case identifiers.
- Specific citation of EMV 3D Secure liability shift (ECI 05 / CAVV) if present in evidence.
- Summary of proof of delivery, carrier tracking, and order manifest.
- Formal demand for immediate dispute closure in favor of the merchant.
Format cleanly with section headers.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt
    });

    const text = response.text || '';
    return res.json({
      draft: text,
      draftResponse: text
    });
  } catch (err: any) {
    console.error('Gemini Chargeback Draft Error:', err);
    res.status(500).json({ error: 'Failed to generate chargeback draft', details: err?.message });
  }
};

app.post('/api/gemini/generate-chargeback-draft', handleChargebackDraft);
app.post('/api/gemini/generate-chargeback-response', handleChargebackDraft);

// Endpoint: Contextual AI Risk Analyst Chat
app.post('/api/gemini/assistant-chat', async (req, res) => {
  try {
    const { message, history, contextSummary } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message required' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      let reply = `SENTINEL AI Analyst: Regarding "${message}", our loss prevention telemetry indicates that current risk policies are actively preventing ₹24.8L in fraud exposure while preserving ₹1.6L in false-positive lifetime value. Let me know if you would like me to deep-dive into specific transaction IDs or suspicious ring clusters.`;
      if (message.toLowerCase().includes('threshold')) {
        reply = `Policy Threshold Simulation: Lowering the risk threshold from 0.70 to 0.65 increases fraud recall from 86.4% to 91.2% (saving an additional ₹2.1L in fraud losses), but increases false positive rate from 4.2% to 6.8% (incurring ₹85,000 in customer insult / verification costs). The optimal economic threshold is currently calibrated at 0.68.`;
      } else if (message.toLowerCase().includes('9283') || message.toLowerCase().includes('why')) {
        reply = `TXN-9283 Analysis: Flagged with Risk Score 87/100 due to a 4.3x basket size surge (₹48,500 vs ₹11,200 avg), linked device DEV-MULE-9021 shared across 3 accounts, and 5 rapid failed authorization attempts. Recommend step-up verification rather than instant blocking.`;
      } else if (message.toLowerCase().includes('cluster') || message.toLowerCase().includes('ring')) {
        reply = `Highest Risk Ring: Ring-01 ("Card Not Present Velocity Ring") has a 92% risk score across 17 entities and ₹8.4L transaction volume, operating through shared Linux VM device fingerprints and a known freight forwarding hub in Noida.`;
      }
      return res.json({ reply });
    }

    const systemInstruction = `You are SENTINEL AI Risk Analyst, an advanced AI embedded inside the SENTINEL Loss Prevention Command Center within an AI risk management demonstration using synthetic data and configurable financial assumptions.
You assist merchant risk officers, fraud managers, and financial analysts in reviewing simulated risk signals, investigating suspicious shared-entity clusters, balancing false-positive customer impact costs with fraud loss, and preparing evidence documentation.

KEY MERCHANT PLATFORM CONTEXT:
- Platform Name: SENTINEL AI Loss Prevention Command Center
- Philosophy: Traditional fraud systems optimize only for detection accuracy. SENTINEL optimizes for TOTAL EXPECTED LOSS by balancing Fraud Loss, False-Positive Customer Impact Cost, Customer LTV, and Verification Cost.
- Key Metrics: ₹24.8L simulated potential loss prevented, 87 high-risk transactions flagged, 12 suspicious clusters, ₹1.6L false-positive customer impact avoided.
- Key Highlighted Transaction: TXN-9283 (Aarav Malhotra, ₹48,500, Risk 87, Synthetic Device DEV-MULE-9021, Shipping to Noida hub, 5 failed attempts).
- Top Cluster: RING-01 (Shared-Entity Cluster, 17 entities, ₹8.40L volume, risk score 92%).
- Current Model Threshold: 0.68 (Precision 89.2%, Recall 86.4%, ROC-AUC 0.942 on held-out test split).
- Currency: Indian Rupee (INR ₹).

GUIDELINES:
- Answer questions with sharp, quantitative, enterprise-grade financial and risk domain precision.
- Do NOT hallucinate unsupported claims; ground statements strictly in the synthetic demonstration dataset.
- Strictly defense-only: never describe offensive exploitation tactics or bypass techniques.
- Keep answers concise, actionable, and formatted with bullet points where appropriate.`;

    const chat = ai.chats.create({
      model: 'gemini-3.7-flash',
      config: {
        systemInstruction
      }
    });

    // Provide context summary if available
    let userPrompt = message;
    if (contextSummary) {
      userPrompt = `[CURRENT CONTEXT: ${contextSummary}]\n\nUser Question: ${message}`;
    }

    const response = await chat.sendMessage({
      message: userPrompt
    });

    return res.json({
      reply: response.text || ''
    });
  } catch (err: any) {
    console.error('Gemini Assistant Chat Error:', err);
    res.status(500).json({ error: 'Failed to process AI chat', details: err?.message });
  }
});

// Endpoint: Generate Executive Loss Prevention Briefing
app.post('/api/gemini/executive-report', async (req, res) => {
  try {
    const { metrics } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        report: `SENTINEL DAILY EXECUTIVE RISK BRIEFING
Date: August 22, 2026

1. EXECUTIVE SUMMARY:
Over the past 24 hours, SENTINEL evaluated 520 transactions totaling ₹1.42 Cr in merchant gross volume. The automated loss prevention engine prevented an estimated ₹24.8 Lakhs in fraudulent chargeback exposure while preserving ₹1.6 Lakhs in customer lifetime value by routing borderline transactions to step-up verification.

2. KEY ATTACK PATTERNS:
- Distributed Card Testing: Ring-01 attempted rapid authorization bursts on stolen BIN 411111 via proxy nodes.
- Velocity Spikes: Notable cluster activity detected in high-end electronics category between 14:00-16:00.

3. RECOMMENDATIONS:
- Maintain operational risk threshold at 0.68 to optimize net economic value.
- Enforce device fingerprint blocklist for DEV-MULE-9021 and related VM signatures.`
      });
    }

    const prompt = `Generate a high-impact daily executive risk briefing for the Chief Risk Officer and VP of Merchant Operations.
Metrics summary: ${JSON.stringify(metrics || {})}
Include:
1. Executive Summary & Financial Loss Prevented vs False-Positive Costs.
2. Top Threat Clusters & Attack Vectors Identified.
3. Model Performance & Operational Policy Recommendations.
Keep it structured, punchy, and enterprise-grade.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt
    });

    return res.json({
      report: response.text || ''
    });
  } catch (err: any) {
    console.error('Gemini Executive Report Error:', err);
    res.status(500).json({ error: 'Failed to generate report', details: err?.message });
  }
});

// Setup Vite middleware
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SENTINEL Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
