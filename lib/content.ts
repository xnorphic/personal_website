// Central content module — single source of truth for the whole site.
// Mirrors the original adityasinha.xyz content.

import { ACADEMIC_PROJECTS } from "./academic-projects";

export const SITE = {
  name: "Aditya Sinha",
  url: "https://www.adityasinha.xyz",
  title: "Aditya Sinha | Growth Analytics & CLM Leader at Airtel",
  jobTitle: "General Manager, Customer Lifecycle Management",
  employer: "Airtel",
  headline: "Growth Analytics & Customer Lifecycle Management Leader",
  description:
    "Aditya Sinha leads Customer Lifecycle Management at Airtel. Growth analytics across telecom, Q-commerce and D2C. Ex-Careem, Goldman Sachs, J.P. Morgan.",
  email: "work.adityasinha@gmail.com",
  phone: "+91-9711776696",
  linkedin: "https://www.linkedin.com/in/adityasinha26",
  location: "New Delhi, India",
  avatar: "/pixel-grad.png",
  ogImage: "/og-image.png",
  github: "https://github.com/xnorphic",
  cv: "/aditya-cv.pdf",
} as const;

export const HERO_TAGS = [
  "Customer Lifecycle Management",
  "Growth Analytics",
  "Personalisation",
  "Recommendation Systems",
  "Incrementality Testing",
  "GenAI & ML",
  "Financial Modeling",
  "SQL & Python",
];

export const STATS = [
  { value: "7+", label: "Years Experience" },
  { value: "+15%", label: "YoY Revenue Growth" },
  { value: "$1.5M", label: "Monthly Logistics Savings" },
  { value: "60+", label: "Dashboards Built" },
];

export type ExperienceDetail = { heading: string; points: string[] };
export type Experience = {
  id: string;
  title: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  tags: string[];
  details: ExperienceDetail[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: "airtel",
    title: "General Manager – Customer Lifecycle Management",
    company: "Airtel",
    period: "Jul 2026 – Present",
    location: "New Delhi, India",
    summary:
      "Leading Customer Lifecycle Management: north star metrics, ML recommendations, real-time personalisation and churn intervention.",
    tags: ["CLM", "Personalisation", "Machine Learning", "GenAI"],
    details: [
      {
        heading: "Lifecycle Strategy & Personalisation",
        points: [
          "Set north star metrics and OKRs across the CLM function, with activation and engagement as primary signals.",
          "Built an ML recommendation system that surfaces next-best offers, content and plan upgrades.",
          "Built an ML and real-time behavioural signal pipeline for individualised content, offers and communication across app, SMS and push.",
          "Run GenAI-powered multivariate creative generation across push, SMS and in-app.",
          "Built contextual AI sales pitches from usage patterns, tenure and segment for model-driven, real-time outreach.",
        ],
      },
    ],
  },
  {
    id: "careem",
    title: "Digital Analytics Manager – Growth & Q-Commerce",
    company: "Careem (Uber Group)",
    period: "Nov 2025 – Jun 2026",
    location: "Remote · Dubai, UAE",
    summary:
      "Marketing efficiency and lifecycle analytics for growth and Q-commerce, using incrementality testing, churn models and RFM segmentation.",
    tags: ["Incrementality", "Retention", "RFM", "Growth"],
    details: [
      {
        heading: "Marketing Efficiency & Lifecycle Analytics",
        points: [
          "Cut customer acquisition cost by 8% and saved $25K a month through incrementality tests across TikTok, Meta and Google, restructuring the channel mix without volume loss.",
          "Built cohort tracking and churn prediction models for Q-commerce verticals across UAE and KSA that fed CLM re-engagement campaigns.",
          "Lifted LTV in targeted cohorts using RFM segmentation and model-driven lifecycle triggers.",
          "Led a cross-functional team to build a roadmap for an AI-led creative intelligence layer that benchmarks competitor ads.",
        ],
      },
    ],
  },
  {
    id: "myglamm",
    title: "Head of Growth Analytics",
    company: "MyGlamm · Good Glamm Group",
    period: "Mar 2021 – Aug 2025",
    location: "New Delhi, India",
    summary:
      "Owned the full-funnel analytics stack, from attribution through LTV, for a $1.2Bn PE-backed D2C beauty marketplace (Accel, Prosus, Warburg Pincus).",
    tags: ["Growth", "Pricing", "Machine Learning", "M&A", "D2C"],
    details: [
      {
        heading: "Growth, Pricing & Operations",
        points: [
          "Drove 15% YoY revenue growth on a $2.3M monthly base and reported north star progress to the C-suite weekly.",
          "Built ML inventory placement and demand forecasting models in Python and SQL, cutting shipment splits 75% and removing $1.5M a month in logistics cost.",
          "Built an in-house dynamic pricing system that cut discount dependency by 35% and expanded contribution margin (CM2) by 25%.",
          "Rolled out in-house AI-powered customer service agents that lifted NPS by 14%.",
          "Led fundraising and acquisitions work: data rooms and investor due diligence across VCs, PE firms and acquisition targets, including 10+ acquisitions (800Cr+ deal value).",
          "Led a 5-person team of analysts, PMs and data scientists; built 60+ dashboards used daily by Product, Marketing and Operations.",
        ],
      },
    ],
  },
  {
    id: "jpmorgan",
    title: "Analyst, CIO & Treasury",
    company: "J.P. Morgan",
    period: "Mar 2020 – Mar 2021",
    location: "Mumbai, India",
    summary:
      "Supported the CIO and Treasury function with financial analysis, risk-model validation, and regulatory compliance through volatile macroeconomic cycles.",
    tags: ["Risk", "Analytics", "Finance"],
    details: [
      {
        heading: "Risk, Compliance & Reporting",
        points: [
          "Conducted daily assessments of capital movements and macroeconomic trends, aligning insights with U.S. Federal Reserve policy.",
          "Reviewed and validated internal compliance models during quantitative-easing cycles, ensuring regulatory alignment and mitigating risk.",
          "Built macroeconomic scenario and stress-testing models under Basel III / CCAR that fed firmwide capital allocation decisions.",
          "Drafted high-impact memos and regulatory briefings for senior leadership and streamlined documentation standards across teams.",
        ],
      },
    ],
  },
  {
    id: "goldman",
    title: "Investment Banking Analyst",
    company: "Goldman Sachs",
    period: "Mar 2019 – Mar 2020",
    location: "Bengaluru, India",
    summary:
      "Supported live M&A and capital-markets mandates with sector-level investment analysis, commercial due diligence, and client materials.",
    tags: ["Finance", "Valuation", "M&A", "Investment Banking"],
    details: [
      {
        heading: "M&A Analysis & Due Diligence",
        points: [
          "Built DCF, trading comparable and precedent transaction models for live ECM and DCM deals; authored pitchbooks and management presentations.",
          "Conducted sector-level investment analysis used directly in live deal recommendations across Goldman's IB coverage.",
          "Built commercial due-diligence frameworks and contributed to 75+ investor materials per quarter across M&A, fundraising, and strategic advisory mandates.",
          "Automated data-validation workflows across deal reporting, cutting manual reconciliation time by ~40% and improving model accuracy.",
        ],
      },
    ],
  },
];

export type Education = {
  school: string;
  degree: string;
  period: string;
  tags: string[];
  content: string;
};

export const EDUCATION: Education[] = [
  {
    school: "SVKM's Narsee Monjee Institute of Management Studies (NMIMS)",
    degree:
      "Master of Business Administration (MBA), Finance: graduate business education spanning corporate finance, strategy, and analytics.",
    period: "2017 – 2019",
    tags: ["Finance", "Strategy", "Analytics"],
    content:
      "Master of Business Administration (MBA) in Finance, with coursework across corporate finance, valuation, commercial strategy, and managerial economics.",
  },
  {
    school: "Delhi Technological University (Delhi College of Engineering)",
    degree:
      "Bachelor of Technology (B.Tech), Electrical Engineering: quantitative foundation in systems, control, and computation.",
    period: "2012 – 2016",
    tags: ["Engineering", "Systems", "Quantitative"],
    content:
      "B.Tech in Electrical Engineering. Coursework included Network Analysis, Linear Integrated Circuits, Control Systems, SCADA Systems, Econometrics, and Microprocessors, the quantitative grounding behind a data- and AI-driven career.",
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  slug: string;
  /** Headline result, shown large on featured cards. */
  metric?: { value: string; label: string };
};

export const PROJECTS: Project[] = [
  {
    title: "AI-Driven Dynamic Pricing Engine",
    description:
      "Built an in-house dynamic pricing system from scratch, with no third-party vendor, combining pricing science with data models. Cut discount dependency by 35% and expanded contribution margin (CM2) by 25% without trading off volume.",
    tags: ["Applied AI", "Pricing Science", "Python", "Revenue"],
    slug: "ai-dynamic-pricing",
    metric: { value: "35%", label: "lower discount dependency" },
  },
  {
    title: "ML-Driven Inventory Placement",
    description:
      "Redesigned multi-warehouse inventory placement using machine-learning guardrails, cutting shipment splits by 75% and removing $1.5M a month in logistics costs with zero additional headcount.",
    tags: ["Machine Learning", "Operations", "Supply Chain"],
    slug: "ml-inventory-placement",
    metric: { value: "75%", label: "fewer shipment splits" },
  },
  {
    title: "In-House LLM Customer Support Agents",
    description:
      "Designed and rolled out in-house AI-powered (LLM) customer service agents that lifted NPS by 14% while improving service turnaround and containing support cost.",
    tags: ["LLM", "Generative AI", "NLP", "CX"],
    slug: "llm-support-agents",
    metric: { value: "+14%", label: "NPS" },
  },
  {
    title: "AI Creative Intelligence Layer",
    description:
      "Led a cross-functional team at Careem to architect an AI-led creative intelligence layer: automated pipelines that benchmark competitor ads and surface actionable data insights for growth.",
    tags: ["Applied AI", "Automation", "Growth"],
    slug: "ai-creative-intelligence",
  },
  {
    title: "Marketing Incrementality Testing",
    description:
      "Designed incrementality A/B tests across TikTok, Meta, and Google to measure true marketing lift, saving $25K a month.",
    tags: ["Experimentation", "A/B Testing", "Analytics"],
    slug: "incrementality-testing",
  },
  {
    title: "Executive Analytics & KPI Suite",
    description:
      "Delivered 60+ dashboards across revenue, user, social, and product analytics, giving leadership real-time visibility and a single source of truth for decision-making.",
    tags: ["Data Analytics", "SQL", "BI Dashboards"],
    slug: "executive-analytics-suite",
  },
];

export type SkillGroup = { label: string; skills: string[] };

export const SKILLS: SkillGroup[] = [
  {
    label: "Growth & Lifecycle",
    skills: [
      "Customer Lifecycle Management",
      "Retention & Churn Reduction",
      "Cohort Analysis",
      "RFM Segmentation",
      "LTV Modelling",
      "A/B Experimentation",
      "Attribution Modelling",
    ],
  },
  {
    label: "AI & Machine Learning",
    skills: [
      "Applied AI",
      "Machine Learning",
      "LLM Applications",
      "Generative AI",
      "AI-Driven Pricing",
      "Data Science",
    ],
  },
  {
    label: "Analytics Tools",
    skills: ["SQL", "Python", "Tableau", "Looker Studio", "Power BI", "Mixpanel", "Amplitude", "Databricks", "BigQuery", "Excel/Sheets"],
  },
  {
    label: "Commercial & Growth",
    skills: [
      "GTM Strategy",
      "Pricing Strategy",
      "Commercial Planning",
      "Revenue Operations",
      "Product Analysis",
      "Performance Marketing",
    ],
  },
  {
    label: "Finance & Modeling",
    skills: [
      "Financial Modeling",
      "Valuation",
      "Due Diligence",
      "M&A",
      "Regulatory Compliance",
    ],
  },
  {
    label: "Certifications",
    skills: [
      "AI-Led Product Management (Product School, 2025)",
      "AI Micro-Certification (AIC)™",
      "PG Certificate in Data Science",
      "Product Launches (PRLC)",
      "Strategy Consulting Bootcamp",
      "Certificate Program in International Business Environment",
    ],
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  author: string;
  content: string;
  /** "academic" = product case study; default = professional writing */
  section?: "academic" | "writing";
  subcategory?: string;
};

export const WRITING_POSTS: BlogPost[] = [
  {
    slug: "ai-driven-dynamic-pricing",
    title: "How AI-Driven Dynamic Pricing Cut Discount Dependency by 35%",
    date: "2026-04-02",
    summary:
      "How an in-house, AI-driven dynamic pricing system reduced discount dependency by 35% and expanded contribution margin by 25% without trading off volume.",
    tags: ["AI", "Pricing", "Machine Learning", "Revenue"],
    author: "Aditya Sinha",
    content: `Most consumer businesses are addicted to discounting. It is the fastest lever to hit a volume target and the slowest poison for margin. Every blanket discount trains customers to wait for the next one.

At Good Glamm Group I led the build of an in-house dynamic pricing system — no third-party vendor — to break that cycle. The thesis was simple: most pricing decisions are made on intuition, but they are fundamentally a data problem. If you can model how demand responds to price at the SKU and segment level, you can stop discounting indiscriminately and start pricing intelligently.

## What "AI-driven" actually means here

Dynamic pricing is not a single model; it is a system. Ours combined demand signals, elasticity estimates, inventory position, and margin guardrails into a pipeline that recommended prices continuously rather than in quarterly batches. The AI did the heavy lifting of pattern recognition across thousands of SKUs; the guardrails kept every recommendation inside commercially sane bounds.

## The results

- **35% reduction in discount dependency** — the business stopped reflexively discounting to hit volume targets.
- **25% expansion in contribution margin (CM2)** — without trading off volume.
- A repeatable system, owned in-house, that improved as it saw more data.

## The lesson

The win was not a clever model. It was treating pricing as a continuously learning system instead of a one-off decision, and pairing machine learning with hard commercial guardrails so the output was always something the business could actually ship.

If you take one thing away: AI in commerce earns its keep when it is wired into a decision that happens thousands of times a day. Pricing is exactly that decision.`,
  },
  {
    slug: "llm-customer-support-agents",
    title: "Deploying In-House LLM Agents for Customer Support",
    date: "2026-02-05",
    summary:
      "What it takes to put large language models into production for customer service, and how in-house AI agents lifted NPS by 14% without ballooning support costs.",
    tags: ["LLM", "Generative AI", "AI", "Customer Experience"],
    author: "Aditya Sinha",
    content: `Customer support is where a lot of AI ambition meets reality. Demos are easy; a support agent that customers actually trust, that resolves issues, and that does not invent answers is hard. At Good Glamm Group we built in-house AI-powered (LLM) customer service agents and put them into production.

## Why in-house

Off-the-shelf bots are quick to stand up but slow to trust. They do not know your catalogue, your policies, or your edge cases, and you cannot tune their behaviour when they get something wrong. Building in-house meant we controlled the knowledge the agents drew on, the guardrails on what they could say, and the escalation path to a human.

## The outcome

- **NPS lifted by 14%** — customers got faster, more consistent resolutions.
- **Faster service turnaround** without a proportional increase in support cost.

## What I would tell anyone shipping LLMs to production

1. **Ground the model.** An LLM answering from your actual policies and order data is useful; one answering from its training prior is a liability.
2. **Design the handoff.** The goal is not to remove humans, it is to let humans spend their time on the cases that need them.
3. **Measure the business metric, not the model metric.** We cared about NPS and turnaround, not token-level scores.

Generative AI is most valuable when it is pointed at a high-frequency, high-friction workflow and held to a real business outcome. Support is one of the clearest examples.`,
  },
  {
    slug: "machine-learning-supply-chain",
    title: "Using Machine Learning to Cut Logistics Costs by $1.5M a Month",
    date: "2026-03-12",
    summary:
      "A practical look at how ML-driven inventory placement reduced shipment splits by 75% across a multi-warehouse network, with zero additional headcount.",
    tags: ["Machine Learning", "AI", "Supply Chain", "Analytics"],
    author: "Aditya Sinha",
    content: `When an order ships in three boxes from three warehouses instead of one box from one, the customer waits longer and the company pays more. Multiply that across a large D2C operation and "shipment splits" stops being an operational footnote and becomes a million-dollar monthly leak.

## Framing it as a prediction problem

The instinct is to solve placement with rules: keep fast movers everywhere, slow movers central. Rules are brittle. Demand shifts by geography, season, and promotion, and static rules cannot keep up.

We reframed inventory placement as a machine-learning problem. The model learned where demand for each SKU was likely to originate and positioned stock so that the maximum share of orders could be fulfilled from a single node. Crucially, we wrapped the model in guardrails — capacity limits, safety stock, and cost constraints — so its recommendations were always executable.

## What changed

- **75% reduction in shipment splits** — far more orders fulfilled from a single warehouse.
- **$1.5M a month in logistics savings.**
- **Zero additional headcount** — the system replaced manual judgement, it did not add to it.

## Why it worked

Two things. First, the model was trained on the messy reality of demand rather than a tidy set of rules. Second — and this matters more than people admit — the ML output was constrained by operational guardrails, so the warehouse teams trusted it and acted on it.

AI projects in operations fail when the model is technically impressive but operationally ignored. The savings here came from making machine learning *boringly executable*.`,
  },
  {
    slug: "incrementality-testing-marketing-spend",
    title:
      "Saving $25K a Month with Marketing Incrementality Testing",
    date: "2026-05-10",
    summary:
      "How incrementality A/B tests across TikTok, Meta, and Google at Careem saved $25,000 a month and cut customer acquisition cost by 8%.",
    tags: ["Analytics", "A/B Testing", "Marketing", "Growth"],
    author: "Aditya Sinha",
    content: `Marketing teams often optimize to last-click metrics. That tells you what happened, not what would have happened anyway. Incrementality testing closes that gap — and at Careem it pointed to real savings.

## The problem

Cross-channel spend was growing across TikTok, Meta, and Google. Each platform reported conversions. The question was not whether ads drove *some* activity, but how much *incremental* lift each channel actually contributed.

## What we ran

Incrementality A/B tests designed to isolate true marketing lift — holding out control groups where appropriate and measuring incremental conversions rather than attributed ones.

## The finding

The work isolated non-incremental spend and restructured the channel mix, saving **$25,000 a month** and cutting customer acquisition cost by **8%** without volume loss.

## Why it matters

Incrementality is unglamorous compared to creative optimization, but it is where analytics pays for itself fastest. You do not need a bigger budget; you need to know which parts of the budget are doing work.`,
  },
  {
    slug: "acquisition-diligence-d2c-roll-up",
    title:
      "Supporting 10+ Acquisitions in a PE-Backed D2C Roll-Up",
    date: "2026-01-18",
    summary:
      "What due diligence and integration work looked like across 10+ acquisitions with 800Cr+ combined deal value at Good Glamm Group.",
    tags: ["M&A", "Due Diligence", "D2C", "Analytics"],
    author: "Aditya Sinha",
    content: `Good Glamm Group was a $1.2Bn PE-backed D2C roll-up, backed by investors including Accel, Prosus, and Warburg Pincus. Growth was not only organic — it came through acquisitions.

## The analytics role in M&A

Working in growth analytics, I worked alongside VC/PE teams on deal work: structuring, due diligence, and post-close integration. Across that period we supported **10+ acquisitions with 800Cr+ in combined deal value**.

## What that actually involved

- **Due diligence** on target brands — revenue quality, discount dependency, funnel health.
- **Integration planning** — connecting new brands into shared MIS, pricing, and analytics infrastructure.
- **Cross-platform synergies** — identifying where acquired catalogues could lift GMV and post-discount revenue across the group.

## The lesson

M&A in consumer is often sold on brand; it is won or lost on data. The deals that integrated cleanly were the ones where analytics showed up before the term sheet, not after.`,
  },
  {
    slug: "goldman-sachs-ma-to-revenue-analytics",
    title: "From Goldman Sachs M&A to Revenue Analytics Leadership",
    date: "2025-11-08",
    summary:
      "How investment banking analysis at Goldman Sachs — 75+ investor materials per quarter and automated deal reporting, shaped a career in GTM, pricing, and applied AI.",
    tags: ["Career", "M&A", "Analytics", "Finance"],
    author: "Aditya Sinha",
    content: `I started at Goldman Sachs as an Investment Banking Analyst (Mar 2019 – Mar 2020), working from Bengaluru on live M&A and capital-markets mandates.

## What IB taught me about commercial work

- **Sector-level investment analysis** used directly in live deal recommendations across Goldman's IB coverage.
- **Commercial due diligence frameworks** and contribution to **75+ investor materials per quarter** across M&A, fundraising, and strategic advisory.
- **Automated data-validation workflows** across deal reporting that cut manual reconciliation time by **~40%**.

## The through-line

The skill was never "banking" for its own sake. It was rigorous commercial analysis under time pressure — the same muscle applied later to pricing experiments, GTM redesign, and ML guardrails at a $1.2Bn D2C business.

Data is the weapon, not the job title. The transition from Goldman and J.P. Morgan to Good Glamm and Careem was a shift in industry, not in what the work required: make commercial decisions faster and better than the competition.`,
  },
];

/** Professional writing + academic case studies (single blog index). */
export const BLOG_POSTS: BlogPost[] = [...WRITING_POSTS, ...ACADEMIC_PROJECTS];

export function getWritingPosts(): BlogPost[] {
  return WRITING_POSTS;
}

export function getAcademicPosts(): BlogPost[] {
  return ACADEMIC_PROJECTS;
}

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
