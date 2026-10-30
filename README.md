# ⚖️ LegalEase – AI Legal Intelligence & Citizen Guidance Platform

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> **Demystifying Indian Law for Citizens & Youth (18–30)**  
> An open-source, vendor-agnostic legal technology application that provides real-time statutory triage, fraud risk analysis, contract review, fillable legal drafting, and multilingual speech assistance under updated Indian statutory codes (**Bharatiya Nyaya Sanhita 2023**, **Model Tenancy Act**, **IT Act 2000**, and **Consumer Protection Act 2019**).

---

## 🌟 Key Capabilities

### 1. 💬 AI Legal Advisor (Voice + Multilingual)
- Interactive conversational legal guide tuned for everyday disputes.
- Real-time **Speech-to-Text** input and **Text-to-Speech** reading in **English**, **हिन्दी (Hindi)**, and **मराठी (Marathi)**.
- Step-by-step guidance referencing exact statutory authorities (e-Daakhil, Cybercrime Portal, DLSA, Lok Adalat).

### 2. 🔍 Statutory Issue Diagnosis & Action Plan
- Converts ambiguous citizen grievances into actionable, structured roadmaps.
- Identifies relevant Indian laws, Section numbers, priority urgency rating, and lawyer consultation thresholds.
- **1-Click Copy** and summary download for legal proceedings.

### 3. 🛡️ AI Cyber Scam & Fraud Risk Radar
- Detects fraudulent communications (UPI reverse-payment scams, fake job tasks, lottery schemes, power disconnection threats, APK malware).
- Computes an immediate **Threat Severity Score (0–100%)** with psychological manipulation breakdowns.
- Direct reporting instructions for the **1930 Citizen Helpline** and [cybercrime.gov.in](https://cybercrime.gov.in).

### 4. 📄 Contract & Agreement Clause Intelligence
- Analyzes residential tenancy agreements, employment offers, NDAs, and service agreements.
- Flags one-sided penalty terms, unliquidated damages, and hidden obligations.
- Contextual Document Q&A to interrogate specific clauses before signing.

### 5. 📝 Interactive Fillable Legal Notices & Templates
- Pre-configured legal demand letters:
  - Security Deposit Refund Demand Letter
  - Tenancy Termination Notice
  - Urgent Maintenance Request
  - Defective Product Consumer Grievance
  - RTI Application (Section 6(1) RTI Act 2005)
  - Cybercrime Complaint Draft
- Live in-browser editing, instant clipboard copy, and print-ready export.

---

## 🏗️ Architecture & Engineering Highlights

```
LegalEase/
├── src/
│   ├── components/
│   │   ├── layout/            # Navbar, Footer, and global layouts
│   │   ├── ui/                # Radix UI + Tailwind design primitives
│   │   ├── ApiConfigModal.tsx # Dynamic in-app AI provider configurator
│   │   ├── DocumentAnalyzer.tsx # Document inspection & contract Q&A
│   │   ├── LanguageSelector.tsx # Multilingual locale switcher (EN, HI, MR)
│   │   └── LegalChatbot.tsx   # Conversational engine with speech synthesis
│   ├── contexts/
│   │   ├── AuthContext.tsx    # Local-first session manager & demo login
│   │   └── LanguageContext.tsx# i18n translation dictionary & state
│   ├── pages/
│   │   ├── Index.tsx          # Command center landing page
│   │   ├── GetHelp.tsx        # Unified 4-mode legal intelligence hub
│   │   ├── Templates.tsx      # Fillable statutory notices & drafts
│   │   ├── Topics.tsx         # Legal topic directory
│   │   ├── LegalBridge.tsx    # Verified pro bono & legal aid directory
│   │   └── About.tsx          # Technical architecture & project values
│   ├── services/
│   │   ├── aiService.ts       # Multi-provider LLM caller + offline rule engine
│   │   └── storageService.ts  # Local-first persistence & JSON export
│   └── index.css              # Custom styling tokens & scrollbars
├── .env.example               # Credentials setup template
├── vite.config.ts             # Bundler configuration
└── package.json
```

- **Zero Cloud Vendor Lock-In**: Completely decoupled from proprietary BaaS backends (Supabase/Lovable).
- **Universal Multi-Provider LLM Integration**: Connects directly to Google Gemini 1.5/2.0 Flash, OpenAI, or Groq with client-side credential configuration.
- **Dual-Layer Knowledge Engine**: Includes an offline-resilient Indian legal knowledge graph that guarantees 100% uptime without external API failures.
- **Local-First Data Resilience**: User chats, analysis records, and bookmarks persist in `localStorage` with full JSON backup export.

---

## 🚀 Quickstart & Setup

### 1. Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- npm (installed with Node)

### 2. Installation
Clone the repository and install dependencies:

```bash
git clone https://github.com/Khanasjad27/LegalEase.git
cd LegalEase
npm install
```

### 3. Configure Your AI Credentials
Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Open `.env` and add your preferred provider credentials:

```env
# Google Gemini (Free API key at https://aistudio.google.com/app/apikey)
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

*(Note: If no key is configured, LegalEase automatically runs on its built-in offline Indian Legal Knowledge Engine).*

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:8080](http://localhost:8080) in your browser.

### 5. Production Build
```bash
npm run build
```

---

## 🛡️ Privacy & Compliance
- **Zero Remote Logging**: No citizen queries or uploaded documents are stored on third-party servers.
- **Client-Side Processing**: Documents and speech are processed directly within the user's browser.
- **Legal Disclaimer**: LegalEase provides legal literacy and informational triage, not an attorney-client relationship.

---

## 📄 License
This project is licensed under the MIT License.