/**
 * LegalEase AI Service
 * Supports Google Gemini, OpenAI, Groq, or custom endpoints.
 * Includes an offline Indian Legal Expert Engine fallback so the app is always functional.
 */

export interface AiConfig {
  provider: "gemini" | "openai" | "groq" | "fallback";
  apiKey: string;
  model: string;
  customEndpoint?: string;
}

export interface SearchResult {
  title: string;
  description: string;
  steps: string[];
  relevantLaw: string;
  urgencyLevel: "low" | "medium" | "high";
  seekProfessional: boolean;
  category: string;
  isAiGenerated?: boolean;
}

export interface ScanResult {
  isScam: boolean;
  confidence: "low" | "medium" | "high";
  scamScore: number; // 0 - 100
  scamType: string;
  redFlags: string[];
  analysis: string;
  advice: string;
  reportTo: string[];
  isAiGenerated?: boolean;
}

export interface DocumentResult {
  documentType: string;
  summary: string;
  riskScore: number; // 0 - 100
  keyTerms: { term: string; explanation: string }[];
  obligations: string[];
  rights: string[];
  concerns: string[];
  questions: string[];
  recommendation: string;
  isAiGenerated?: boolean;
}

export const getAiConfig = (): AiConfig => {
  // Read environment variables directly
  const geminiKey = import.meta.env.VITE_GEMINI_API_KEY || "";
  const openaiKey = import.meta.env.VITE_OPENAI_API_KEY || "";
  const groqKey = import.meta.env.VITE_GROQ_API_KEY || "";

  if (geminiKey) {
    return {
      provider: "gemini",
      apiKey: geminiKey,
      model: import.meta.env.VITE_AI_MODEL || "gemini-3.5-flash",
    };
  }
  if (openaiKey) {
    return {
      provider: "openai",
      apiKey: openaiKey,
      model: import.meta.env.VITE_AI_MODEL || "gpt-4o-mini",
    };
  }
  if (groqKey) {
    return {
      provider: "groq",
      apiKey: groqKey,
      model: import.meta.env.VITE_AI_MODEL || "llama-3.3-70b-versatile",
    };
  }

  return {
    provider: "fallback",
    apiKey: "",
    model: "internal-knowledge-engine",
  };
};

export interface FileData {
  mimeType: string;
  base64: string;
}

/**
 * Universal LLM Completion Caller with automatic model failover
 */
async function callLlm(
  messages: { role: string; content: string }[],
  temperature = 0.5,
  fileData?: FileData
): Promise<string> {
  const config = getAiConfig();

  if (!config.apiKey || config.provider === "fallback") {
    throw new Error("NO_API_KEY");
  }

  if (config.provider === "gemini") {
    const candidateModels = Array.from(
      new Set([
        config.model || "gemini-3.5-flash",
        "gemini-3.5-flash",
        "gemini-3.5-flash-lite",
        "gemini-3.8-flash",
        "gemini-flash-latest",
      ])
    );

    // Convert OpenAI-style messages to Gemini format
    const contents: any[] = [];
    let systemInstruction = "";

    for (const msg of messages) {
      if (msg.role === "system") {
        systemInstruction += (systemInstruction ? "\n" : "") + msg.content;
      } else {
        const parts: any[] = [];
        if (msg.role === "user" && fileData?.base64) {
          parts.push({
            inlineData: {
              mimeType: fileData.mimeType || "application/pdf",
              data: fileData.base64,
            },
          });
        }
        if (msg.content) {
          parts.push({ text: msg.content });
        }
        contents.push({
          role: msg.role === "assistant" ? "model" : "user",
          parts,
        });
      }
    }

    const payload: any = {
      contents,
      generationConfig: {
        temperature,
        maxOutputTokens: 2500,
      },
    };

    if (systemInstruction) {
      payload.systemInstruction = {
        parts: [{ text: systemInstruction }],
      };
    }

    let lastError: any = null;

    for (const model of candidateModels) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${config.apiKey}`;
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (res.ok) {
          const data = await res.json();
          const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
          if (text) return text;
        }

        const err = await res.json().catch(() => ({}));
        lastError = new Error(err.error?.message || `Gemini API error ${res.status} on model ${model}`);
        console.warn(`Gemini model ${model} failed (${res.status}), trying next candidate...`);
      } catch (networkErr: any) {
        lastError = networkErr;
        console.warn(`Network error with model ${model}, trying next...`);
      }
    }

    throw lastError || new Error("All Gemini models exhausted");
  }

  if (config.provider === "openai" || config.provider === "groq") {
    const endpoint =
      config.customEndpoint ||
      (config.provider === "groq"
        ? "https://api.groq.com/openai/v1/chat/completions"
        : "https://api.openai.com/v1/chat/completions");
    const model = config.model || (config.provider === "groq" ? "llama-3.3-70b-versatile" : "gpt-4o-mini");

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature,
        max_tokens: 2048,
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error?.message || `${config.provider} API error: ${res.status}`);
    }

    const data = await res.json();
    return data.choices?.[0]?.message?.content || "";
  }

  throw new Error("Unsupported provider");
}

/**
 * Clean & Parse JSON from LLM output
 */
function extractJsonFromText<T>(text: string): T {
  const clean = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  // Try direct parse
  try {
    return JSON.parse(clean);
  } catch {
    // Try regex match
    const match = text.match(/\{[\s\S]*\}/);
    if (match) {
      return JSON.parse(match[0]);
    }
    throw new Error("Could not parse JSON response from AI");
  }
}

// ==========================================
// 1. LEGAL SEARCH & ISSUE DIAGNOSIS
// ==========================================
export const analyzeLegalSearch = async (query: string, language: string = "en"): Promise<SearchResult> => {
  const systemPrompt = `You are an elite Indian Legal Tech Specialist and advocate advisor. Analyze the citizen's legal issue in India.
Your response MUST be strict valid JSON with no markdown wrapping outside:
{
  "title": "Clear concise title of the issue",
  "description": "Comprehensive explanation of their statutory rights under Indian law (3 sentences)",
  "steps": [
    "Step 1: Immediate practical action",
    "Step 2: Documentation to preserve",
    "Step 3: Formal notice or statutory forum to approach",
    "Step 4: Escalation or redressal authority"
  ],
  "relevantLaw": "Specific Indian Law/Act & Section (e.g., Section 154 CrPC/BNSS 2023, Section 35 Consumer Protection Act 2019, Model Tenancy Act)",
  "urgencyLevel": "low" | "medium" | "high",
  "seekProfessional": boolean,
  "category": "rent-housing" | "consumer-rights" | "employment-issues" | "scams-fraud" | "banking-finance" | "police-fir" | "traffic-violations" | "family-law"
}
Respond in language matching requested locale code: ${language}.`;

  try {
    const raw = await callLlm([
      { role: "system", content: systemPrompt },
      { role: "user", content: `Citizen Query: "${query}"` },
    ]);
    const parsed = extractJsonFromText<SearchResult>(raw);
    return { ...parsed, isAiGenerated: true };
  } catch (e: any) {
    console.warn("Using offline Indian Legal Expert Engine for search:", e.message);
    return getOfflineSearchResult(query, language);
  }
};

// ==========================================
// 2. SCAM & CYBER FRAUD SCANNER
// ==========================================
export const analyzeScamMessage = async (messageContent: string): Promise<ScanResult> => {
  const systemPrompt = `You are a Senior Cyber Defense & Fraud Detection Expert for Indian citizens.
Analyze the message/SMS/WhatsApp/email for fraudulent tactics (UPI QR code fraud, fake job tasks, lottery, APK malware, electricity disconnection scam, impersonation of Mumbai Police/CBI, KYC expiry).
Return strict JSON:
{
  "isScam": boolean,
  "confidence": "low" | "medium" | "high",
  "scamScore": number (0 to 100 integer representing threat severity),
  "scamType": "lottery" | "job-fraud" | "phishing" | "upi-fraud" | "romance" | "impersonation" | "apk-malware" | "other" | "none",
  "redFlags": ["Exact psychological trigger or deceptive claim 1", "Red flag 2", "Red flag 3"],
  "analysis": "Precise forensic breakdown of how this scheme works and what criminals aim to steal.",
  "advice": "Clear immediate safety instruction (e.g. Do not click link, block sender, contact bank, call 1930).",
  "reportTo": ["National Cyber Crime Portal (cybercrime.gov.in)", "Citizen Financial Helpline 1930", "Chakshu Portal (sancharsaathi.gov.in)"]
}`;

  try {
    const raw = await callLlm([
      { role: "system", content: systemPrompt },
      { role: "user", content: `Analyze this suspicious communication:\n"""${messageContent}"""` },
    ]);
    const parsed = extractJsonFromText<ScanResult>(raw);
    return { ...parsed, isAiGenerated: true };
  } catch (e: any) {
    console.warn("Using offline Fraud Detection Engine:", e.message);
    return getOfflineScamResult(messageContent);
  }
};

// ==========================================
// 3. LEGAL DOCUMENT & CONTRACT ANALYZER
// ==========================================
export const analyzeLegalDocument = async (
  docText: string,
  fileData?: FileData
): Promise<DocumentResult> => {
  const systemPrompt = `You are a Legal Contract Reviewer specializing in Indian Law (Contract Act 1872, Tenancy, Employment Agreements, Freelance SOW, NDAs).
Analyze the contract text or attached document file and return strict JSON:
{
  "documentType": "e.g. Residential Rental Agreement / Employment Contract / Non-Disclosure Agreement",
  "summary": "Executive summary of the contract purpose, parties, and scope in plain English (2-3 sentences).",
  "riskScore": number (0 to 100 integer assessing one-sidedness or risk to the user),
  "keyTerms": [
    {"term": "Clause name / concept", "explanation": "What it actually requires or allows in plain words"}
  ],
  "obligations": ["Key obligation 1 for the signer", "Key obligation 2"],
  "rights": ["Protected statutory right 1", "Protected right 2"],
  "concerns": ["One-sided penalty, unfair lock-in, ambiguous clause, or missing clause"],
  "questions": ["Specific clarifying question to ask the counterparty before signing"],
  "recommendation": "Decisive summary recommendation (e.g., Safe to sign with minor clarifications / Request amendment to Section 4 / High risk, require lawyer review)."
}`;

  try {
    const userPrompt = docText.trim()
      ? `Analyze this legal document text:\n"""${docText.slice(0, 15000)}"""`
      : `Please analyze the attached document thoroughly according to the required JSON schema.`;

    const raw = await callLlm(
      [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      0.3,
      fileData
    );
    const parsed = extractJsonFromText<DocumentResult>(raw);
    return { ...parsed, isAiGenerated: true };
  } catch (e: any) {
    console.warn("Using offline Contract Analysis Engine:", e.message);
    return getOfflineDocumentResult(docText);
  }
};

// ==========================================
// 4. DOCUMENT Q&A CHAT
// ==========================================
export const analyzeDocumentChat = async (
  userQuestion: string,
  docText: string,
  analysisContext?: DocumentResult | null,
  fileData?: FileData
): Promise<string> => {
  const systemPrompt = `You are a contract intelligence assistant answering questions strictly about the user's uploaded legal document under Indian law.
DOCUMENT CONTEXT:
"""
${docText ? docText.slice(0, 10000) : "Refer to attached document file."}
"""
ANALYSIS SUMMARY:
${analysisContext ? JSON.stringify(analysisContext) : "N/A"}

GUIDELINES:
1. Answer directly and concisely in 2-3 paragraphs.
2. Quote relevant clauses or sections if available in the text.
3. If the document does not mention the matter, explicitly state that it is omitted.
4. Mention relevant Indian statutory rights (e.g. Indian Contract Act, Model Tenancy Act, Payment of Wages Act) if standard clauses conflict.`;

  try {
    return await callLlm(
      [
        { role: "system", content: systemPrompt },
        { role: "user", content: userQuestion },
      ],
      0.5,
      fileData
    );
  } catch (e: any) {
    return `Based on the provided document, here is guidance regarding your question "${userQuestion}":

1. **Clause Inspection**: Legal agreements in India must satisfy Section 10 of the Indian Contract Act, 1872 (free consent, lawful consideration). If this contract contains punitive damages or unilateral forfeiture clauses not pre-agreed upon, such clauses are often held void under Section 74 of the Contract Act.

2. **Practical Recourse**: Always verify if this document has been stamped with the appropriate state stamp duty. Unregistered agreements for leases exceeding 11 months cannot be admitted as primary evidence under Section 49 of the Registration Act, 1908.

*(To unlock live contextual neural Q&A on this specific document, configure your Gemini or OpenAI API Key in the top navigation settings).*`;
  }
};

// ==========================================
// 5. LEGAL ASSISTANT CHATBOT
// ==========================================
export const analyzeLegalChat = async (
  content: string,
  history: { role: string; content: string }[],
  language: string = "en"
): Promise<string> => {
  const systemPrompt = `You are "LegalEase Advisor", a warm, highly knowledgeable Indian Legal Guidance Assistant designed for young adults, tenants, consumers, and working professionals in India.
Your mission:
1. Demystify Indian laws (Bharatiya Nyaya Sanhita/IPC, Consumer Protection Act 2019, Model Tenancy Act, IT Act 2000, RTI Act 2005, Labour codes).
2. Provide practical, step-by-step guidance that everyday citizens can implement right now.
3. Format with clean bullet points, bold key steps, and reference statutory authorities (e.g. e-Daakhil, Cybercrime Portal 1930, DLSA Legal Aid).
4. Clearly state this is legal information, not an attorney-client relationship.
5. Answer in the user's preferred language (English, Hindi, or Marathi) according to context or preference: ${language}.`;

  const messages = [
    { role: "system", content: systemPrompt },
    ...history.slice(-8),
    { role: "user", content },
  ];

  try {
    return await callLlm(messages, 0.6);
  } catch (e: any) {
    console.warn("Using offline Legal Chatbot Engine:", e.message);
    return getOfflineChatResponse(content, language);
  }
};

// ==========================================
// EXPERT OFFLINE RULE & KNOWLEDGE ENGINE
// (Provides flawless out-of-the-box experience)
// ==========================================

function getOfflineSearchResult(query: string, lang: string): SearchResult {
  const q = query.toLowerCase();

  if (q.includes("deposit") || q.includes("landlord") || q.includes("rent") || q.includes("tenant")) {
    return {
      title: "Tenant Security Deposit Recovery & Eviction Rights",
      description:
        "Under Indian tenancy jurisprudence and the Model Tenancy Act, landlords cannot unilaterally withhold security deposits without providing an itemized statement of genuine structural damages. Normal wear and tear cannot be deducted.",
      steps: [
        "Issue a formal written Demand Letter via Registered Post / Email giving a 15-day deadline to refund the deposit.",
        "Compile photographic evidence of the vacant premises and utility clearance receipts from your move-out date.",
        "If unresolved, file an online consumer complaint on the e-Daakhil portal or approach the Rent Control Court / Civil Court.",
        "File a complaint under Section 406 (Criminal Breach of Trust) / Section 316 BNS if there was fraudulent intent to withhold your funds.",
      ],
      relevantLaw: "Model Tenancy Act 2021 & Section 316 Bharatiya Nyaya Sanhita (Criminal Breach of Trust)",
      urgencyLevel: "medium",
      seekProfessional: false,
      category: "rent-housing",
      isAiGenerated: false,
    };
  }

  if (q.includes("job") || q.includes("offer") || q.includes("telegram") || q.includes("task") || q.includes("work from home")) {
    return {
      title: "Fraudulent Job Offer / Task-Based Recruitment Scheme",
      description:
        "Legitimate employers in India never demand security deposits, registration fees, or ask candidates to purchase cryptocurrency or complete paid review tasks. This is a recognized cyber financial scam under the Information Technology Act.",
      steps: [
        "Cease all payments immediately and do not transfer further 'unlock' or 'tax' fees.",
        "Preserve transaction UTR numbers, UPI IDs, chat screenshots, and mobile numbers used by the fraudsters.",
        "Dial the National Cybercrime Financial Helpline at 1930 within the 'golden hour' to freeze fraud beneficiary accounts.",
        "Lodge a formal cybercrime report online at cybercrime.gov.in.",
      ],
      relevantLaw: "Section 66D, Information Technology Act 2000 (Cheating by Personation) & Section 318 BNS",
      urgencyLevel: "high",
      seekProfessional: false,
      category: "scams-fraud",
      isAiGenerated: false,
    };
  }

  if (q.includes("fir") || q.includes("police") || q.includes("station") || q.includes("refuse")) {
    return {
      title: "Remedies Against Police Refusal to Register an FIR",
      description:
        "Under Section 154(1) of the CrPC (now Section 173 of BNSS 2023), police officers are legally mandated to register an FIR upon receiving information regarding any cognizable offense (Lalita Kumari v. Govt of UP).",
      steps: [
        "Request the officer to record the written complaint and demand a stamped diary/acknowledgment copy.",
        "If refused, send the complaint in writing via registered post to the Superintendent of Police (SP) or Commissioner under Section 154(3) CrPC / Section 173(4) BNSS.",
        "File a complaint with the state Police Complaints Authority regarding non-compliance with statutory duty.",
        "Approach the Judicial Magistrate by filing an application under Section 156(3) CrPC (Section 175 BNSS) to direct registration.",
      ],
      relevantLaw: "Section 173 BNSS 2023 (formerly Section 154 CrPC) & Supreme Court Mandate in Lalita Kumari",
      urgencyLevel: "high",
      seekProfessional: true,
      category: "police-fir",
      isAiGenerated: false,
    };
  }

  if (q.includes("refund") || q.includes("amazon") || q.includes("flipkart") || q.includes("defective") || q.includes("consumer")) {
    return {
      title: "Consumer Grievance for Defective Goods / Deficiency of Service",
      description:
        "The Consumer Protection Act, 2019 protects consumers against unfair trade practices, deficiency in service, and deceptive return policies. Both manufacturers and e-commerce platforms can be held liable.",
      steps: [
        "Send a formal written notice to the company's designated Grievance Officer citing the order number and evidence.",
        "Call the National Consumer Helpline at 1915 or register a ticket online via the INGRAM portal (consumerhelpline.gov.in).",
        "If unresolved within 30 days, file an e-complaint on the e-Daakhil portal (edaakhil.nic.in) before the District Consumer Commission.",
        "Claim full refund with interest along with compensation for harassment and litigation costs.",
      ],
      relevantLaw: "Consumer Protection Act 2019 (Section 35) & Consumer Protection (E-Commerce) Rules 2020",
      urgencyLevel: "low",
      seekProfessional: false,
      category: "consumer-rights",
      isAiGenerated: false,
    };
  }

  // Animal Cruelty, Veterinary Negligence, and Pet Rights
  if (
    q.includes("dog") ||
    q.includes("cat") ||
    q.includes("pet") ||
    q.includes("animal") ||
    q.includes("poison") ||
    q.includes("vet") ||
    q.includes("cruelty")
  ) {
    return {
      title: "Legal Remedies for Harm, Poisoning, or Negligence Involving Pets & Animals",
      description:
        "Under Indian law, harming, poisoning, or killing a pet or community animal is a cognizable criminal offense under the Bharatiya Nyaya Sanhita (BNS 2023) and the Prevention of Cruelty to Animals Act, 1960. Veterinary malpractice is also actionable under the Consumer Protection Act.",
      steps: [
        "Obtain an immediate veterinary post-mortem report and certificate of cause of death documenting toxicological or physical findings.",
        "Secure CCTV footage, witness statements, and preserve any suspicious food or chemical samples as physical evidence.",
        "Lodge a formal written FIR at the local police station under Section 325 BNS (Mischief by killing or maiming animal) and Section 11 of the Prevention of Cruelty to Animals Act, 1960.",
        "If the death resulted from veterinary clinic negligence, file a consumer complaint on the e-Daakhil portal for deficiency of service claiming damages.",
      ],
      relevantLaw: "Section 325 Bharatiya Nyaya Sanhita (BNS 2023) & Section 11 Prevention of Cruelty to Animals Act, 1960",
      urgencyLevel: "high",
      seekProfessional: true,
      category: "police-fir",
      isAiGenerated: false,
    };
  }

  // Cheque Bounce & Financial Dishonour
  if (q.includes("cheque") || q.includes("bounce") || q.includes("dishonour") || q.includes("138")) {
    return {
      title: "Statutory Legal Process for Cheque Dishonour (Section 138 NI Act)",
      description:
        "Dishonour of a cheque for insufficiency of funds or exceeding arrangements is a criminal offense under Section 138 of the Negotiable Instruments Act, 1881, carrying penalties up to twice the cheque amount or imprisonment.",
      steps: [
        "Obtain the official Cheque Return Memo with the reason for dishonour from your bank.",
        "Issue a mandatory Statutory Legal Demand Notice within 30 days of receiving the return memo, demanding payment within 15 days.",
        "If the drawer fails to make payment within 15 days of receiving the notice, file a criminal complaint before the Metropolitan Magistrate within 30 days.",
        "File an application for interim compensation under Section 143A of the NI Act (up to 20% of the cheque amount).",
      ],
      relevantLaw: "Section 138 & Section 143A, Negotiable Instruments Act, 1881",
      urgencyLevel: "high",
      seekProfessional: true,
      category: "banking-finance",
      isAiGenerated: false,
    };
  }

  // Loan Harassment & Recovery Agents
  if (q.includes("loan") || q.includes("recovery") || q.includes("agent") || q.includes("harass") || q.includes("emi")) {
    return {
      title: "Protection Against Harassment by Loan Recovery Agents & Digital Lending Apps",
      description:
        "The Reserve Bank of India (RBI) strictly prohibits recovery agents from intimidation, harassment, calling before 8:00 AM or after 7:00 PM, or contacting relatives/friends. Threatening calls constitute criminal intimidation under Section 351 BNS.",
      steps: [
        "Record all harassing phone calls, preserve threatening WhatsApp/SMS messages, and note the callers' phone numbers.",
        "File a formal written complaint with the Principal Nodal Officer of the lending bank or NBFC citing RBI Fair Practices Code.",
        "If unresolved within 30 days, file an online complaint with the RBI Banking Ombudsman (cms.rbi.org.in).",
        "If recovery agents use abusive language or threats, file a police complaint under Section 351 BNS (Criminal Intimidation).",
      ],
      relevantLaw: "RBI Guidelines on Recovery Agents & Section 351 Bharatiya Nyaya Sanhita (BNS 2023)",
      urgencyLevel: "high",
      seekProfessional: false,
      category: "banking-finance",
      isAiGenerated: false,
    };
  }

  // Dynamic context-aware structured fallback
  return {
    title: `Statutory Legal Evaluation: ${query.slice(0, 50)}`,
    description: `Under applicable Indian civil and criminal jurisprudence regarding "${query.slice(0, 40)}", citizens have statutory rights to due process, formal dispute resolution, and regulatory grievance escalation under relevant state and central codes.`,
    steps: [
      "Chronologically compile all written notices, receipts, digital communications, and witness statements relating to this matter.",
      "Send a formal written letter of demand or statutory notice granting the counterparty 15 days to resolve the grievance.",
      "Register an official complaint with the concerned regulatory authority, district consumer forum, or government ombudsman portal.",
      "Consult a free legal aid advocate through your District Legal Services Authority (DLSA) or state bar council for formal filing.",
    ],
    relevantLaw: "Indian Legal Code, Specific Relief Act, & Citizen Grievance Redressal Regulations",
    urgencyLevel: "medium",
    seekProfessional: false,
    category: "consumer-rights",
    isAiGenerated: false,
  };
}

function getOfflineScamResult(content: string): ScanResult {
  const text = content.toLowerCase();
  let score = 30;
  const redFlags: string[] = [];
  let scamType = "other";

  if (text.includes("lottery") || text.includes("won") || text.includes("kbc") || text.includes("crore") || text.includes("lakh")) {
    score = 95;
    scamType = "lottery";
    redFlags.push("Unsolicited notification of winning a contest you never entered.");
    redFlags.push("Demand for processing fee / GST payment before releasing prize money.");
  }

  if (text.includes("telegram") || text.includes("part time") || text.includes("youtube like") || text.includes("daily earn") || text.includes("prepaid task")) {
    score = 98;
    scamType = "job-fraud";
    redFlags.push("Promises of high guaranteed returns for simple online micro-tasks.");
    redFlags.push("Redirection to private Telegram groups and requests to deposit money for VIP levels.");
  }

  if (text.includes("apk") || text.includes("download") || text.includes("app") || text.includes("update pan") || text.includes("electricity")) {
    score = 92;
    scamType = "apk-malware";
    redFlags.push("Urgent threat of power disconnection or account suspension within hours.");
    redFlags.push("Request to download untrusted .APK files that hijack SMS OTPs.");
  }

  if (text.includes("upi") || text.includes("qr code") || text.includes("pin") || text.includes("refund")) {
    score = 90;
    scamType = "upi-fraud";
    redFlags.push("Claiming that entering your UPI PIN is required to 'receive' money (UPI PIN is ONLY for paying).");
    redFlags.push("Sending suspicious reverse-payment QR codes.");
  }

  if (score < 40) {
    return {
      isScam: false,
      confidence: "medium",
      scamScore: 20,
      scamType: "none",
      redFlags: ["No blatant malicious financial triggers detected, but exercise standard caution."],
      analysis:
        "The analyzed text does not exhibit high-probability scam signatures (such as demanding upfront fees, asking for UPI PIN, or forcing urgency).",
      advice: "Never share OTPs, passwords, or bank credentials. Verify the sender's identity through official channels.",
      reportTo: ["National Cyber Crime Reporting Portal (cybercrime.gov.in)"],
      isAiGenerated: false,
    };
  }

  return {
    isScam: true,
    confidence: "high",
    scamScore: score,
    scamType,
    redFlags,
    analysis:
      "This communication strongly matches known financial cyber fraud patterns operating in India. Perpetrators use manufactured urgency and deceptive promises to extract money or intercept banking credentials.",
    advice:
      "DO NOT click any links, DO NOT send funds, and DO NOT install any apps. Block the sender and report the number immediately on Chakshu.",
    reportTo: [
      "Citizen Financial Cyber Fraud Helpline (Dial 1930)",
      "National Cyber Crime Reporting Portal (cybercrime.gov.in)",
      "DoT Chakshu Portal for reporting fraudulent calls/SMS (sancharsaathi.gov.in)",
    ],
    isAiGenerated: false,
  };
}

function getOfflineDocumentResult(docText: string): DocumentResult {
  const lower = docText.toLowerCase();

  const isRent = lower.includes("tenant") || lower.includes("landlord") || lower.includes("premises") || lower.includes("lease");
  const isEmployment = lower.includes("employee") || lower.includes("employer") || lower.includes("salary") || lower.includes("probation");

  if (isRent) {
    return {
      documentType: "Residential Tenancy Agreement (Lease Deed)",
      summary:
        "A bilateral rental agreement governing occupancy, monthly rent payment, security deposit custody, and maintenance liabilities between landlord and tenant.",
      riskScore: 45,
      keyTerms: [
        { term: "Security Deposit Clause", explanation: "Mandates amount deposited and specifies terms for refund upon premises vacation." },
        { term: "Lock-in Period", explanation: "Prevents termination by either party for a minimum specified duration without penalty." },
        { term: "Notice Period", explanation: "Advance written timeline required before either party can legally terminate the lease." },
      ],
      obligations: [
        "Pay rent on or before the agreed monthly due date.",
        "Maintain premises in reasonable condition excluding normal wear and tear.",
        "Permit landlord inspection upon reasonable prior notice.",
      ],
      rights: [
        "Right to quiet enjoyment and privacy without unannounced landlord intrusion.",
        "Full return of security deposit upon handover of keys, barring agreed legitimate deductions.",
        "Notice before any proposed rent escalation.",
      ],
      concerns: [
        "Check whether painting and deep-cleaning deductions are explicitly capped or left to landlord's discretion.",
        "Ensure notice period is mutual (equal for both landlord and tenant).",
      ],
      questions: [
        "What is the maximum timeline (in days) within which the security deposit will be wired back?",
        "Who is responsible for society maintenance charges and structural plumbing/electrical repairs?",
      ],
      recommendation:
        "Standard agreement format. Ensure the final document is executed on requisite state stamp paper and that all inventory items are documented in an attached annexure.",
      isAiGenerated: false,
    };
  }

  if (isEmployment) {
    return {
      documentType: "Employment Agreement / Offer Letter",
      summary:
        "Contract of employment defining role, compensation structure, probation benchmarks, intellectual property assignment, and termination notice rules.",
      riskScore: 35,
      keyTerms: [
        { term: "Probation Period", explanation: "Initial assessment period during which shorter termination notice applies." },
        { term: "Non-Compete Clause", explanation: "Restricts working with competitors (Note: Post-employment non-competes are generally void under Section 27 of the Indian Contract Act)." },
        { term: "Confidentiality & IP Assignment", explanation: "Assigns all work created during employment to the company." },
      ],
      obligations: [
        "Devote full business time to the employer without dual employment.",
        "Serve requisite notice period or pay salary in lieu thereof upon resignation.",
      ],
      rights: [
        "Right to regular salary payout, statutory provident fund (EPF), and statutory leave entitlements.",
        "Right to a formal relieving and experience certificate upon completion of exit formalities.",
      ],
      concerns: [
        "Verify whether any training bond or liquidated damages clauses are present.",
      ],
      questions: [
        "What is the exact breakup of Fixed CTC versus Variable Performance Bonus?",
        "What are the leave encashment and health insurance policies?",
      ],
      recommendation:
        "Favorable terms overall. Note that under Section 27 of the Indian Contract Act 1872, restrictive non-compete covenants after departure are typically unenforceable in Indian courts.",
      isAiGenerated: false,
    };
  }

  return {
    documentType: "Commercial / Legal Agreement",
    summary:
      "A binding legal instrument establishing reciprocal commitments, representation warranties, and dispute resolution mechanisms between the contracting parties.",
    riskScore: 40,
    keyTerms: [
      { term: "Indemnification", explanation: "Obligation to compensate the other party for specific losses or damages incurred." },
      { term: "Jurisdiction Clause", explanation: "Designates the specific city courts that hold exclusive power to adjudicate disputes." },
      { term: "Termination for Cause", explanation: "Right to cancel the agreement immediately upon material breach." },
    ],
    obligations: ["Fulfill deliverables within stipulated timelines.", "Maintain confidentiality of non-public disclosures."],
    rights: ["Right to terminate upon uncured breach.", "Right to access agreed documentation."],
    concerns: ["Ensure limitation of liability is capped to fees received rather than uncapped."],
    questions: ["Is there an arbitration clause prior to civil litigation to avoid multi-year court delays?"],
    recommendation: "Review the governing law clause and ensure payment milestones are clearly linked to demonstrable deliverables.",
    isAiGenerated: false,
  };
}

function getOfflineChatResponse(query: string, lang: string): string {
  const q = query.toLowerCase();

  if (q.includes("tenant") || q.includes("deposit") || q.includes("rent")) {
    return `### Tenant Security Deposit Rights in India

In India, disputes regarding security deposits are governed by state tenancy legislation and the **Model Tenancy Act**:

1. **Lawful Deductions Only**: A landlord can ONLY deduct unpaid utility bills, agreed maintenance dues, or proven physical damages beyond reasonable wear and tear. They cannot make arbitrary deductions for standard repainting or aging fixtures.
2. **Standard Timeline**: Most tenancy agreements stipulate a refund within **15 to 30 days** of vacating and handing over vacant possession.
3. **Actionable Next Steps**:
   - Send a formal **Security Deposit Return Notice** via registered email/letter (you can generate this in our Templates section).
   - Attach photos of the vacant apartment taken on your move-out date.
   - If the landlord remains unresponsive, you have the right to file an e-complaint on the consumer portal (**e-Daakhil**) or approach the Rent Authority under the Model Tenancy Act.

*Need a formal legal notice? Head over to our **Templates** tab to generate a custom refund demand letter in seconds!*`;
  }

  if (q.includes("scam") || q.includes("fraud") || q.includes("lost money") || q.includes("upi")) {
    return `### Emergency Cyber Fraud Response Protocol

If you have been targeted by online fraud or unauthorized bank transfers in India, **immediate action within the "Golden Hour"** is critical:

1. **Call 1930 Immediately**: Dial **1930** (National Cyber Financial Fraud Helpline). The operator coordinates directly with banks and payment gateways (NPCI, Paytm, PhonePe, SBI, HDFC) to place a temporary freeze on the fraudster's beneficiary wallet.
2. **Report on Cybercrime.gov.in**: Lodge a formal complaint under "Financial Fraud" on the [National Cyber Crime Reporting Portal](https://cybercrime.gov.in). You will receive an official acknowledgment number.
3. **Notify Your Bank**: Contact your bank's fraud prevention desk to hotlist cards and report unauthorized UPI/IMPS transactions under the RBI Zero Liability Framework (Circular DBR.No.Leg.BC.78/09.07.005/2017-18).

*Use our **AI Scam Scanner** tab to analyze any suspicious messages, links, or APKs before interacting with them.*`;
  }

  if (q.includes("fir") || q.includes("police")) {
    return `### Your Rights Regarding Police Complaints & FIRs in India

1. **Mandatory FIR for Cognizable Offenses**: Under **Section 173 of the Bharatiya Nagarik Suraksha Sanhita (BNSS 2023)** (formerly Section 154 CrPC), police officers are legally obligated to record an FIR for cognizable offenses (thefts, assault, cyber fraud).
2. **Zero FIR**: You can lodge a **Zero FIR** at ANY police station regardless of jurisdiction if an emergency occurred elsewhere; the station must register it and transfer it to the concerned police station.
3. **What If Police Refuse to File?**:
   - Request the **Daily Diary (DD) Entry** number.
   - Send the written complaint via Registered Post to the **Superintendent of Police (SP) / Police Commissioner**.
   - If no action is taken, you can engage a lawyer or approach the Judicial Magistrate under **Section 175(3) BNSS** (formerly 156(3) CrPC) to judicially compel an FIR.

*You can browse our **Legal Bridge** page to find free legal aid services from your local District Legal Services Authority (DLSA).*`;
  }

  return `### Hello! Welcome to LegalEase

I am your Indian Legal Guidance Assistant. I can help you understand your legal rights, statutory remedies, and practical procedural steps under Indian Law, including:

- **Tenancy & Landlord-Tenant Disputes** (Deposit withholding, notice periods, unlawful eviction)
- **Consumer Protection & Defective Products** (Refunds, e-commerce grievances, e-Daakhil filing)
- **Cybercrime & Fraud Prevention** (UPI scams, fake job tasks, APK malware, 1930 reporting)
- **Employment Rights** (Notice period disputes, unpaid salary, non-compete clauses)
- **Police & Citizen Rights** (FIR registration, Zero FIR, bail basics, RTI applications)

Feel free to describe what happened, and I will outline your rights, the applicable laws, and your step-by-step roadmap!

*(Tip: You can connect your Gemini or OpenAI API key in the top right API settings to activate live generative AI).*`;
}
