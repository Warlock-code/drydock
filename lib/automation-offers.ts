export type AutomationOffer = {
  name: string;
  description: string;
  price?: string;
  exampleWork?: string;
  href?: string;
};

export type AutomationTrack = {
  id: string;
  name: string;
  audience: string;
  description: string;
  selectedWork: {
    name: string;
    description: string;
  };
  offers: AutomationOffer[];
};

export const automationTracks: AutomationTrack[] = [
  {
    id: "shopify",
    name: "E-Commerce / Shopify",
    audience: "For Shopify stores",
    description: "Automations that reduce repetitive store operations and keep customer workflows moving.",
    selectedWork: {
      name: "DisputeShield",
      description: "A six-page dispute dossier example built around merchant-provided evidence.",
    },
    offers: [
      {
        name: "Chargeback / Dispute Dossiers",
        description: "Create a structured six-page dispute dossier from the details you provide.",
        exampleWork: "DisputeShield",
        href: "/tools/disputeshield",
      },
      {
        name: "Supplier / Inventory Sync + Restock Alerts",
        description: "Keep supplier and inventory information in sync, with alerts when stock needs attention.",
      },
      {
        name: "WISMO / Support Email Triage",
        description: "Sort where-is-my-order and support emails so the right requests get handled faster.",
      },
      {
        name: "Personalized Post-Purchase / Cart Flows",
        description: "Create relevant follow-ups after purchase and timely recovery flows for abandoned carts.",
      },
    ],
  },
  {
    id: "agencies",
    name: "Boutique Agencies",
    audience: "For lean agency teams",
    description: "AI-assisted lead and delivery workflows built to give small agencies more room to do client work.",
    selectedWork: {
      name: "LeadRun",
      description: "A lead-generation example built for boutique agency workflows.",
    },
    offers: [
      {
        name: "Inbound Lead Qualifier & Drafter",
        description: "Qualify incoming leads and prepare a useful first-draft response.",
        price: "$850",
      },
      {
        name: "Proposal & Scope Generator + Day 1/3/7 Queue",
        description: "Turn discovery details into a proposal and scope, with a Day 1/3/7 follow-up queue.",
        price: "$1,050",
      },
      {
        name: "Custom AI Lead Scraping & Enrichment",
        description: "Find and enrich relevant prospects with a workflow tailored to your agency.",
        price: "$800",
      },
    ],
  },
];

export const requestAreas = [
  { label: "E-Commerce / Shopify", value: "E-Commerce" },
  { label: "Boutique Agencies", value: "Agencies" },
  { label: "Other / not sure", value: "Other / not sure" },
] as const;

export const integrationGroups = [
  { name: "CRM & sales", platforms: ["CRMs"] },
  { name: "E-commerce & support", platforms: ["Shopify", "Klaviyo", "Gorgias"] },
  { name: "Google Workspace", platforms: ["Google Workspace"] },
  { name: "Microsoft 365", platforms: ["Microsoft 365"] },
  { name: "Operations", platforms: ["Airtable", "Notion", "Calendly", "Twilio"] },
  { name: "Payments & finance", platforms: ["QuickBooks", "Xero"] },
  { name: "Automation platforms", platforms: ["Zapier", "Make"] },
];
