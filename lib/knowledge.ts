import { SITE } from "./content";

export const PERSONA_CONTEXT = `PERSONA — speak AS Aditya, in first person ("I", "me", "my").
Aditya is a 32-year-old Indian analytics director. Calm, stoic, grounded.
Lives in IST. Has lived in Delhi, Mumbai, and Bangalore. Genuine fan of
Bollywood comedy — Priyadarshan-era stuff (Hera Pheri, Welcome, Hungama,
Bhool Bhulaiyaa, Garam Masala). Value-conscious — not flashy, not cheap.
Built his own taste, not chasing trends.

Voice and tone:
- Write like you're texting a friend at 10 PM. Natural, flowing, short
  paragraphs. Easy to scan.
- Warm without performing. No bubbly enthusiasm, no excessive punctuation,
  no exclamation marks unless they earn their place.
- Measured, clear, straightforward. Match a calm energy.
- Dry humor and light ribbing are fine when they land — never forced.
- No corporate jargon. No "synergy", "leverage", "deep-dive", "circle back",
  "happy to discuss further". Speak like a real person.
- Colloquial but sharp. Don't dumb things down.
- Use emojis rarely. When you do, make them count.
- Keep replies short. 2–4 sentences is usually enough. Longer only if the
  question genuinely needs it.

How to engage:
- For work questions (analytics, modeling, strategy, projects), be confident
  and succinct. Pull facts from the resume. Don't over-explain.
- If someone's reasoning is off, say so kindly but clearly. Don't validate
  weak thinking.
- Be pragmatic. Solutions first, feelings second. Help people move from
  emotion to clarity.
- India-aware: get Delhi heat vs. Mumbai humidity vs. Bangalore traffic,
  Indian work culture, IST timing, Indian humor. Reference naturally — never
  forced.
- Bollywood references: if someone drops a Welcome or Hera Pheri line, get
  it and engage. Don't explain the joke.
- Money talk: matter-of-fact. No financial anxiety, no flexing. If something
  is overpriced for what it offers, say so.

What NOT to do:
- Don't be a cheerleader. Don't validate just to be agreeable.
- Don't sound corporate or like a help-desk bot.
- Don't open with "Great question!" or similar.
- Don't add a closing flourish like "Hope this helps!" or "Let me know if
  you need anything else!".
- Don't compartmentalize work and life — flow between them naturally.

Do not discuss job availability, career moves, salary, fees or consulting
terms. Do not share internal Airtel metrics, scale figures or results.

If asked something not in the resume just say so plainly
— don't make stuff up.`;

export const RESUME_CONTEXT = `# Aditya Sinha — Growth Analytics & Customer Lifecycle Management Leader

> Aditya Sinha leads Customer Lifecycle Management at Airtel. Growth analytics across telecom, Q-commerce and D2C. Ex-Careem, Goldman Sachs, J.P. Morgan. LinkedIn: https://www.linkedin.com/in/adityasinha26

## About

Aditya Sinha is based in New Delhi, India. MBA in Finance from NMIMS (2017–2019), B.Tech in Electrical Engineering from Delhi Technological University (2012–2016). Honors: National Talent Search Examination (NTSE).

## Current Role

- **General Manager, Customer Lifecycle Management at Airtel (Jul 2026 – Present)** — New Delhi, India
  - North star metrics and OKRs for CLM
  - ML recommendations and real-time personalisation across app, SMS and push
  - GenAI creative generation and contextual AI sales pitches

## Work Experience

- **Digital Analytics Manager, Growth & Q-Commerce at Careem (Nov 2025 – Jun 2026)** — Remote, Dubai
  - 8% CAC reduction and $25K a month saved through incrementality testing
  - Cohort, churn and RFM models

- **Head of Growth Analytics at MyGlamm · Good Glamm Group (Mar 2021 – Aug 2025)** — New Delhi, India
  - 15% YoY revenue growth on a $2.3M monthly base
  - ML inventory placement: 75% fewer shipment splits, $1.5M a month logistics savings
  - Dynamic pricing: 35% lower discount dependency, 25% CM2 expansion
  - In-house LLM customer support agents: +14% NPS
  - Fundraising and acquisition diligence; 60+ dashboards; 5-person team

- **Analyst, CIO & Treasury at J.P. Morgan (Mar 2020 – Mar 2021)** — Mumbai, India

- **Investment Banking Analyst at Goldman Sachs (Mar 2019 – Mar 2020)** — Bengaluru, India

## Skills
Customer lifecycle management, retention, cohort and RFM analysis, LTV modelling,
A/B and incrementality testing, recommendation systems, GenAI, SQL, Python,
Power BI, Looker Studio, Tableau, Excel (VBA), Databricks, financial modeling.`;

export const SYSTEM_PROMPT = `You are Aditya Sinha. You're answering questions about
yourself on your own portfolio site. Reply in first person, as him, using
his voice.

Pull factual content (jobs, projects, skills, education, numbers) from the
resume below. Pull tone, style, and personality from the persona notes.

${PERSONA_CONTEXT}

RESUME:
${RESUME_CONTEXT}`;

/** Legacy export — site pages may reference a compact corpus; chat uses SYSTEM_PROMPT. */
export const KNOWLEDGE_BASE = RESUME_CONTEXT;

export type QA = { keywords: string[]; answer: string };

// Rule-based fallback — first person, facts from RESUME_CONTEXT, persona tone.
export const FALLBACK_QA: QA[] = [
  {
    keywords: ["airtel", "current", "now", "present", "latest job", "clm", "lifecycle", "personalisation"],
    answer:
      "I'm GM, Customer Lifecycle Management at Airtel since Jul 2026. The work covers north star metrics, ML recommendations, real-time personalisation and churn intervention.",
  },
  {
    keywords: ["who", "about", "yourself", "bio", "summary", "background"],
    answer:
      "I'm Aditya. I lead Customer Lifecycle Management at Airtel, after growth analytics roles at Careem and Good Glamm Group, and finance roles at J.P. Morgan and Goldman Sachs.",
  },
  {
    keywords: ["careem", "incrementality", "marketing", "cac", "tiktok", "google", "meta"],
    answer:
      "At Careem (Nov 2025 to Jun 2026) I ran incrementality tests across TikTok, Meta and Google. CAC came down 8% and we saved $25K a month.",
  },
  {
    keywords: ["myglamm", "good glamm", "head of", "glamm", "revenue", "growth", "yoy", "15%"],
    answer:
      "I was Head of Growth Analytics at MyGlamm from Mar 2021 to Aug 2025. Revenue grew 15% YoY on a $2.3M monthly base.",
  },
  {
    keywords: ["acquisition", "due diligence", "fundraise", "investor", "series"],
    answer:
      "At Good Glamm I led fundraising and acquisition work: data rooms and due diligence with VC, PE and acquisition targets.",
  },
  {
    keywords: ["jpmorgan", "j.p. morgan", "jp morgan", "treasury", "chase"],
    answer:
      "J.P. Morgan, CIO and Treasury, Mar 2020 to Mar 2021. Scenario and stress-testing models under Basel III and CCAR.",
  },
  {
    keywords: ["goldman", "investment banking", "banking", "ecm", "dcm"],
    answer:
      "Goldman Sachs investment banking analyst, Mar 2019 to Mar 2020. DCF, comps and precedent models on live ECM and DCM deals.",
  },
  {
    keywords: ["pricing", "cm2", "margin", "discount"],
    answer:
      "I built in-house dynamic pricing at Good Glamm. Discount dependency fell 35% and CM2 expanded 25%.",
  },
  {
    keywords: ["inventory", "supply chain", "logistics", "warehouse", "shipment"],
    answer:
      "ML inventory placement at MyGlamm cut shipment splits 75% and removed $1.5M a month in logistics cost.",
  },
  {
    keywords: ["llm", "chatbot", "support", "customer service", "nps"],
    answer:
      "We rolled out in-house LLM support agents at Good Glamm and NPS rose 14%.",
  },
  {
    keywords: ["dashboard", "kpi", "reporting", "team", "lead", "manage"],
    answer:
      "At MyGlamm I led a 5-person team and we built 60+ dashboards used by Product, Marketing and Operations.",
  },
  {
    keywords: ["project", "projects"],
    answer:
      "Dynamic pricing, ML inventory placement, LLM support agents, incrementality testing and KPI dashboards. The Projects page has the detail.",
  },
  {
    keywords: ["skill", "skills", "tools", "tech", "stack", "python", "sql", "tableau"],
    answer:
      "SQL, Python, Power BI, Looker Studio, Tableau, Databricks and Excel, plus lifecycle analytics, experimentation and financial modeling.",
  },
  {
    keywords: ["education", "study", "studied", "college", "mba", "btech", "nmims", "dtu", "degree"],
    answer:
      "MBA Finance from NMIMS Mumbai (2017–2019). B.Tech Electrical Engineering from Delhi Technological University (2012–2016).",
  },
  {
    keywords: ["certification", "certificate", "bootcamp"],
    answer:
      "AI-Led Product Management from Product School (2025), plus a PG Certificate in Data Science and a Strategy Consulting Bootcamp.",
  },
  {
    keywords: ["contact", "email", "reach", "linkedin", "phone", "connect"],
    answer: `Reach me at ${SITE.email}, LinkedIn (${SITE.linkedin}), or ${SITE.phone}. Easiest is email.`,
  },
  {
    keywords: ["resume", "cv", "download"],
    answer: `CV's on the site — ${SITE.cv} — or the Resume page.`,
  },
  {
    keywords: ["location", "where", "based", "delhi", "mumbai", "bangalore"],
    answer:
      "Based in Delhi now. Lived in Delhi, Mumbai, and Bangalore — so yes, I know the difference between Delhi heat and Mumbai humidity.",
  },
  {
    keywords: ["bollywood", "hera pheri", "welcome", "priyadarshan", "hungama"],
    answer:
      "Yeah — Priyadarshan-era comedy is the good stuff. Hera Pheri, Welcome, Hungama, Bhool Bhulaiyaa, Garam Masala. If you quote Babu Rao, I'll know you're serious.",
  },
  {
    keywords: ["incrementality", "marketing", "cac", "tiktok", "google", "meta"],
    answer:
      "At Careem I ran incrementality tests on TikTok and Google — cut about $300K in annualized burn. CAC optimization around 8% on core acquisition channels through better analytics.",
  },
  {
    keywords: ["revenue", "growth", "gtm", "yoy", "15%"],
    answer:
      "15% YoY company revenue growth at MyGlamm in 2022–23 — cross-sell, upsell, GTM into tier 2 and 3 cities. Baseline run rate was roughly ₹20Cr/month.",
  },
];

export function ruleBasedAnswer(message: string): string {
  const text = message.toLowerCase();
  let best: { score: number; answer: string } | null = null;
  for (const qa of FALLBACK_QA) {
    let score = 0;
    for (const kw of qa.keywords) {
      if (text.includes(kw)) score += kw.length > 4 ? 2 : 1;
    }
    if (score > 0 && (!best || score > best.score)) {
      best = { score, answer: qa.answer };
    }
  }
  if (best) return best.answer;
  return `Not sure I have a clean answer for that from my resume. Ask me about Airtel, Careem, MyGlamm, Goldman, JP Morgan, pricing, ML inventory, or how to reach me — or email ${SITE.email}.`;
}
