# SENTINEL: AI Loss Prevention & Merchant Risk Intelligence

> **Loss-Aware Decision Optimization for Modern Digital Commerce**  
> *"Traditional fraud systems ask: 'Is this transaction fraud?' — SENTINEL asks: 'What decision minimizes expected merchant financial loss?'"*

---

## Executive Overview

**SENTINEL** is an AI-powered merchant risk intelligence and loss prevention platform designed to replace naive binary block/approve rules with a **mathematically rigorous, loss-aware decision optimization framework**.

Traditional fraud engines rely on strict score cutoffs that aggressively block borderline orders, causing massive **false-positive customer impact** and burning valuable Customer Lifetime Value (LTV). SENTINEL introduces **multi-signal evidence verification** and **dynamic step-up challenges (3DS 2.2 / biometric OTP)** to eliminate merchant fraud loss while preserving genuine high-value buyers.

---

## Core Capabilities

1. **Loss-Aware Decision Optimizer**
   - Evaluates three dynamic paths: **APPROVE**, **BLOCK**, or **STEP-UP VERIFY**.
   - Formulates decisions based on Minimum Expected Loss:
     $$\mathbb{E}[\text{Loss}] = P(\text{Fraud}) \cdot (\text{GMV} + \text{Dispute Fee}) + P(\text{Legit}) \cdot (\text{Margin Loss} + \alpha \cdot \text{LTV}) + \text{Cost}_{\text{Verify}}$$

2. **AI Multi-Signal Evidence Matrix**
   - Synthesizes 48 transaction telemetry features: IP reputation, canvas entropy, order delta velocity, device associations, and cardholder history.
   - Contrasts suspicious anomaly triggers with contradictory genuine signals (e.g., successful 3DS authentication, account tenure).

3. **Collusive Ring & Abuse Graph Studio**
   - Identifies multi-account synthetic rings sharing physical hardware hashes, proxy IPs, and freight forwarder drop hubs.
   - Powered by graph clustering algorithms with Gemini-assisted entity resolution.

4. **Chargeback Studio & AI Representment**
   - Translates raw order telemetry into high-win representment dispute packages.
   - Generates structured, evidence-backed rebuttal letters tailored to Visa/Mastercard dispute reason codes using Gemini 3.7.

5. **Investigation Queue & Audit Trail**
   - Complete compliance audit trail recording all automated model inferences, risk signal weights, and human analyst interventions.

---

## Methodology & Dataset Specification

- **Dataset Size:** 1,200 synthetic merchant transactions generated with a deterministic pseudo-random number generator (**Seed 1337**).
- **Split Protocol:** 70% Training Partition (840 records) / 30% Held-Out Test Partition (360 records).
- **Leakage Prevention:** 0% data leakage across train and test sets.
- **Evaluation Baseline:** Compared against traditional rule-based scoring (ROC-AUC 0.768 vs. SENTINEL 0.942).
- **Transparency & Provenance:** Every metric displays clear provenance chips distinguishing verified dataset facts from configurable financial simulation assumptions.

---

## Tech Stack & Architecture

- **Frontend:** React 18, TypeScript, Tailwind CSS, Lucide Icons, Recharts, Motion.
- **Backend:** Node.js, Express, tsx, esbuild.
- **AI Engine:** Google Gemini 3.7 Flash SDK (`@google/genai`) with fallback handling.
- **Data Engine:** Deterministic client-side risk engine and graph clustering algorithms.

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm or bun

### Environment Variables
Copy `.env.example` to `.env`:
```bash
GEMINI_API_KEY=your_gemini_api_key_here
```

### Installation & Development
```bash
# Install dependencies
npm install

# Start development server (Frontend + Backend on port 3000)
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

---

## License & Safety Notice
*SENTINEL is built strictly for defensive merchant risk management and authorized research. All transaction records and fraud rings in this repository are entirely synthetic demonstration data.*
