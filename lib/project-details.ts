// Page copy for /projects/[slug]. Facts come from the CV and existing site copy only.
export type ProjectDetail = {
  role: string;
  company: string;
  period: string;
  problem: string;
  approach: string[];
  outcomes: string[];
  related?: { slug: string; label: string };
};

const glamm = {
  role: "Head of Growth Analytics",
  company: "MyGlamm · Good Glamm Group",
  period: "Mar 2021 – Aug 2025",
};
const careem = {
  role: "Digital Analytics Manager, Growth & Q-Commerce",
  company: "Careem (Uber Group)",
  period: "Nov 2025 – Jun 2026",
};

export const PROJECT_DETAILS: Record<string, ProjectDetail> = {
  "ai-dynamic-pricing": {
    ...glamm,
    problem:
      "Blanket discounting hits volume targets at the cost of margin, and trains customers to wait for the next offer.",
    approach: [
      "Built the pricing system in-house, with no third-party vendor.",
      "Combined demand signals, elasticity estimates and inventory position to recommend prices continuously.",
      "Set margin guardrails so every recommendation stayed commercially sensible.",
    ],
    outcomes: [
      "35% lower discount dependency.",
      "25% expansion in contribution margin (CM2), without trading off volume.",
    ],
    related: { slug: "ai-driven-dynamic-pricing", label: "How the pricing system worked" },
  },
  "ml-inventory-placement": {
    ...glamm,
    problem:
      "Orders split across several warehouses reach customers later and cost more to ship.",
    approach: [
      "Treated inventory placement as a demand prediction problem instead of a set of fixed rules.",
      "Built placement and demand forecasting models in Python and SQL.",
      "Added capacity, safety stock and cost guardrails so warehouse teams could act on the output.",
    ],
    outcomes: [
      "75% fewer shipment splits.",
      "$1.5M a month removed from logistics costs, with no additional headcount.",
    ],
    related: { slug: "machine-learning-supply-chain", label: "Machine learning and logistics cost" },
  },
  "llm-support-agents": {
    ...glamm,
    problem:
      "Customer support needs answers customers can trust, and off-the-shelf bots do not know the catalogue or policies.",
    approach: [
      "Designed and rolled out LLM customer service agents in-house.",
      "Controlled the knowledge the agents drew on and what they could say.",
      "Kept an escalation path to a human.",
    ],
    outcomes: [
      "14% higher NPS.",
      "Faster service turnaround while containing support cost.",
    ],
    related: { slug: "llm-customer-support-agents", label: "Deploying LLM support agents" },
  },
  "ai-creative-intelligence": {
    ...careem,
    problem:
      "Growth teams need a consistent way to compare their advertising with competitors' ads.",
    approach: [
      "Led a cross-functional team to build a roadmap for an AI-led creative intelligence layer.",
      "Scoped automated pipelines that benchmark competitor ads and surface insights for growth.",
    ],
    outcomes: ["A roadmap for the creative intelligence layer."],
  },
  "incrementality-testing": {
    ...careem,
    problem:
      "Each ad platform reports its own conversions, which does not show what would have happened without the spend.",
    approach: [
      "Ran incrementality A/B tests across TikTok, Meta and Google.",
      "Isolated non-incremental spend and restructured the channel mix.",
    ],
    outcomes: [
      "$25K a month saved.",
      "8% lower customer acquisition cost, without volume loss.",
    ],
    related: { slug: "incrementality-testing-marketing-spend", label: "Incrementality testing explained" },
  },
  "executive-analytics-suite": {
    ...glamm,
    problem:
      "Leadership and functional teams needed one shared view of revenue, user, social and product performance.",
    approach: [
      "Built reporting infrastructure used daily by Product, Marketing and Operations.",
      "Led a 5-person team of analysts, product managers and data scientists.",
    ],
    outcomes: [
      "60+ dashboards.",
      "A single source of truth for leadership decisions.",
    ],
  },
};
