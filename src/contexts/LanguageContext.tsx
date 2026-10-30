import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from "react";

export type Language = "en" | "hi" | "mr";

interface Translations {
  [key: string]: {
    en: string;
    hi: string;
    mr: string;
  };
}

export const translations: Translations = {
  // ===== NAVBAR =====
  "nav.home": {
    en: "Home",
    hi: "होम",
    mr: "होम",
  },
  "nav.getLegalHelp": {
    en: "Get Legal Help",
    hi: "कानूनी सहायता",
    mr: "कायदेशीर मदत",
  },
  "nav.legalTopics": {
    en: "Legal Topics",
    hi: "कानूनी विषय",
    mr: "कायदेशीर विषय",
  },
  "nav.legalTemplates": {
    en: "Legal Templates",
    hi: "कानूनी टेम्पलेट्स",
    mr: "कायदेशीर टेम्पलेट्स",
  },
  "nav.howItWorks": {
    en: "How It Works",
    hi: "यह कैसे काम करता है",
    mr: "हे कसे कार्य करते",
  },
  "nav.legalBridge": {
    en: "Legal Bridge",
    hi: "लीगल ब्रिज",
    mr: "लीगल ब्रिज",
  },
  "nav.about": {
    en: "About",
    hi: "हमारे बारे में",
    mr: "आमच्याबद्दल",
  },
  "nav.getHelpNow": {
    en: "Get Help Now",
    hi: "अभी मदद पाएं",
    mr: "आता मदत मिळवा",
  },

  // ===== INDEX PAGE =====
  "index.hero.badge": {
    en: "AI Legal Intelligence for Indian Citizens & Youth (18-30)",
    hi: "भारतीय नागरिकों और युवाओं (18-30) के लिए AI कानूनी सहायता",
    mr: "भारतीय नागरिक आणि तरुणांसाठी (18-30) AI कायदेशीर बुद्धिमत्ता",
  },
  "index.hero.title": {
    en: "Legal guidance that makes sense.",
    hi: "कानूनी मार्गदर्शन जो समझ में आए।",
    mr: "समजण्यास सोपे कायदेशीर मार्गदर्शन.",
  },
  "index.hero.titleAccent": {
    en: "Without fear or jargon.",
    hi: "बिना किसी डर या कानूनी जटिलता के।",
    mr: "भीती किंवा क्लिष्टतेशिवाय.",
  },
  "index.hero.description": {
    en: "Navigate tenancy disputes, consumer refunds, cyber fraud, and police procedures with instant AI-powered statutory roadmaps under Indian Law.",
    hi: "भारतीय कानून के तहत तुरंत AI-संचालित कानूनी रोडमैप के साथ किरायेदारी विवाद, उपभोक्ता धनवापसी, साइबर धोखाधड़ी और पुलिस प्रक्रियाओं का समाधान पाएं।",
    mr: "भारतीय कायद्यानुसार झटपट AI-सक्षम कायदेशीर रोडमॅपसह भाडेकरू वाद, ग्राहक परतावा, सायबर फसवणूक आणि पोलीस प्रक्रिया सहज सोडवा.",
  },
  "index.hero.searchPlaceholder": {
    en: "Describe your legal situation (e.g. Landlord refusing deposit)...",
    hi: "अपनी कानूनी स्थिति का विवरण दें (जैसे: मकान मालिक जमा राशि नहीं लौटा रहा)...",
    mr: "तुमची कायदेशीर परिस्थिती सांगा (उदा. मकानमालक डिपॉझिट परत करत नाही)...",
  },
  "index.hero.getAdvice": {
    en: "Get Advice",
    hi: "सलाह प्राप्त करें",
    mr: "सल्ला मिळवा",
  },
  "index.hero.tryAsking": {
    en: "Try asking:",
    hi: "उदाहरण प्रश्न:",
    mr: "हे विचारून पहा:",
  },
  "index.hero.sample1": {
    en: "Landlord withholding ₹40k deposit",
    hi: "मकान मालिक ₹40,000 की जमा राशि नहीं दे रहा",
    mr: "मकानमालक ₹40 हजार डिपॉझिट अडवून ठेवत आहे",
  },
  "index.hero.sample2": {
    en: "Suspicious job offer on Telegram",
    hi: "टेलीग्राम पर संदिग्ध नौकरी का प्रस्ताव",
    mr: "टेलिग्रामवर संशयास्पद नोकरीची ऑफर",
  },
  "index.hero.sample3": {
    en: "Police refusing to file FIR",
    hi: "पुलिस एफआईआर दर्ज करने से मना कर रही है",
    mr: "पोलीस एफआयआर नोंदवण्यास नकार देत आहेत",
  },
  "index.hero.sample4": {
    en: "Defective phone refund on Amazon",
    hi: "अमेज़न पर खराब फोन का रिफंड नहीं मिल रहा",
    mr: "अ‍ॅमेझॉनवर सदोष फोनचा परतावा",
  },
  "index.hero.commandCenter": {
    en: "Open AI Legal Command Center",
    hi: "AI कानूनी सहायता केंद्र खोलें",
    mr: "AI कायदेशीर कमांड सेंटर उघडा",
  },
  "index.hero.browseDrafts": {
    en: "Browse Free Legal Drafts",
    hi: "मुफ्त कानूनी ड्राफ्ट देखें",
    mr: "मोफत कायदेशीर मसुदे पहा",
  },

  // ===== METRICS STRIP =====
  "index.metrics.statutesIndexed": {
    en: "Indian Statutes Indexed",
    hi: "भारतीय कानून अनुक्रमित",
    mr: "भारतीय कायदे समाविष्ट",
  },
  "index.metrics.updatedCode": {
    en: "Updated Criminal Code",
    hi: "अद्यतनित आपराधिक संहिता (BNS)",
    mr: "अद्ययावत फौजदारी कायदा (BNS)",
  },
  "index.metrics.clientSide": {
    en: "100% Client-Side",
    hi: "100% क्लाइंट-साइड",
    mr: "100% क्लायंट-साइड",
  },
  "index.metrics.zeroRetention": {
    en: "Zero Data Retention",
    hi: "शून्य डेटा प्रतिधारण",
    mr: "शून्य डेटा साठवणूक",
  },
  "index.metrics.languages": {
    en: "3 Languages",
    hi: "3 भाषाएं",
    mr: "3 भाषा",
  },
  "index.metrics.languageList": {
    en: "English, हिन्दी & मराठी",
    hi: "अंग्रेजी, हिन्दी और मराठी",
    mr: "इंग्रजी, हिंदी आणि मराठी",
  },

  // ===== PILLARS / CORE CAPABILITIES =====
  "index.pillars.badge": {
    en: "Core Capabilities",
    hi: "मुख्य क्षमताएं",
    mr: "प्रमुख क्षमता",
  },
  "index.pillars.title": {
    en: "Everything you need to protect your legal rights",
    hi: "अपने कानूनी अधिकारों की रक्षा के लिए सब कुछ",
    mr: "तुमच्या कायदेशीर हक्कांचे रक्षण करण्यासाठी सर्व काही",
  },
  "index.pillars.desc": {
    en: "Purpose-built tools designed for the practical challenges young Indians face every day.",
    hi: "भारतीय युवाओं द्वारा रोज सामना की जाने वाली व्यावहारिक चुनौतियों के लिए निर्मित विशेष उपकरण।",
    mr: "भारतीय तरुणांना दररोज भेडसावणाऱ्या व्यावहारिक आव्हानांसाठी तयार केलेली विशेष साधने.",
  },
  "index.pillars.advisor.title": {
    en: "Interactive Legal Advisor",
    hi: "इंटरैक्टिव कानूनी सलाहकार",
    mr: "संवादी कायदेशीर सल्लागार",
  },
  "index.pillars.advisor.badge": {
    en: "Real-time AI",
    hi: "रीयल-टाइम AI",
    mr: "रिअल-टाइम AI",
  },
  "index.pillars.advisor.desc": {
    en: "Conversational guidance covering Indian law. Includes voice input and text-to-speech reading in English, Hindi, and Marathi.",
    hi: "भारतीय कानून पर संवादात्मक मार्गदर्शन। अंग्रेजी, हिंदी और मराठी में वॉयस इनपुट और टेक्स्ट-टू-स्पीच शामिल।",
    mr: "भारतीय कायद्यावर संवादात्मक मार्गदर्शन. इंग्रजी, हिंदी आणि मराठीमध्ये व्हॉइस इनपुट आणि टेक्स्ट-टू-स्पीच वाचन समाविष्ट.",
  },
  "index.pillars.advisor.cta": {
    en: "Launch Chatbot",
    hi: "चैटबॉट शुरू करें",
    mr: "चॅटबॉट सुरू करा",
  },
  "index.pillars.search.title": {
    en: "Statutory Issue Diagnosis",
    hi: "कानूनी समस्या निदान",
    mr: "कायदेशीर समस्या निदान",
  },
  "index.pillars.search.badge": {
    en: "Action Roadmap",
    hi: "कार्रवाई रोडमैप",
    mr: "कृती रोडमॅप",
  },
  "index.pillars.search.desc": {
    en: "Input any legal dispute in plain language. Generates instant step-by-step remedies, applicable Acts (BNS, IT Act, CPA), and urgency level.",
    hi: "सरल भाषा में कोई भी कानूनी विवाद दर्ज करें। तुरंत चरण-दर-चरण उपाय, लागू अधिनियम (BNS, IT Act, CPA) और तात्कालिकता स्तर प्राप्त करें।",
    mr: "कोणताही कायदेशीर वाद सोप्या भाषेत प्रविष्ट करा. झटपट टप्प्याटप्प्याने उपाय, लागू कायदे (BNS, IT Act, CPA) आणि निकडीची पातळी मिळवा.",
  },
  "index.pillars.search.cta": {
    en: "Diagnose Issue",
    hi: "समस्या का विश्लेषण करें",
    mr: "समस्येचे विश्लेषण करा",
  },
  "index.pillars.radar.title": {
    en: "Scam & Cyber Fraud Radar",
    hi: "स्कैम और साइबर धोखाधड़ी रडार",
    mr: "स्कॅम आणि सायबर फसवणूक रडार",
  },
  "index.pillars.radar.badge": {
    en: "Threat Score 0-100",
    hi: "खतरा स्कोर 0-100",
    mr: "धोका गुण 0-100",
  },
  "index.pillars.radar.desc": {
    en: "Paste suspicious WhatsApp offers, SMS links, or job tasks. Receive threat ratings, manipulation tactics, and direct 1930 reporting links.",
    hi: "संदिग्ध व्हाट्सएप ऑफर, एसएमएस लिंक या नौकरी के टास्क पेस्ट करें। खतरा रेटिंग, धोखाधड़ी के तरीके और 1930 पर सीधी रिपोर्टिंग लिंक पाएं।",
    mr: "संशयास्पद व्हॉट्सअ‍ॅप ऑफर्स, एसएमएस लिंक्स किंवा नोकरीचे टास्क पेस्ट करा. धोका रेटिंग, फसवेगिरीचे मार्ग आणि 1930 वर थेट तक्रार लिंक मिळवा.",
  },
  "index.pillars.radar.cta": {
    en: "Scan Message",
    hi: "संदेश स्कैन करें",
    mr: "संदेश स्कॅन करा",
  },
  "index.pillars.contract.title": {
    en: "Contract & Agreement Intelligence",
    hi: "अनुबंध व समझौता विश्लेषण",
    mr: "करार आणि दस्तऐवज विश्लेषण",
  },
  "index.pillars.contract.badge": {
    en: "Risk Analyzer",
    hi: "जोखिम विश्लेषक",
    mr: "जोखीम विश्लेषक",
  },
  "index.pillars.contract.desc": {
    en: "Upload or paste rental agreements, employment offers, or NDAs. Detects one-sided clauses, hidden penalties, and rights before signing.",
    hi: "किराया समझौते, रोजगार प्रस्ताव या एनडीए अपलोड करें। हस्ताक्षर करने से पहले एकतरफा शर्तें, छुपे जुर्माने और अपने अधिकार पहचानें।",
    mr: "भाडे करार, नोकरीच्या ऑफर्स किंवा NDA अपलोड करा. स्वाक्षरी करण्यापूर्वी एकतर्फी अटी, छुपे दंड आणि तुमचे हक्क ओळखा.",
  },
  "index.pillars.contract.cta": {
    en: "Review Document",
    hi: "दस्तावेज़ की समीक्षा करें",
    mr: "दस्तऐवज तपासा",
  },

  // ===== TECH STACK SHOWCASE =====
  "index.tech.badge": {
    en: "Full-Stack Architecture & Engineering",
    hi: "फुल-स्टैक आर्किटेक्चर और इंजीनियरिंग",
    mr: "फुल-स्टॅक आर्किटेक्चर आणि इंजिनिअरिंग",
  },
  "index.tech.title": {
    en: "Engineered for Independence, Speed & Reliability",
    hi: "स्वायत्तता, गति और विश्वसनीयता के लिए निर्मित",
    mr: "स्वायत्तता, गती आणि विश्वासार्हतेसाठी तयार केलेले",
  },
  "index.tech.desc": {
    en: "Built without third-party vendor lock-in. Powered by universal client-side LLM connectivity with offline resilience.",
    hi: "बिना किसी तृतीय-पक्ष विक्रेता निर्भरता के निर्मित। ऑफ़लाइन कार्यक्षमता के साथ सार्वभौमिक क्लाइंट-साइड LLM कनेक्टिविटी द्वारा संचालित।",
    mr: "कोणत्याही तृतीय-पक्ष विक्रेत्याच्या अवलंबित्वाशिवाय तयार केलेले. ऑफलाइन क्षमतेसह युनिव्हर्सल क्लायंट-साइड LLM कनेक्टिव्हिटीद्वारे समर्थित.",
  },
  "index.tech.card1.title": {
    en: "Multi-Provider AI Engine",
    hi: "मल्टी-प्रोवाइडर AI इंजन",
    mr: "मल्टी-प्रोव्हाइडर AI इंजिन",
  },
  "index.tech.card1.desc": {
    en: "Connect your own Google Gemini, OpenAI, or Groq API credentials with zero proxy lag, or use the built-in Indian Legal Knowledge graph offline.",
    hi: "शून्य प्रॉक्सी अंतराल के साथ अपने स्वयं के Google Gemini, OpenAI या Groq क्रेडेंशियल्स कनेक्ट करें, या ऑफ़लाइन भारतीय कानूनी ज्ञान इंजन का उपयोग करें।",
    mr: "शून्य प्रॉक्सी विलंबासह तुमचे स्वतःचे Google Gemini, OpenAI किंवा Groq क्रेडेंशियल्स कनेक्ट करा, किंवा ऑफलाइन भारतीय कायदेशीर ज्ञान इंजिन वापरा.",
  },
  "index.tech.card2.title": {
    en: "Local-First Persistence",
    hi: "लोकल-फर्स्ट डेटा सुरक्षा",
    mr: "लोकल-फर्स्ट डेटा सुरक्षितता",
  },
  "index.tech.card2.desc": {
    en: "No external database required. Chat history, document analyses, and bookmarks persist directly in your browser with full JSON export.",
    hi: "किसी बाहरी डेटाबेस की आवश्यकता नहीं। चैट इतिहास, दस्तावेज़ विश्लेषण और बुकमार्क पूर्ण JSON निर्यात के साथ सीधे आपके ब्राउज़र में सुरक्षित रहते हैं।",
    mr: "कोणत्याही बाह्य डेटाबेसची आवश्यकता नाही. चॅट इतिहास, दस्तऐवज विश्लेषण आणि बुकमार्क पूर्ण JSON निर्यातीसह थेट तुमच्या ब्राउझरमध्ये सुरक्षित राहतात.",
  },
  "index.tech.card3.title": {
    en: "Multilingual Speech Synthesis",
    hi: "बहुभाषी वाक् संश्लेषण",
    mr: "बहुभाषिक व्हॉइस संश्लेषण",
  },
  "index.tech.card3.desc": {
    en: "Integrated Web Speech API with regional dialect heuristics supporting natural voice narration in English, Hindi, and Marathi.",
    hi: "अंग्रेजी, हिंदी और मराठी में प्राकृतिक आवाज कथन का समर्थन करने वाले क्षेत्रीय बोली अनुमानों के साथ एकीकृत वेब स्पीच एपीआई।",
    mr: "इंग्रजी, हिंदी आणि मराठीमध्ये नैसर्गिक आवाज वाचनास समर्थन देणाऱ्या प्रादेशिक उच्चार वैशिष्ट्यांसह समाविष्ट वेब स्पीच API.",
  },

  // ===== COMMON ISSUES =====
  "index.issues.title": {
    en: "Common Issues We Help With",
    hi: "सामान्य समस्याएं जिनमें हम मदद करते हैं",
    mr: "आम्ही ज्या सामान्य समस्यांमध्ये मदत करतो",
  },
  "index.issues.subtitle": {
    en: "Clear explanations of the laws that affect your everyday life.",
    hi: "दैनिक जीवन को प्रभावित करने वाले कानूनों की सरल और स्पष्ट व्याख्या।",
    mr: "तुमच्या दैनंदिन जीवनावर परिणाम करणाऱ्या कायद्यांचे सोपे आणि स्पष्ट स्पष्टीकरण.",
  },
  "index.issues.rent": {
    en: "Rent Disputes",
    hi: "किराया विवाद",
    mr: "भाडे वाद",
  },
  "index.issues.scams": {
    en: "Online Scams",
    hi: "ऑनलाइन स्कैम",
    mr: "ऑनलाइन स्कॅम",
  },
  "index.issues.jobs": {
    en: "Job Fraud",
    hi: "नौकरी धोखाधड़ी",
    mr: "नोकरी फसवणूक",
  },
  "index.issues.consumer": {
    en: "Consumer Rights",
    hi: "उपभोक्ता अधिकार",
    mr: "ग्राहक हक्क",
  },
  "index.issues.fir": {
    en: "Police & FIR",
    hi: "पुलिस और FIR",
    mr: "पोलीस आणि FIR",
  },
  "index.issues.contracts": {
    en: "Contracts & NDAs",
    hi: "अनुबंध व समझौते",
    mr: "करार आणि कायदेशीर दस्तऐवज",
  },
  "index.issues.allModules": {
    en: "Browse All 8 Topic Modules",
    hi: "सभी 8 विषय मॉड्यूल देखें",
    mr: "सर्व 8 विषय मॉड्यूल पहा",
  },

  // ===== FOOTER =====
  "footer.tagline": {
    en: "Legal help shouldn't be confusing. We make it simple for India's youth.",
    hi: "कानूनी मदद भ्रमित करने वाली नहीं होनी चाहिए। हम इसे भारत के युवाओं के लिए सरल बनाते हैं।",
    mr: "कायदेशीर मदत गोंधळात टाकणारी नसावी. आम्ही ती भारतातील तरुणांसाठी सोपी करतो.",
  },
  "footer.quickLinks": {
    en: "Quick Links",
    hi: "त्वरित लिंक्स",
    mr: "जलद लिंक्स",
  },
  "footer.commonIssues": {
    en: "Common Issues",
    hi: "सामान्य मुद्दे",
    mr: "सामान्य समस्या",
  },
  "footer.about": {
    en: "About",
    hi: "हमारे बारे में",
    mr: "माहिती",
  },
  "footer.ourStory": {
    en: "Our Story",
    hi: "हमारी कहानी",
    mr: "आमची गोष्ट",
  },
  "footer.clientFirst": {
    en: "Client-First Architecture",
    hi: "क्लाइंट-फर्स्ट आर्किटेक्चर",
    mr: "क्लायंट-फर्स्ट आर्किटेक्चर",
  },
  "footer.openSource": {
    en: "Open Source Initiative",
    hi: "ओपन सोर्स पहल",
    mr: "मुक्त स्रोत उपक्रम",
  },
  "footer.disclaimer": {
    en: "Disclaimer: LegalEase provides guidance and clarity, not legal advice. For specific legal matters, please consult a qualified legal professional.",
    hi: "अस्वीकरण: LegalEase केवल मार्गदर्शन और स्पष्टता प्रदान करता है, कानूनी सलाह नहीं। विशिष्ट कानूनी मामलों के लिए कृपया किसी योग्य वकील से परामर्श करें।",
    mr: "अस्वीकरण: LegalEase केवळ मार्गदर्शन आणि स्पष्टता प्रदान करते, कायदेशीर सल्ला नाही. विशिष्ट कायदेशीर बाबींसाठी कृपया पात्र कायदेशीर व्यावसायिकाचा सल्ला घ्या.",
  },
  "footer.copyright": {
    en: "© 2025 LegalEase. Designed for India's Youth.",
    hi: "© 2025 LegalEase. भारत के युवाओं के लिए समर्पित।",
    mr: "© 2025 LegalEase. भारतातील तरुणांसाठी समर्पित.",
  },
  "footer.madeFor": {
    en: "Made with ❤️ for Indian Citizens",
    hi: "भारतीय नागरिकों के लिए ❤️ से निर्मित",
    mr: "भारतीय नागरिकांसाठी ❤️ सह तयार केले",
  },


  // ===== TOPICS PAGE =====
  "topics.title": {
    en: "Legal Topics",
    hi: "कानूनी विषय",
    mr: "कायदेशीर विषय",
  },
  "topics.subtitle": {
    en: "Browse common legal issues faced by India's youth. Find clear, step-by-step guidance for each.",
    hi: "भारत के युवाओं द्वारा सामना की जाने वाली सामान्य कानूनी समस्याओं को देखें। प्रत्येक के लिए स्पष्ट, चरण-दर-चरण मार्गदर्शन प्राप्त करें।",
    mr: "भारतातील तरुणांना भेडसावणाऱ्या सामान्य कायदेशीर समस्या पहा. प्रत्येकासाठी स्पष्ट, टप्प्याटप्प्याने मार्गदर्शन मिळवा.",
  },
  "topics.explore": {
    en: "Explore topic",
    hi: "विषय देखें",
    mr: "विषय पहा",
  },
  "topics.cta": {
    en: "Can't find your issue? Tell us what happened and we'll help.",
    hi: "आपकी समस्या नहीं मिल रही? हमें बताएं क्या हुआ और हम मदद करेंगे।",
    mr: "तुमची समस्या सापडत नाही? आम्हाला सांगा काय झाले आणि आम्ही मदत करू.",
  },
  "topics.getHelp": {
    en: "Get Personalized Help",
    hi: "व्यक्तिगत सहायता प्राप्त करें",
    mr: "वैयक्तिक मदत मिळवा",
  },
  "topics.rentHousing": {
    en: "Rent & Housing",
    hi: "किराया और आवास",
    mr: "भाडे आणि घर",
  },
  "topics.rentHousing.desc": {
    en: "Deposit disputes, tenant rights, rental agreements, eviction notices",
    hi: "जमा विवाद, किरायेदार अधिकार, किराया समझौते, बेदखली नोटिस",
    mr: "डिपॉझिट वाद, भाडेकरू हक्क, भाडे करार, बेदखली नोटिसा",
  },
  "topics.scamsFraud": {
    en: "Scams & Fraud",
    hi: "स्कैम और धोखाधड़ी",
    mr: "स्कॅम आणि फसवणूक",
  },
  "topics.scamsFraud.desc": {
    en: "Online scams, phishing, fake investment schemes, identity theft",
    hi: "ऑनलाइन स्कैम, फ़िशिंग, नकली निवेश योजनाएं, पहचान की चोरी",
    mr: "ऑनलाइन स्कॅम, फिशिंग, बनावट गुंतवणूक योजना, ओळख चोरी",
  },
  "topics.employment": {
    en: "Employment Issues",
    hi: "रोजगार संबंधी समस्याएं",
    mr: "रोजगार समस्या",
  },
  "topics.employment.desc": {
    en: "Fake job offers, salary disputes, wrongful termination, workplace harassment",
    hi: "नकली नौकरी के प्रस्ताव, वेतन विवाद, गलत बर्खास्तगी, कार्यस्थल उत्पीड़न",
    mr: "बनावट नोकरीच्या ऑफर, पगार वाद, चुकीची बडतर्फी, कामाच्या ठिकाणी छळ",
  },
  "topics.consumer": {
    en: "Consumer Rights",
    hi: "उपभोक्ता अधिकार",
    mr: "ग्राहक हक्क",
  },
  "topics.consumer.desc": {
    en: "Defective products, refund issues, service complaints, warranties",
    hi: "दोषपूर्ण उत्पाद, धनवापसी समस्याएं, सेवा शिकायतें, वारंटी",
    mr: "दोषपूर्ण उत्पादने, परतावा समस्या, सेवा तक्रारी, वॉरंटी",
  },
  "topics.legalDocs": {
    en: "Legal Documents",
    hi: "कानूनी दस्तावेज़",
    mr: "कायदेशीर दस्तऐवज",
  },
  "topics.legalDocs.desc": {
    en: "Understanding contracts, agreements, legal notices, terms & conditions",
    hi: "अनुबंध, समझौते, कानूनी नोटिस, नियम और शर्तों को समझना",
    mr: "करार, समझोते, कायदेशीर नोटिसा, अटी आणि शर्ती समजून घेणे",
  },
  "topics.police": {
    en: "Police & FIR",
    hi: "पुलिस और FIR",
    mr: "पोलीस आणि FIR",
  },
  "topics.police.desc": {
    en: "Filing complaints, understanding FIR process, cybercrime reporting",
    hi: "शिकायत दर्ज करना, FIR प्रक्रिया समझना, साइबर अपराध रिपोर्टिंग",
    mr: "तक्रार दाखल करणे, FIR प्रक्रिया समजून घेणे, सायबर गुन्हे नोंदवणे",
  },
  "topics.family": {
    en: "Family Matters",
    hi: "पारिवारिक मामले",
    mr: "कौटुंबिक बाबी",
  },
  "topics.family.desc": {
    en: "Inheritance basics, property disputes, documentation guidance",
    hi: "विरासत की मूल बातें, संपत्ति विवाद, दस्तावेज़ीकरण मार्गदर्शन",
    mr: "वारसा मूलभूत गोष्टी, मालमत्ता वाद, दस्तऐवजीकरण मार्गदर्शन",
  },
  "topics.banking": {
    en: "Banking & Finance",
    hi: "बैंकिंग और वित्त",
    mr: "बँकिंग आणि वित्त",
  },
  "topics.banking.desc": {
    en: "Loan issues, credit card disputes, unauthorized transactions, debt recovery",
    hi: "ऋण समस्याएं, क्रेडिट कार्ड विवाद, अनधिकृत लेनदेन, ऋण वसूली",
    mr: "कर्ज समस्या, क्रेडिट कार्ड वाद, अनधिकृत व्यवहार, कर्ज वसूली",
  },

  // ===== TEMPLATES PAGE =====
  "templates.title": {
    en: "Legal Templates",
    hi: "कानूनी टेम्पलेट्स",
    mr: "कायदेशीर टेम्पलेट्स",
  },
  "templates.subtitle": {
    en: "Ready-to-use templates for common legal situations. Just fill in your details and use them.",
    hi: "सामान्य कानूनी स्थितियों के लिए तैयार टेम्पलेट्स। बस अपना विवरण भरें और उपयोग करें।",
    mr: "सामान्य कायदेशीर परिस्थितींसाठी तयार टेम्पलेट्स. फक्त तुमचे तपशील भरा आणि वापरा.",
  },
  "templates.useTemplate": {
    en: "Use Template",
    hi: "टेम्पलेट का उपयोग करें",
    mr: "टेम्पलेट वापरा",
  },
  "templates.howToUse": {
    en: "How to use:",
    hi: "उपयोग कैसे करें:",
    mr: "कसे वापरावे:",
  },
  "templates.howToUseDesc": {
    en: "Copy or download this template, then replace all text in [brackets] with your actual information.",
    hi: "इस टेम्पलेट को कॉपी या डाउनलोड करें, फिर [कोष्ठक] में सभी टेक्स्ट को अपनी वास्तविक जानकारी से बदलें।",
    mr: "हा टेम्पलेट कॉपी किंवा डाउनलोड करा, नंतर [कंसात] असलेला सर्व मजकूर तुमच्या खऱ्या माहितीने बदला.",
  },
  "templates.copy": {
    en: "Copy to Clipboard",
    hi: "क्लिपबोर्ड पर कॉपी करें",
    mr: "क्लिपबोर्डवर कॉपी करा",
  },
  "templates.copied": {
    en: "Copied!",
    hi: "कॉपी किया गया!",
    mr: "कॉपी झाले!",
  },
  "templates.download": {
    en: "Download as Text",
    hi: "टेक्स्ट के रूप में डाउनलोड करें",
    mr: "मजकूर म्हणून डाउनलोड करा",
  },
  "templates.note": {
    en: "These templates are quick starting points to help you communicate clearly. They are not legal documents — consult a lawyer for complex or high-stakes situations.",
    hi: "ये टेम्पलेट्स आपको स्पष्ट रूप से संवाद करने में मदद करने के लिए शुरुआती बिंदु हैं। ये कानूनी दस्तावेज़ नहीं हैं। जटिल स्थितियों के लिए, कानूनी पेशेवर से परामर्श करने पर विचार करें।",
    mr: "हे टेम्पलेट्स तुम्हाला स्पष्टपणे संवाद साधण्यात मदत करण्यासाठी सुरुवातीचे बिंदू आहेत. हे कायदेशीर दस्तऐवज नाहीत. जटिल परिस्थितींसाठी, कायदेशीर व्यावसायिकांशी सल्लामसलत करण्याचा विचार करा.",
  },
  "templates.needHelp": {
    en: "Need help choosing a template?",
    hi: "टेम्पलेट चुनने में मदद चाहिए?",
    mr: "टेम्पलेट निवडण्यात मदत हवी आहे?",
  },
  "templates.easy": {
    en: "Easy",
    hi: "आसान",
    mr: "सोपे",
  },
  "templates.medium": {
    en: "Medium",
    hi: "मध्यम",
    mr: "मध्यम",
  },
  "templates.rentHousing": {
    en: "Rent & Housing",
    hi: "किराया और आवास",
    mr: "भाडे आणि घर",
  },
  "templates.employment": {
    en: "Employment",
    hi: "रोजगार",
    mr: "रोजगार",
  },
  "templates.consumerComplaints": {
    en: "Consumer Complaints",
    hi: "उपभोक्ता शिकायतें",
    mr: "ग्राहक तक्रारी",
  },
  "templates.scamReporting": {
    en: "Scam Reporting",
    hi: "स्कैम रिपोर्टिंग",
    mr: "स्कॅम रिपोर्टिंग",
  },
  "templates.templateCopied": {
    en: "Template copied!",
    hi: "टेम्पलेट कॉपी हो गया!",
    mr: "टेम्पलेट कॉपी झाला!",
  },
  "templates.templateCopiedDesc": {
    en: "The template has been copied to your clipboard. Paste it into a document and fill in your details.",
    hi: "टेम्पलेट आपके क्लिपबोर्ड पर कॉपी हो गया है। इसे किसी दस्तावेज़ में पेस्ट करें और अपना विवरण भरें।",
    mr: "टेम्पलेट तुमच्या क्लिपबोर्डवर कॉपी झाला आहे. तो दस्तऐवजात पेस्ट करा आणि तुमचे तपशील भरा.",
  },
  "templates.templateDownloaded": {
    en: "Template downloaded!",
    hi: "टेम्पलेट डाउनलोड हो गया!",
    mr: "टेम्पलेट डाउनलोड झाला!",
  },
  "templates.templateDownloadedDesc": {
    en: "Open the file and fill in your details in the [brackets].",
    hi: "फाइल खोलें और [कोष्ठक] में अपना विवरण भरें।",
    mr: "फाइल उघडा आणि [कंसात] तुमचे तपशील भरा.",
  },

  // ===== HOW IT WORKS PAGE =====
  "hiw.title": {
    en: "How LegalEase Works",
    hi: "LegalEase कैसे काम करता है",
    mr: "LegalEase कसे कार्य करते",
  },
  "hiw.subtitle": {
    en: "Three simple steps from confusion to clarity. No legal knowledge required.",
    hi: "भ्रम से स्पष्टता तक के तीन आसान कदम। कानूनी ज्ञान की आवश्यकता नहीं।",
    mr: "गोंधळापासून स्पष्टतेपर्यंत तीन सोप्या पायऱ्या. कायदेशीर ज्ञान आवश्यक नाही.",
  },
  "hiw.step1.title": {
    en: "Tell Us What Happened",
    hi: "हमें बताएं क्या हुआ",
    mr: "आम्हाला सांगा काय झाले",
  },
  "hiw.step1.desc": {
    en: "Describe your situation in simple words. You can search for your issue, paste a suspicious message you received, or upload a document you don't understand.",
    hi: "अपनी स्थिति को सरल शब्दों में बताएं। आप अपनी समस्या खोज सकते हैं, प्राप्त संदिग्ध संदेश पेस्ट कर सकते हैं, या जो दस्तावेज़ आप नहीं समझते उसे अपलोड कर सकते हैं।",
    mr: "तुमची परिस्थिती सोप्या शब्दात सांगा. तुम्ही तुमची समस्या शोधू शकता, तुम्हाला मिळालेला संशयास्पद संदेश पेस्ट करू शकता किंवा तुम्हाला समजत नसलेला दस्तऐवज अपलोड करू शकता.",
  },
  "hiw.step1.detail1": {
    en: "Use everyday language - no legal terms needed",
    hi: "रोजमर्रा की भाषा का उपयोग करें - कानूनी शब्दों की जरूरत नहीं",
    mr: "दैनंदिन भाषा वापरा - कायदेशीर संज्ञांची गरज नाही",
  },
  "hiw.step1.detail2": {
    en: "Be as specific as you can about what happened",
    hi: "जो हुआ उसके बारे में जितना हो सके विशिष्ट रहें",
    mr: "काय झाले याबद्दल शक्य तितके विशिष्ट व्हा",
  },
  "hiw.step1.detail3": {
    en: "Include relevant dates, amounts, or names if you remember them",
    hi: "अगर आपको याद हो तो प्रासंगिक तारीखें, राशि, या नाम शामिल करें",
    mr: "तुम्हाला आठवत असल्यास संबंधित तारखा, रक्कम किंवा नावे समाविष्ट करा",
  },
  "hiw.step2.title": {
    en: "Understand Your Situation",
    hi: "अपनी स्थिति समझें",
    mr: "तुमची परिस्थिती समजून घ्या",
  },
  "hiw.step2.desc": {
    en: "We break down your issue into three simple parts: What is the problem, why it matters to you, and what your options are.",
    hi: "हम आपकी समस्या को तीन सरल भागों में बांटते हैं: समस्या क्या है, यह आपके लिए क्यों मायने रखती है, और आपके विकल्प क्या हैं।",
    mr: "आम्ही तुमची समस्या तीन सोप्या भागांमध्ये मोडतो: समस्या काय आहे, ती तुमच्यासाठी का महत्त्वाची आहे आणि तुमचे पर्याय काय आहेत.",
  },
  "hiw.step2.detail1": {
    en: "Clear explanation without confusing jargon",
    hi: "भ्रमित करने वाली शब्दावली के बिना स्पष्ट व्याख्या",
    mr: "गोंधळात टाकणाऱ्या शब्दावलीशिवाय स्पष्ट स्पष्टीकरण",
  },
  "hiw.step2.detail2": {
    en: "Relevant laws and rights explained simply",
    hi: "संबंधित कानून और अधिकार सरलता से समझाए गए",
    mr: "संबंधित कायदे आणि हक्क सोप्या भाषेत समजावून सांगितले",
  },
  "hiw.step2.detail3": {
    en: "Common outcomes for similar situations",
    hi: "समान स्थितियों के लिए सामान्य परिणाम",
    mr: "समान परिस्थितींसाठी सामान्य परिणाम",
  },
  "hiw.step3.title": {
    en: "Get Clear Next Steps",
    hi: "स्पष्ट अगले कदम प्राप्त करें",
    mr: "स्पष्ट पुढील पावले मिळवा",
  },
  "hiw.step3.desc": {
    en: "Receive a step-by-step action plan tailored to your situation. Know exactly what to do first, second, and third.",
    hi: "अपनी स्थिति के अनुसार चरण-दर-चरण कार्य योजना प्राप्त करें। जानें कि पहले, दूसरे और तीसरे क्या करना है।",
    mr: "तुमच्या परिस्थितीनुसार टप्प्याटप्प्याने कृती योजना मिळवा. प्रथम, द्वितीय आणि तृतीय काय करायचे ते नक्की जाणून घ्या.",
  },
  "hiw.step3.detail1": {
    en: "Prioritized list of actions to take",
    hi: "करने के लिए कार्यों की प्राथमिकता सूची",
    mr: "करायच्या कृतींची प्राधान्य यादी",
  },
  "hiw.step3.detail2": {
    en: "Ready-to-use templates for letters and complaints",
    hi: "पत्रों और शिकायतों के लिए तैयार टेम्पलेट्स",
    mr: "पत्रे आणि तक्रारींसाठी तयार टेम्पलेट्स",
  },
  "hiw.step3.detail3": {
    en: "Resources and contacts if you need professional help",
    hi: "यदि आपको पेशेवर मदद की जरूरत है तो संसाधन और संपर्क",
    mr: "तुम्हाला व्यावसायिक मदतीची गरज असल्यास संसाधने आणि संपर्क",
  },
  "hiw.approach.title": {
    en: "Our Approach",
    hi: "हमारा दृष्टिकोण",
    mr: "आमचा दृष्टिकोन",
  },
  "hiw.approach.subtitle": {
    en: "We believe legal help should be accessible, understandable, and empowering.",
    hi: "हम मानते हैं कि कानूनी सहायता सुलभ, समझने योग्य और सशक्त बनाने वाली होनी चाहिए।",
    mr: "आमचा विश्वास आहे की कायदेशीर मदत सुलभ, समजण्यास सोपी आणि सक्षम करणारी असावी.",
  },
  "hiw.principle1.title": {
    en: "Plain Language First",
    hi: "पहले सरल भाषा",
    mr: "प्रथम सोपी भाषा",
  },
  "hiw.principle1.desc": {
    en: "We translate complex legal concepts into simple, everyday words that anyone can understand.",
    hi: "हम जटिल कानूनी अवधारणाओं को सरल, रोजमर्रा के शब्दों में अनुवाद करते हैं जिसे कोई भी समझ सकता है।",
    mr: "आम्ही जटिल कायदेशीर संकल्पना सोप्या, दैनंदिन शब्दांमध्ये रूपांतरित करतो ज्या कोणालाही समजू शकतात.",
  },
  "hiw.principle2.title": {
    en: "Clarity, Not Advice",
    hi: "सलाह नहीं, स्पष्टता",
    mr: "सल्ला नाही, स्पष्टता",
  },
  "hiw.principle2.desc": {
    en: "We help you understand your situation. For specific legal decisions, we'll guide you to professionals.",
    hi: "हम आपको आपकी स्थिति समझने में मदद करते हैं। विशिष्ट कानूनी निर्णयों के लिए, हम आपको पेशेवरों के पास मार्गदर्शन करेंगे।",
    mr: "आम्ही तुम्हाला तुमची परिस्थिती समजून घेण्यास मदत करतो. विशिष्ट कायदेशीर निर्णयांसाठी, आम्ही तुम्हाला व्यावसायिकांकडे मार्गदर्शन करू.",
  },
  "hiw.principle3.title": {
    en: "Built for Youth",
    hi: "युवाओं के लिए बनाया गया",
    mr: "तरुणांसाठी बनवलेले",
  },
  "hiw.principle3.desc": {
    en: "Designed specifically for Indians aged 18-30 facing real-world legal challenges for the first time.",
    hi: "विशेष रूप से 18-30 वर्ष के भारतीयों के लिए डिज़ाइन किया गया जो पहली बार वास्तविक दुनिया की कानूनी चुनौतियों का सामना कर रहे हैं।",
    mr: "विशेषतः 18-30 वयोगटातील भारतीयांसाठी डिझाइन केलेले जे पहिल्यांदाच वास्तविक जगातील कायदेशीर आव्हानांना तोंड देत आहेत.",
  },
  "hiw.principle4.title": {
    en: "Step-by-Step Approach",
    hi: "चरण-दर-चरण दृष्टिकोण",
    mr: "टप्प्याटप्प्याने दृष्टिकोन",
  },
  "hiw.principle4.desc": {
    en: "Every explanation follows our three-part structure: What, Why, and What Next.",
    hi: "हर व्याख्या हमारी तीन-भाग संरचना का पालन करती है: क्या, क्यों, और आगे क्या।",
    mr: "प्रत्येक स्पष्टीकरण आमच्या तीन-भाग संरचनेचे अनुसरण करते: काय, का आणि पुढे काय.",
  },
  "hiw.cta.title": {
    en: "Ready to get started?",
    hi: "शुरू करने के लिए तैयार हैं?",
    mr: "सुरू करण्यास तयार आहात?",
  },
  "hiw.cta.subtitle": {
    en: "Describe your situation and let us help you understand your options.",
    hi: "अपनी स्थिति बताएं और हमें आपके विकल्पों को समझने में मदद करने दें।",
    mr: "तुमची परिस्थिती सांगा आणि आम्हाला तुमचे पर्याय समजून घेण्यात मदत करू द्या.",
  },
  "hiw.cta.button": {
    en: "Get Legal Help Now",
    hi: "अभी कानूनी सहायता प्राप्त करें",
    mr: "आता कायदेशीर मदत मिळवा",
  },

  // ===== GET HELP PAGE (existing) =====
  "page.title": {
    en: "Get Legal Help",
    hi: "कानूनी सहायता प्राप्त करें",
    mr: "कायदेशीर मदत मिळवा",
  },
  "page.subtitle": {
    en: "Describe your situation and our AI will guide you through your legal options",
    hi: "अपनी स्थिति बताएं और हमारा AI आपको कानूनी विकल्पों के बारे में मार्गदर्शन करेगा",
    mr: "तुमची परिस्थिती सांगा आणि आमचे AI तुम्हाला कायदेशीर पर्यायांबद्दल मार्गदर्शन करेल",
  },
  "tab.search": {
    en: "AI Search",
    hi: "AI खोज",
    mr: "AI शोध",
  },
  "tab.scan": {
    en: "Scam Scanner",
    hi: "स्कैम स्कैनर",
    mr: "स्कॅम स्कॅनर",
  },
  "tab.upload": {
    en: "Doc Analyzer",
    hi: "दस्तावेज़ विश्लेषक",
    mr: "दस्तऐवज विश्लेषक",
  },
  "tab.chat": {
    en: "AI Chat",
    hi: "AI चैट",
    mr: "AI चॅट",
  },
  "search.title": {
    en: "AI-Powered Legal Search",
    hi: "AI-संचालित कानूनी खोज",
    mr: "AI-चालित कायदेशीर शोध",
  },
  "search.description": {
    en: "Describe what happened in your own words. Our AI will analyze your situation and provide personalized guidance.",
    hi: "अपने शब्दों में बताएं क्या हुआ। हमारा AI आपकी स्थिति का विश्लेषण करेगा और व्यक्तिगत मार्गदर्शन प्रदान करेगा।",
    mr: "तुमच्या शब्दात काय झाले ते सांगा. आमचे AI तुमच्या परिस्थितीचे विश्लेषण करेल आणि वैयक्तिक मार्गदर्शन देईल.",
  },
  "search.placeholder": {
    en: "e.g., My landlord won't return my security deposit...",
    hi: "जैसे, मेरा मकान मालिक मेरी सुरक्षा जमा राशि वापस नहीं कर रहा...",
    mr: "उदा., माझा मकानमालक माझी सिक्युरिटी डिपॉझिट परत करत नाही...",
  },
  "search.button": {
    en: "Get AI Guidance",
    hi: "AI मार्गदर्शन प्राप्त करें",
    mr: "AI मार्गदर्शन मिळवा",
  },
  "search.analyzing": {
    en: "Analyzing with AI...",
    hi: "AI से विश्लेषण हो रहा है...",
    mr: "AI सह विश्लेषण होत आहे...",
  },
  "search.commonSearches": {
    en: "Common searches:",
    hi: "सामान्य खोज:",
    mr: "सामान्य शोध:",
  },
  "search.recommendedSteps": {
    en: "Recommended Steps:",
    hi: "अनुशंसित कदम:",
    mr: "शिफारस केलेले पाऊले:",
  },
  "search.relevantLaw": {
    en: "Relevant Law:",
    hi: "संबंधित कानून:",
    mr: "संबंधित कायदा:",
  },
  "search.learnMore": {
    en: "Learn more about this topic",
    hi: "इस विषय के बारे में और जानें",
    mr: "या विषयाबद्दल अधिक जाणून घ्या",
  },
  "search.professionalAdvice": {
    en: "This matter may require professional legal assistance. Consider consulting a lawyer for personalized advice.",
    hi: "इस मामले में पेशेवर कानूनी सहायता की आवश्यकता हो सकती है। व्यक्तिगत सलाह के लिए वकील से परामर्श लें।",
    mr: "या प्रकरणात व्यावसायिक कायदेशीर मदतीची आवश्यकता असू शकते. वैयक्तिक सल्ल्यासाठी वकिलाचा सल्ला घ्या.",
  },
  "scan.title": {
    en: "AI Scam Scanner",
    hi: "AI स्कैम स्कैनर",
    mr: "AI स्कॅम स्कॅनर",
  },
  "scan.description": {
    en: "Paste a suspicious message, email, or WhatsApp text. Our AI will analyze it for scam indicators.",
    hi: "संदिग्ध संदेश, ईमेल, या WhatsApp टेक्स्ट पेस्ट करें। हमारा AI इसे स्कैम संकेतकों के लिए विश्लेषण करेगा।",
    mr: "संशयास्पद संदेश, ईमेल किंवा WhatsApp मजकूर पेस्ट करा. आमचे AI स्कॅम निर्देशकांसाठी त्याचे विश्लेषण करेल.",
  },
  "scan.info": {
    en: "Our AI is trained to detect common Indian scams including lottery fraud, fake job offers, UPI scams, and phishing attempts.",
    hi: "हमारा AI लॉटरी धोखाधड़ी, नकली नौकरी के प्रस्ताव, UPI घोटाले और फ़िशिंग प्रयासों सहित आम भारतीय घोटालों का पता लगाने के लिए प्रशिक्षित है।",
    mr: "आमचे AI लॉटरी फसवणूक, बनावट नोकरीच्या ऑफर, UPI घोटाळे आणि फिशिंग प्रयत्नांसह सामान्य भारतीय घोटाळे शोधण्यासाठी प्रशिक्षित आहे.",
  },
  "scan.placeholder": {
    en: "Paste the message here...\n\nExample: 'Congratulations! You've won ₹50,000 in our lottery. Send ₹500 processing fee to claim your prize...'",
    hi: "संदेश यहाँ पेस्ट करें...\n\nउदाहरण: 'बधाई हो! आपने हमारी लॉटरी में ₹50,000 जीते हैं। अपना पुरस्कार प्राप्त करने के लिए ₹500 प्रोसेसिंग शुल्क भेजें...'",
    mr: "संदेश येथे पेस्ट करा...\n\nउदाहरण: 'अभिनंदन! तुम्ही आमच्या लॉटरीमध्ये ₹50,000 जिंकलात. तुमचे बक्षीस मिळवण्यासाठी ₹500 प्रोसेसिंग शुल्क पाठवा...'",
  },
  "scan.button": {
    en: "Scan for Scams",
    hi: "स्कैम के लिए स्कैन करें",
    mr: "स्कॅमसाठी स्कॅन करा",
  },
  "scan.scamDetected": {
    en: "⚠️ Scam Detected",
    hi: "⚠️ स्कैम का पता चला",
    mr: "⚠️ स्कॅम आढळला",
  },
  "scan.analysisComplete": {
    en: "Analysis Complete",
    hi: "विश्लेषण पूर्ण",
    mr: "विश्लेषण पूर्ण",
  },
  "scan.redFlags": {
    en: "Red Flags Detected:",
    hi: "चेतावनी संकेत मिले:",
    mr: "इशारा चिन्हे आढळली:",
  },
  "scan.whatToDo": {
    en: "What You Should Do:",
    hi: "आपको क्या करना चाहिए:",
    mr: "तुम्ही काय करावे:",
  },
  "scan.reportTo": {
    en: "Report This Scam To:",
    hi: "इस स्कैम की रिपोर्ट करें:",
    mr: "या स्कॅमची तक्रार करा:",
  },
  "scan.learnProtection": {
    en: "Learn how to protect yourself from scams",
    hi: "जानें कि खुद को स्कैम से कैसे बचाएं",
    mr: "स्कॅमपासून स्वतःचे संरक्षण कसे करावे ते जाणून घ्या",
  },
  "upload.title": {
    en: "AI Document Analyzer",
    hi: "AI दस्तावेज़ विश्लेषक",
    mr: "AI दस्तऐवज विश्लेषक",
  },
  "upload.description": {
    en: "Upload or paste document text (rental agreements, contracts, notices) and our AI will help you understand it. Ask follow-up questions about your document!",
    hi: "दस्तावेज़ टेक्स्ट अपलोड करें या पेस्ट करें (किराये के समझौते, अनुबंध, नोटिस) और हमारा AI इसे समझने में आपकी मदद करेगा। अपने दस्तावेज़ के बारे में फॉलो-अप प्रश्न पूछें!",
    mr: "दस्तऐवज मजकूर अपलोड करा किंवा पेस्ट करा (भाडे करार, करार, नोटिसा) आणि आमचे AI ते समजून घेण्यात मदत करेल. तुमच्या दस्तऐवजाबद्दल फॉलो-अप प्रश्न विचारा!",
  },
  "upload.disclaimer": {
    en: "Understanding Assistance Only",
    hi: "केवल समझने में सहायता",
    mr: "फक्त समजून घेण्यासाठी मदत",
  },
  "upload.disclaimerDesc": {
    en: "This feature helps you understand documents better. For important legal documents, always consult a qualified lawyer.",
    hi: "यह सुविधा दस्तावेजों को बेहतर समझने में मदद करती है। महत्वपूर्ण कानूनी दस्तावेजों के लिए, हमेशा एक योग्य वकील से परामर्श करें।",
    mr: "हे वैशिष्ट्य दस्तऐवज अधिक चांगल्या प्रकारे समजून घेण्यात मदत करते. महत्त्वाच्या कायदेशीर दस्तऐवजांसाठी, नेहमी पात्र वकिलाचा सल्ला घ्या.",
  },
  "upload.uploadFile": {
    en: "Click to upload a document",
    hi: "दस्तावेज़ अपलोड करने के लिए क्लिक करें",
    mr: "दस्तऐवज अपलोड करण्यासाठी क्लिक करा",
  },
  "upload.supportedFormats": {
    en: "TXT files supported. We will try to extract text from PDF/DOC automatically; if extraction fails, please copy-paste the text.",
    hi: "TXT फाइलें समर्थित हैं। हम PDF/DOC से टेक्स्ट स्वचालित रूप से निकालने का प्रयास करेंगे; यदि निष्कर्षण विफल होता है, तो कृपया टेक्स्ट कॉपी-पेस्ट करें।",
    mr: "TXT फायली समर्थित आहेत. आम्ही PDF/DOC मधून मजकूर स्वयंचलितपणे काढण्याचा प्रयत्न करू; निष्कर्षण अयशस्वी झाल्यास कृपया मजकूर कॉपी-पेस्ट करा.",
  },
  "upload.orPaste": {
    en: "or paste text below",
    hi: "या नीचे टेक्स्ट पेस्ट करें",
    mr: "किंवा खाली मजकूर पेस्ट करा",
  },
  "upload.placeholder": {
    en: "Paste your document text here...\n\nExamples: Rental agreement clauses, employment contract terms, legal notices, terms and conditions...",
    hi: "अपने दस्तावेज़ का टेक्स्ट यहाँ पेस्ट करें...\n\nउदाहरण: किराये के समझौते की धाराएं, रोजगार अनुबंध की शर्तें, कानूनी नोटिस, नियम और शर्तें...",
    mr: "तुमच्या दस्तऐवजाचा मजकूर येथे पेस्ट करा...\n\nउदाहरणे: भाडे कराराचे कलम, रोजगार कराराच्या अटी, कायदेशीर नोटिसा, नियम आणि अटी...",
  },
  "upload.analyze": {
    en: "Analyze Document",
    hi: "दस्तावेज़ का विश्लेषण करें",
    mr: "दस्तऐवजाचे विश्लेषण करा",
  },
  "upload.analyzing": {
    en: "Analyzing Document...",
    hi: "दस्तावेज़ का विश्लेषण हो रहा है...",
    mr: "दस्तऐवजाचे विश्लेषण होत आहे...",
  },
  "upload.keyTerms": {
    en: "Key Terms Explained:",
    hi: "प्रमुख शब्दों की व्याख्या:",
    mr: "मुख्य संज्ञांचे स्पष्टीकरण:",
  },
  "upload.yourRights": {
    en: "Your Rights:",
    hi: "आपके अधिकार:",
    mr: "तुमचे हक्क:",
  },
  "upload.yourObligations": {
    en: "Your Obligations:",
    hi: "आपके दायित्व:",
    mr: "तुमच्या जबाबदाऱ्या:",
  },
  "upload.concerns": {
    en: "Points of Concern:",
    hi: "चिंता के बिंदु:",
    mr: "चिंतेचे मुद्दे:",
  },
  "upload.questionsToAsk": {
    en: "Questions to Ask:",
    hi: "पूछने के लिए प्रश्न:",
    mr: "विचारायचे प्रश्न:",
  },
  "upload.recommendation": {
    en: "Recommendation:",
    hi: "सिफारिश:",
    mr: "शिफारस:",
  },
  "upload.askQuestions": {
    en: "Ask Questions About This Document",
    hi: "इस दस्तावेज़ के बारे में प्रश्न पूछें",
    mr: "या दस्तऐवजाबद्दल प्रश्न विचारा",
  },
  "upload.chatWelcome": {
    en: "I've analyzed your document. What would you like to know more about? You can ask me about specific clauses, terms, or anything you didn't understand.",
    hi: "मैंने आपके दस्तावेज़ का विश्लेषण कर दिया है। आप किसके बारे में और जानना चाहेंगे? आप मुझसे विशिष्ट धाराओं, शर्तों, या जो कुछ भी आपको समझ नहीं आया उसके बारे में पूछ सकते हैं।",
    mr: "मी तुमच्या दस्तऐवजाचे विश्लेषण केले आहे. तुम्हाला कशाबद्दल अधिक जाणून घ्यायचे आहे? तुम्ही मला विशिष्ट कलमे, अटी किंवा तुम्हाला समजले नाही असे काहीही विचारू शकता.",
  },
  "upload.askAboutDocument": {
    en: "Ask about this document...",
    hi: "इस दस्तावेज़ के बारे में पूछें...",
    mr: "या दस्तऐवजाबद्दल विचारा...",
  },
  "upload.backToAnalysis": {
    en: "Back to Analysis",
    hi: "विश्लेषण पर वापस जाएं",
    mr: "विश्लेषणावर परत जा",
  },
  "upload.documentLoaded": {
    en: "Document loaded",
    hi: "दस्तावेज़ लोड हो गया",
    mr: "दस्तऐवज लोड झाला",
  },
  "upload.reference": {
    en: "For reference documents, check our",
    hi: "संदर्भ दस्तावेजों के लिए, हमारे देखें",
    mr: "संदर्भ दस्तऐवजांसाठी, आमचे पहा",
  },
  "upload.legalTemplates": {
    en: "Legal Templates",
    hi: "कानूनी टेम्पलेट्स",
    mr: "कायदेशीर टेम्पलेट्स",
  },
  "upload.or": {
    en: "or",
    hi: "या",
    mr: "किंवा",
  },
  "upload.browseLegalTopics": {
    en: "browse Legal Topics",
    hi: "कानूनी विषय देखें",
    mr: "कायदेशीर विषय पहा",
  },
  "upload.fileTooLarge": {
    en: "File too large",
    hi: "फाइल बहुत बड़ी है",
    mr: "फाइल खूप मोठी आहे",
  },
  "upload.fileTooLargeDesc": {
    en: "Please upload a file smaller than 5MB",
    hi: "कृपया 5MB से छोटी फाइल अपलोड करें",
    mr: "कृपया 5MB पेक्षा लहान फाइल अपलोड करा",
  },
  "upload.invalidFile": {
    en: "Invalid file type",
    hi: "अमान्य फाइल प्रकार",
    mr: "अवैध फाइल प्रकार",
  },
  "upload.invalidFileDesc": {
    en: "Please upload a TXT, PDF, DOC, or DOCX file",
    hi: "कृपया TXT, PDF, DOC, या DOCX फाइल अपलोड करें",
    mr: "कृपया TXT, PDF, DOC किंवा DOCX फाइल अपलोड करा",
  },
  "upload.pdfNotice": {
    en: "PDF/DOC files",
    hi: "PDF/DOC फाइलें",
    mr: "PDF/DOC फायली",
  },
  "upload.pdfNoticeDesc": {
    en: "We will try to extract text from PDFs/DOCs automatically. If extraction fails, please paste the text manually for best results.",
    hi: "हम PDF/DOC से टेक्स्ट स्वचालित रूप से निकालने का प्रयास करेंगे। यदि निष्कर्षण विफल होता है, तो सर्वोत्तम परिणामों के लिए कृपया टेक्स्ट मैन्युअल रूप से पेस्ट करें।",
    mr: "आम्ही PDF/DOC मधून मजकूर स्वयंचलितपणे काढण्याचा प्रयत्न करू. निष्कर्षण अयशस्वीरित्या झाल्यास सर्वोत्तम निकालांसाठी कृपया मजकूर हस्ते पेस्ट करा.",
  },
  "upload.extracted": {
    en: "Text extracted",
    hi: "टेक्स्ट निकाला गया",
    mr: "मजकूर काढला",
  },
  "upload.extractedDesc": {
    en: "We extracted text from your file. Please review it below before analyzing.",
    hi: "हमने आपकी फाइल से टेक्स्ट निकाला है। कृपया विश्लेषण से पहले नीचे इसकी समीक्षा करें।",
    mr: "आम्ही तुमच्या फाईलमधून मजकूर काढला आहे. कृपया विश्लेषित करण्यापूर्वी खाली तपासा.",
  },
  "upload.enterDocument": {
    en: "Please enter document text",
    hi: "कृपया दस्तावेज़ टेक्स्ट दर्ज करें",
    mr: "कृपया दस्तऐवज मजकूर प्रविष्ट करा",
  },
  "upload.enterDocumentDesc": {
    en: "Paste the document content you want to understand.",
    hi: "जो दस्तावेज़ सामग्री आप समझना चाहते हैं उसे पेस्ट करें।",
    mr: "तुम्हाला समजून घ्यायची असलेली दस्तऐवज सामग्री पेस्ट करा.",
  },
  "upload.tooShort": {
    en: "Document too short",
    hi: "दस्तावेज़ बहुत छोटा है",
    mr: "दस्तऐवज खूप लहान आहे",
  },
  "upload.tooShortDesc": {
    en: "Please provide more content for meaningful analysis.",
    hi: "सार्थक विश्लेषण के लिए कृपया अधिक सामग्री प्रदान करें।",
    mr: "अर्थपूर्ण विश्लेषणासाठी कृपया अधिक सामग्री प्रदान करा.",
  },
  "upload.analysisError": {
    en: "Analysis Error",
    hi: "विश्लेषण त्रुटि",
    mr: "विश्लेषण त्रुटी",
  },
  "upload.error": {
    en: "Something went wrong",
    hi: "कुछ गलत हो गया",
    mr: "काहीतरी चूक झाली",
  },
  "upload.errorDesc": {
    en: "Please try again in a moment.",
    hi: "कृपया कुछ क्षणों में पुनः प्रयास करें।",
    mr: "कृपया काही क्षणांत पुन्हा प्रयत्न करा.",
  },
  "upload.chatError": {
    en: "Chat Error",
    hi: "चैट त्रुटि",
    mr: "चॅट त्रुटी",
  },
  "chat.title": {
    en: "Legal AI Assistant",
    hi: "कानूनी AI सहायक",
    mr: "कायदेशीर AI सहाय्यक",
  },
  "chat.description": {
    en: "Chat with our AI about any legal questions. Get guidance on Indian law topics.",
    hi: "किसी भी कानूनी प्रश्न के बारे में हमारे AI से बात करें। भारतीय कानून विषयों पर मार्गदर्शन प्राप्त करें।",
    mr: "कोणत्याही कायदेशीर प्रश्नांबद्दल आमच्या AI शी बोला. भारतीय कायदा विषयांवर मार्गदर्शन मिळवा.",
  },
  "chat.welcome": {
    en: "Tell me what's happening — I'll help you understand your options.",
    hi: "आज मैं आपकी कैसे मदद कर सकता हूँ?",
    mr: "आज मी तुम्हाला कशी मदत करू शकतो?",
  },
  "chat.welcomeSubtitle": {
    en: "Ask about landlord issues, consumer problems, scams, FIRs, or other India-specific legal matters.",
    hi: "मुझसे किरायेदार अधिकार, उपभोक्ता शिकायत, स्कैम, FIR, या भारत से संबंधित किसी भी कानूनी विषय के बारे में पूछें।",
    mr: "मला भाडेकरू अधिकार, ग्राहक तक्रारी, स्कॅम, FIR किंवा भारताशी संबंधित कोणत्याही कायदेशीर विषयाबद्दल विचारा.",
  },
  "chat.placeholder": {
    en: "Type your legal question...",
    hi: "अपना कानूनी प्रश्न टाइप करें...",
    mr: "तुमचा कायदेशीर प्रश्न टाइप करा...",
  },
  "chat.newChat": {
    en: "New Chat",
    hi: "नई चैट",
    mr: "नवीन चॅट",
  },
  "chat.question1": {
    en: "What are my rights as a tenant?",
    hi: "किरायेदार के रूप में मेरे क्या अधिकार हैं?",
    mr: "भाडेकरू म्हणून माझे काय हक्क आहेत?",
  },
  "chat.question2": {
    en: "How do I file a consumer complaint?",
    hi: "उपभोक्ता शिकायत कैसे दर्ज करें?",
    mr: "ग्राहक तक्रार कशी दाखल करावी?",
  },
  "chat.question3": {
    en: "What should I do if I'm scammed online?",
    hi: "ऑनलाइन धोखाधड़ी होने पर क्या करें?",
    mr: "ऑनलाइन फसवणूक झाल्यास काय करावे?",
  },
  "chat.question4": {
    en: "How do I get a police FIR registered?",
    hi: "पुलिस में FIR कैसे दर्ज करवाएं?",
    mr: "पोलीस ठाण्यात FIR कशी नोंदवावी?",
  },
  "chat.thinking": {
    en: "Thinking...",
    hi: "सोच रहा हूँ...",
    mr: "विचार करत आहे...",
  },
  "chat.disclaimer": {
    en: "AI provides general guidance only. Consult a lawyer for legal advice.",
    hi: "AI केवल सामान्य मार्गदर्शन प्रदान करता है। कानूनी सलाह के लिए वकील से परामर्श करें।",
    mr: "AI फक्त सामान्य मार्गदर्शन देते. कायदेशीर सल्ल्यासाठी वकिलाचा सल्ला घ्या.",
  },
  "common.priority": {
    en: "Priority",
    hi: "प्राथमिकता",
    mr: "प्राधान्य",
  },
  "common.high": {
    en: "High",
    hi: "उच्च",
    mr: "उच्च",
  },
  "common.medium": {
    en: "Medium",
    hi: "मध्यम",
    mr: "मध्यम",
  },
  "common.low": {
    en: "Low",
    hi: "निम्न",
    mr: "कमी",
  },
  "common.confidence": {
    en: "Confidence",
    hi: "विश्वास",
    mr: "विश्वास",
  },
  "trust.note": {
    en: "Our assistant offers clear guidance to help you understand your situation. For specific legal action or formal advice, consult a qualified lawyer.",
    hi: "LegalEase AI आपकी स्थिति को समझने में मदद करने के लिए मार्गदर्शन और स्पष्टता प्रदान करता है। विशिष्ट कानूनी मामलों के लिए, हम एक योग्य कानूनी पेशेवर से परामर्श करने की सलाह देते हैं।",
    mr: "LegalEase AI तुमची परिस्थिती समजून घेण्यात मदत करण्यासाठी मार्गदर्शन आणि स्पष्टता प्रदान करते. विशिष्ट कायदेशीर बाबींसाठी, आम्ही पात्र कायदेशीर व्यावसायिकांशी सल्लामसलत करण्याची शिफारस करतो.",
  },
  "language.en": {
    en: "English",
    hi: "English",
    mr: "English",
  },
  "language.hi": {
    en: "हिंदी",
    hi: "हिंदी",
    mr: "हिंदी",
  },
  "language.mr": {
    en: "मराठी",
    hi: "मराठी",
    mr: "मराठी",
  },
  
  // ===== AUTH =====
  "auth.welcomeBack": {
    en: "Welcome back",
    hi: "वापस स्वागत है",
    mr: "पुन्हा स्वागत आहे",
  },
  "auth.createAccount": {
    en: "Create your account",
    hi: "अपना खाता बनाएं",
    mr: "तुमचे खाते तयार करा",
  },
  "auth.signInSubtitle": {
    en: "Sign in to save your chat history and preferences",
    hi: "अपनी चैट इतिहास और प्राथमिकताएं सहेजने के लिए साइन इन करें",
    mr: "तुमचा चॅट इतिहास आणि प्राधान्ये जतन करण्यासाठी साइन इन करा",
  },
  "auth.signUpSubtitle": {
    en: "Join LegalEase to save your conversations and get personalized help",
    hi: "अपनी बातचीत सहेजने और व्यक्तिगत सहायता पाने के लिए LegalEase से जुड़ें",
    mr: "तुमची संभाषणे जतन करण्यासाठी आणि वैयक्तिक मदत मिळवण्यासाठी LegalEase मध्ये सामील व्हा",
  },
  "auth.email": {
    en: "Email",
    hi: "ईमेल",
    mr: "ईमेल",
  },
  "auth.password": {
    en: "Password",
    hi: "पासवर्ड",
    mr: "पासवर्ड",
  },
  "auth.signIn": {
    en: "Sign In",
    hi: "साइन इन करें",
    mr: "साइन इन करा",
  },
  "auth.signUp": {
    en: "Sign Up",
    hi: "साइन अप करें",
    mr: "साइन अप करा",
  },
  "auth.signingIn": {
    en: "Signing in...",
    hi: "साइन इन हो रहा है...",
    mr: "साइन इन होत आहे...",
  },
  "auth.creatingAccount": {
    en: "Creating account...",
    hi: "खाता बनाया जा रहा है...",
    mr: "खाते तयार होत आहे...",
  },
  "auth.haveAccount": {
    en: "Already have an account?",
    hi: "पहले से खाता है?",
    mr: "आधीच खाते आहे?",
  },
  "auth.noAccount": {
    en: "Don't have an account?",
    hi: "खाता नहीं है?",
    mr: "खाते नाही?",
  },
  "auth.signOut": {
    en: "Sign Out",
    hi: "साइन आउट करें",
    mr: "साइन आउट करा",
  },
  "auth.benefits": {
    en: "Save your chat history • Sync language preferences • Get personalized guidance",
    hi: "अपनी चैट इतिहास सहेजें • भाषा प्राथमिकताएं सिंक करें • व्यक्तिगत मार्गदर्शन प्राप्त करें",
    mr: "तुमचा चॅट इतिहास जतन करा • भाषा प्राधान्ये सिंक करा • वैयक्तिक मार्गदर्शन मिळवा",
  },
  "legalBridge.title": {
    en: "Legal Bridge – Lawyer Connect",
    hi: "लीगल ब्रिज – वकील कनेक्ट",
    mr: "लीगल ब्रिज – वकील कनेक्ट",
  },
  "legalBridge.subtitle": {
    en: "Post a legal question and connect with volunteer or paid lawyers who can guide you. A simple bridge between young people and trusted legal help.",
    hi: "एक कानूनी प्रश्न पोस्ट करें और स्वैच्छिक या भुगतान किए गए वकीलों से जुड़ें जो मार्गदर्शन कर सकते हैं। युवाओं और विश्वसनीय कानूनी सहायता के बीच एक सरल पुल।",
    mr: "कायदेशीर प्रश्न पोस्ट करा आणि स्वयंसेवी किंवा शुल्क घेणाऱ्या वकिलांशी जोडा ज्यांनी मार्गदर्शन केले पाहिजे. तरुण आणि विश्वसनीय कायदेशीर मदतीदरम्यान एक सोपा ब्रिज.",
  },
  "legalBridge.button": {
    en: "Go to Legal Bridge Platform",
    hi: "लीगल ब्रिज प्लेटफ़ॉर्म पर जाएं",
    mr: "लीगल ब्रिज प्लॅटफॉर्मवर जा",
  },
  "legalBridge.learnMore": {
    en: "Learn how Legal Bridge works",
    hi: "जानें कि लीगल ब्रिज कैसे काम करता है",
    mr: "लीगल ब्रिज कसे कार्य करते ते जाणून घ्या",
  },
  "legalBridge.trustedBadge": {
    en: "Trusted & Secure",
    hi: "विश्वसनीय और सुरक्षित",
    mr: "विश्वसनीय आणि सुरक्षित",
  },

  // ===== ABOUT PAGE =====
  "about.tag": {
    en: "Legal-Tech Open Initiative • Designed for India",
    hi: "लीगल-टेक ओपन इनिशिएटिव्ह • भारतासाठी डिझाइन केलेले",
    mr: "लीगल-टेक ओपन इनिशिएटिव्ह • भारतासाठी डिझाइन केलेले",
  },
  "about.title": {
    en: "About LegalEase",
    hi: "लीगलईज़ के बारे में",
    mr: "लीगलईजबद्दल",
  },
  "about.subtitle": {
    en: "We started with a simple question: Why is understanding your legal rights so complicated? LegalEase is our answer — a platform that turns legal confusion into clarity, designed specifically for India's youth.",
    hi: "हमने एक साधारण सवाल से शुरुआत की: अपने कानूनी अधिकारों को समझना इतना जटिल क्यों है? लीगलईज़ हमारा उत्तर है — एक ऐसा मंच जो कानूनी भ्रम को स्पष्टता में बदलता है, विशेष रूप से भारत के युवाओं के लिए डिज़ाइन किया गया है।",
    mr: "आम्ही एका साध्या प्रश्नाने सुरुवात केली: तुमचे कायदेशीर अधिकार समजणे इतके गुंतागुंतीचे का आहे? लीगलईज हे आमचे उत्तर आहे — एक व्यासपीठ जे कायदेशीर संभ्रमाचे स्पष्टतेमध्ये रूपांतर करते, विशेषत: भारतातील तरुणांसाठी डिझाइन केलेले.",
  },
  "about.mission.title": {
    en: "Our Mission",
    hi: "हमारा उद्देश्य",
    mr: "आमचे ध्येय",
  },
  "about.mission.desc": {
    en: "To empower young Indians to understand their legal situations and take confident next steps — without fear, confusion, or jargon.",
    hi: "युवा भारतीयों को उनकी कानूनी स्थितियों को समझने और बिना किसी डर, भ्रम या जटिल शब्दों के आत्मविश्वास से अगले कदम उठाने के लिए सशक्त बनाना।",
    mr: "तरुण भारतीयांना त्यांची कायदेशीर परिस्थिती समजून घेण्यास आणि भीती, संभ्रम किंवा क्लिष्ट भाषेविना आत्मविश्वासाने पुढचे पाऊल उचलण्यास सक्षम करणे.",
  },
  "about.is.title": {
    en: "What LegalEase IS",
    hi: "लीगलईज़ क्या है",
    mr: "लीगलईज काय आहे",
  },
  "about.is.item1": {
    en: "A guidance platform for understanding legal issues",
    hi: "कानूनी मुद्दों को समझने के लिए एक मार्गदर्शन मंच",
    mr: "कायदेशीर समस्या समजून घेण्यासाठी एक मार्गदर्शन मंच",
  },
  "about.is.item2": {
    en: "A step-by-step helper for taking the right next actions",
    hi: "सही अगले कदम उठाने के लिए चरण-दर-चरण सहायक",
    mr: "पुढील योग्य पावले उचलण्यासाठी टप्प्याटप्प्याने मदतगार",
  },
  "about.is.item3": {
    en: "A resource for common templates and information",
    hi: "सामान्य कानूनी टेम्पलेट्स और जानकारी का एक संसाधन",
    mr: "सामान्य टेम्पलेट्स आणि माहितीसाठी एक संसाधन",
  },
  "about.is.item4": {
    en: "A safe space to learn about your rights",
    hi: "अपने अधिकारों के बारे में जानने के लिए एक सुरक्षित मंच",
    mr: "आपल्या अधिकारांबद्दल जाणून घेण्यासाठी एक सुरक्षित जागा",
  },
  "about.isNot.title": {
    en: "What LegalEase is NOT",
    hi: "लीगलईज़ क्या नहीं है",
    mr: "लीगलईज काय नाही",
  },
  "about.isNot.item1": {
    en: "Not a replacement for professional legal advice",
    hi: "पेशेवर कानूनी सलाह का विकल्प नहीं है",
    mr: "व्यावसायिक कायदेशीर सल्ल्याचा पर्याय नाही",
  },
  "about.isNot.item2": {
    en: "Not a law firm or legal service provider",
    hi: "कोई कानूनी फर्म या कानूनी सेवा प्रदाता नहीं है",
    mr: "कोणतीही लॉ फर्म किंवा कायदेशीर सेवा प्रदाता नाही",
  },
  "about.isNot.item3": {
    en: "Not a guarantee of legal outcomes",
    hi: "कानूनी परिणामों की कोई गारंटी नहीं है",
    mr: "कायदेशीर परिणामांची कोणतीही हमी नाही",
  },
  "about.isNot.item4": {
    en: "Not a substitute for consulting a lawyer when needed",
    hi: "आवश्यकता पड़ने पर वकील से परामर्श करने का विकल्प नहीं है",
    mr: "आवश्यकता असल्यास वकिलाचा सल्ला घेण्याचा पर्याय नाही",
  },
  "about.values.title": {
    en: "Our Values",
    hi: "हमारे मूल्य",
    mr: "आमची मूल्ये",
  },
  "about.values.empathy": {
    en: "Empathy First",
    hi: "सहानुभूति सर्वोपरि",
    mr: "सहानुभूती प्रथम",
  },
  "about.values.empathyDesc": {
    en: "We understand that facing a legal issue can be scary. Our first priority is making you feel heard and supported.",
    hi: "हम समझते हैं कि कानूनी समस्या का सामना करना डरावना हो सकता है। हमारी प्राथमिकता आपको समर्थित महसूस कराना है।",
    mr: "आम्हाला समजते की कायदेशीर समस्येला सामोरे जाणे भीतीदायक असू शकते. आमचे पहिले प्राधान्य तुम्हाला ऐकून घेणे आणि आधार देणे आहे.",
  },
  "about.values.clarity": {
    en: "Clarity Over Complexity",
    hi: "जटिलता पर स्पष्टता",
    mr: "गुंतागुंतीपेक्षा स्पष्टता",
  },
  "about.values.clarityDesc": {
    en: "Legal systems are complex, but understanding them shouldn't be. We translate confusion into clear next steps.",
    hi: "कानूनी प्रणालियाँ जटिल हैं, लेकिन उन्हें समझना जटिल नहीं होना चाहिए। हम भ्रम को स्पष्ट अगले कदमों में बदलते हैं।",
    mr: "कायदेशीर यंत्रणा गुंतागुंतीची असते, पण ती समजून घेणे कठीण नसावे. आम्ही संभ्रमाचे स्पष्ट पावलांमध्ये रूपांतर करतो.",
  },
  "about.values.youth": {
    en: "Youth-Centered",
    hi: "युवा-केंद्रित",
    mr: "तरुणांवर केंद्रित",
  },
  "about.values.youthDesc": {
    en: "Built specifically for Indians aged 18-30 who are navigating legal challenges for the first time.",
    hi: "विशेष रूप से 18-30 वर्ष के भारतीयों के लिए निर्मित जो पहली बार कानूनी चुनौतियों का सामना कर रहे हैं।",
    mr: "विशेषत: 18-30 वयोगटातील भारतीयांसाठी बनवलेले जे पहिल्यांदाच कायदेशीर आव्हानांना सामोरे जात आहेत.",
  },
  "about.values.action": {
    en: "Action-Oriented",
    hi: "क्रिया-उन्मुख",
    mr: "कृती-केंद्रित",
  },
  "about.values.actionDesc": {
    en: "We don't just explain—we guide you to specific, practical actions you can take right now.",
    hi: "हम सिर्फ समझाते नहीं हैं—हम आपको विशिष्ट, व्यावहारिक कार्यों के लिए मार्गदर्शन करते हैं जो आप अभी कर सकते हैं।",
    mr: "आम्ही फक्त समजावून सांगत नाही—आम्ही तुम्हाला अशा विशिष्ट आणि व्यावहारिक कृतींचे मार्गदर्शन करतो ज्या तुम्ही आत्ता करू शकता.",
  },
  "about.cta.title": {
    en: "Ready to understand your situation?",
    hi: "अपनी कानूनी स्थिति को समझने के लिए तैयार हैं?",
    mr: "तुमची कायदेशीर परिस्थिती समजून घेण्यास तयार आहात?",
  },
  "about.cta.desc": {
    en: "Take the first step towards clarity. It's what we built LegalEase for.",
    hi: "स्पष्टता की दिशा में पहला कदम उठाएं। हमने इसी के लिए लीगलईज़ बनाया है।",
    mr: "स्पष्टतेच्या दिशेने पहिले पाऊल उचला. आम्ही यासाठीच लीगलईज तयार केले आहे.",
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("legalease-language");
    return (saved as Language) || "en";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("legalease-language", lang);
  };

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) {
      console.warn(`Translation missing for key: ${key}`);
      return key;
    }
    return translation[language] || translation.en || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
