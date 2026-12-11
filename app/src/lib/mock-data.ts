export const DEMO_USER = {
  email: "demo@whisperflow.ai",
  password: "whisper123",
  name: "Sarah Chen",
  role: "sales" as const,
  plan: "pro" as const,
  team: null as string | null,
};

export type Capture = {
  id: string;
  transcript: string;
  intent: "dictation" | "crm_update" | "send_email" | "create_task" | "slack_message" | "quick_note";
  confidence: number;
  fields: Record<string, string>;
  status: "completed" | "failed" | "pending";
  timestamp: string;
  source: string;
  appContext: string;
};

export const MOCK_CAPTURES: Capture[] = [
  {
    id: "cap-001",
    transcript: "Move Acme Corp to negotiation stage. They want a 20% discount and need a revised proposal by Friday.",
    intent: "crm_update",
    confidence: 0.94,
    fields: { company: "Acme Corp", deal_stage: "Negotiation", notes: "Wants 20% discount", next_step: "Send revised proposal", due_date: "Friday" },
    status: "completed",
    timestamp: "2026-12-10T14:30:00Z",
    source: "desktop-web",
    appContext: "Salesforce",
  },
  {
    id: "cap-002",
    transcript: "Send a Slack message to the sales team. Standup update: closed the Globex deal at 50K ARR, starting onboarding next week.",
    intent: "slack_message",
    confidence: 0.91,
    fields: { channel: "#sales-team", message: "Standup update: closed the Globex deal at 50K ARR, starting onboarding next week." },
    status: "completed",
    timestamp: "2026-12-10T11:15:00Z",
    source: "desktop-web",
    appContext: "Slack",
  },
  {
    id: "cap-003",
    transcript: "Create a task for follow up with Initech about their enterprise plan. Due next Tuesday, assign to me.",
    intent: "create_task",
    confidence: 0.88,
    fields: { title: "Follow up with Initech - enterprise plan", assignee: "Sarah Chen", due_date: "Next Tuesday", project: "Sales Pipeline" },
    status: "completed",
    timestamp: "2026-12-10T09:45:00Z",
    source: "desktop-web",
    appContext: "Jira",
  },
  {
    id: "cap-004",
    transcript: "Just thinking out loud about the Q1 roadmap. We need to prioritize the mobile app and the team dashboard features.",
    intent: "dictation",
    confidence: 0.42,
    fields: {},
    status: "completed",
    timestamp: "2026-12-09T16:20:00Z",
    source: "desktop-web",
    appContext: "Google Docs",
  },
  {
    id: "cap-005",
    transcript: "Update HubSpot for Wayne Enterprises. Move to closed won, deal size 120K, 3 year contract.",
    intent: "crm_update",
    confidence: 0.96,
    fields: { company: "Wayne Enterprises", deal_stage: "Closed Won", amount: "$120,000", contract_length: "3 years" },
    status: "completed",
    timestamp: "2026-12-09T14:00:00Z",
    source: "desktop-web",
    appContext: "HubSpot",
  },
  {
    id: "cap-006",
    transcript: "Send email to john@acme.com about the revised pricing proposal with the 20% discount applied.",
    intent: "send_email",
    confidence: 0.89,
    fields: { recipient: "john@acme.com", subject: "Revised Pricing Proposal", body: "Hi John, please find the revised pricing proposal with the 20% discount applied as discussed." },
    status: "failed",
    timestamp: "2026-12-09T11:30:00Z",
    source: "desktop-web",
    appContext: "Gmail",
  },
  {
    id: "cap-007",
    transcript: "Quick note: remember to prep the board deck slides for the Q4 review meeting on Thursday.",
    intent: "quick_note",
    confidence: 0.85,
    fields: { note: "Prep board deck slides for Q4 review meeting on Thursday" },
    status: "completed",
    timestamp: "2026-12-08T17:45:00Z",
    source: "desktop-web",
    appContext: "Notes",
  },
  {
    id: "cap-008",
    transcript: "Slack the engineering channel. Hey team, the Salesforce integration is live in staging. Please test the field mapping for opportunities.",
    intent: "slack_message",
    confidence: 0.92,
    fields: { channel: "#engineering", message: "Hey team, the Salesforce integration is live in staging. Please test the field mapping for opportunities." },
    status: "completed",
    timestamp: "2026-12-08T15:10:00Z",
    source: "desktop-web",
    appContext: "Slack",
  },
  {
    id: "cap-009",
    transcript: "Create a Jira ticket for the voice correction bug. When you say correct followed by a word it sometimes picks the wrong span.",
    intent: "create_task",
    confidence: 0.87,
    fields: { title: "Voice correction bug - wrong span selection", assignee: "Unassigned", priority: "High", project: "WhisperFlow Core" },
    status: "completed",
    timestamp: "2026-12-08T10:30:00Z",
    source: "desktop-web",
    appContext: "Linear",
  },
  {
    id: "cap-010",
    transcript: "Move Stark Industries to qualification stage. Had a great intro call, they're interested in the team plan for their sales org of 25 people.",
    intent: "crm_update",
    confidence: 0.93,
    fields: { company: "Stark Industries", deal_stage: "Qualification", notes: "Great intro call, interested in team plan", team_size: "25 people" },
    status: "pending",
    timestamp: "2026-12-08T09:00:00Z",
    source: "desktop-web",
    appContext: "Salesforce",
  },
];

export const INTENT_COLORS: Record<string, string> = {
  crm_update: "bg-blue-100 text-blue-800",
  slack_message: "bg-purple-100 text-purple-800",
  create_task: "bg-green-100 text-green-800",
  send_email: "bg-orange-100 text-orange-800",
  dictation: "bg-gray-100 text-gray-800",
  quick_note: "bg-yellow-100 text-yellow-800",
};

export const INTENT_LABELS: Record<string, string> = {
  crm_update: "CRM Update",
  slack_message: "Slack",
  create_task: "Task",
  send_email: "Email",
  dictation: "Dictation",
  quick_note: "Note",
};

export const CANNED_TRANSCRIPTION = {
  words: [
    { word: "Move", confidence: 0.98, delay: 200 },
    { word: "Acme", confidence: 0.94, delay: 150 },
    { word: "Corp", confidence: 0.91, delay: 120 },
    { word: "to", confidence: 0.99, delay: 100 },
    { word: "negotiation", confidence: 0.72, delay: 180 },
    { word: "stage.", confidence: 0.95, delay: 140 },
    { word: "They", confidence: 0.97, delay: 200 },
    { word: "want", confidence: 0.96, delay: 120 },
    { word: "a", confidence: 0.99, delay: 80 },
    { word: "20%", confidence: 0.88, delay: 160 },
    { word: "discount.", confidence: 0.93, delay: 150 },
  ],
  fullTranscript: "Move Acme Corp to negotiation stage. They want a 20% discount.",
  intent: "crm_update" as const,
  confidence: 0.94,
  fields: {
    company: "Acme Corp",
    deal_stage: "Negotiation",
    notes: "Wants 20% discount",
  },
};

export const PLANS = [
  {
    name: "Free",
    price: "$0",
    priceAnnual: "$0",
    features: ["50 captures/month", "Dictation only", "No action engine", "No integrations"],
    cta: "Current Plan",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$20/mo",
    priceAnnual: "$16/mo",
    features: ["Unlimited captures", "Action engine", "All integrations", "Custom vocabulary", "15 min max recording"],
    cta: "Upgrade to Pro",
    highlighted: true,
  },
  {
    name: "Team",
    price: "$25/seat/mo",
    priceAnnual: "$20/seat/mo",
    features: ["Everything in Pro", "Shared templates", "Team vocabulary", "Admin dashboard", "Up to 50 members"],
    cta: "Start Team Plan",
    highlighted: false,
  },
];
