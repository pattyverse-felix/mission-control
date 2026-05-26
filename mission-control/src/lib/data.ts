// Sample data for Mission Control

export const tasks = [
  { id: 1, title: "Set up TheraNovex intake automation", category: "Automation", priority: "High", due: "2026-05-21", status: "todo", description: "Build n8n workflow for client intake forms" },
  { id: 2, title: "Review email pipeline logic", category: "Automation", priority: "High", due: "2026-05-20", status: "todo", description: "Check spam filters and routing rules" },
  { id: 3, title: "Deploy Winston ops board v1", category: "Vibe Coding", priority: "High", due: "2026-05-19", status: "inprogress", description: "Mission control dashboard live deploy" },
  { id: 4, title: "Write weekly memory review", category: "Admin", priority: "Medium", due: "2026-05-25", status: "inprogress", description: "Distill daily logs into MEMORY.md" },
  { id: 5, title: "Client onboarding docs template", category: "Client Work", priority: "Medium", due: "2026-05-22", status: "todo", description: "Standard onboarding checklist for new clients" },
  { id: 6, title: "Lovable.dev prototype — AI receptionist", category: "Vibe Coding", priority: "Medium", due: "2026-05-23", status: "todo", description: "Frontend prototype for demo" },
  { id: 7, title: "Calendar sync automation", category: "Automation", priority: "Low", due: "2026-05-28", status: "todo", description: "Sync Google Calendar to ops board" },
  { id: 8, title: "Set up heartbeat monitor", category: "Automation", priority: "High", due: "2026-05-19", status: "done", description: "Periodic health check for agent systems" },
  { id: 9, title: "Initial workspace bootstrap", category: "Admin", priority: "High", due: "2026-05-19", status: "done", description: "SOUL.md, USER.md, AGENTS.md configured" },
  { id: 10, title: "Gmail app password integration", category: "Automation", priority: "High", due: "2026-05-19", status: "done", description: "Himalaya CLI configured with app password" },
];

export const projects = [
  {
    id: 1,
    name: "TheraNovex AI Agents",
    description: "End-to-end AI agent suite for therapy practice management — intake, scheduling, follow-up, billing automation.",
    status: "Active",
    progress: 35,
    tasks: 8,
    color: "#F59E0B",
    emoji: "🧠",
    updated: "2026-05-19"
  },
  {
    id: 2,
    name: "Winston's Ops Board",
    description: "Mission control dashboard for AI operations management. Real-time visibility into tasks, agents, and workflows.",
    status: "Active",
    progress: 75,
    tasks: 5,
    color: "#D97706",
    emoji: "🦁",
    updated: "2026-05-19"
  },
  {
    id: 3,
    name: "Email Automation Suite",
    description: "Intelligent email triage, routing, and auto-response system using Gmail API and n8n workflows.",
    status: "Active",
    progress: 55,
    tasks: 6,
    color: "#10B981",
    emoji: "📧",
    updated: "2026-05-18"
  },
  {
    id: 4,
    name: "AI Receptionist (Lovable)",
    description: "Frontend prototype for an AI-powered receptionist for small businesses. Built with Lovable.dev.",
    status: "Planning",
    progress: 10,
    tasks: 3,
    color: "#8B5CF6",
    emoji: "🤖",
    updated: "2026-05-17"
  },
  {
    id: 5,
    name: "Client Onboarding System",
    description: "Automated onboarding workflow for new agency clients — contracts, setup, first-week automation.",
    status: "Planning",
    progress: 20,
    tasks: 4,
    color: "#3B82F6",
    emoji: "🚀",
    updated: "2026-05-15"
  },
  {
    id: 6,
    name: "Memory Architecture v2",
    description: "Improved memory system with semantic search, daily summaries, and long-term distillation.",
    status: "Complete",
    progress: 100,
    tasks: 7,
    color: "#6B7280",
    emoji: "🧩",
    updated: "2026-05-10"
  }
];

export const cronJobs = [
  { id: 1, name: "Daily Email Check", schedule: "Every day at 9:00 AM", cron: "0 9 * * *", status: "Active", nextRun: "Tomorrow 9:00 AM", lastRun: "Today 9:00 AM" },
  { id: 2, name: "Heartbeat Monitor", schedule: "Every 30 minutes", cron: "*/30 * * * *", status: "Active", nextRun: "In 12 minutes", lastRun: "18 minutes ago" },
  { id: 3, name: "Weekly Memory Review", schedule: "Sundays at 10:00 AM", cron: "0 10 * * 0", status: "Active", nextRun: "Sun May 25, 10:00 AM", lastRun: "Sun May 18, 10:00 AM" },
  { id: 4, name: "Calendar Sync", schedule: "Every 6 hours", cron: "0 */6 * * *", status: "Active", nextRun: "Today 3:00 PM", lastRun: "Today 9:00 AM" },
  { id: 5, name: "Daily Digest Report", schedule: "Every day at 6:00 PM", cron: "0 18 * * *", status: "Active", nextRun: "Today 6:00 PM", lastRun: "Yesterday 6:00 PM" },
  { id: 6, name: "Log Cleanup", schedule: "Every Sunday at midnight", cron: "0 0 * * 0", status: "Paused", nextRun: "Paused", lastRun: "Sun May 18, 12:00 AM" },
];

export const memoryFiles = [
  { id: 1, date: "2026-05-19", title: "May 19 — Bootstrap Day", preview: "Bootstrapped Winston workspace. Configured SOUL.md, USER.md, TOOLS.md. Set up Gmail via Himalaya. Created Lovable.dev integration. Mission Control dashboard build started.", tags: ["bootstrap", "setup"] },
  { id: 2, date: "2026-05-18", title: "May 18 — Email Automation", preview: "Worked on email pipeline with n8n. Tested routing rules. Client follow-up templates drafted. TheraNovex initial requirements call notes added.", tags: ["email", "automation"] },
  { id: 3, date: "2026-05-17", title: "May 17 — TheraNovex Kickoff", preview: "First planning session for TheraNovex AI agents. Mapped intake flow. Identified 3 primary automation targets: intake forms, scheduling, billing.", tags: ["theraovex", "planning"] },
  { id: 4, date: "2026-05-16", title: "May 16 — Architecture Review", preview: "Reviewed agent architecture for multi-client deployment. Decided on isolated workspace per client. Heartbeat system design finalized.", tags: ["architecture", "agents"] },
  { id: 5, date: "2026-05-15", title: "May 15 — Agency Foundations", preview: "Laid foundations for the AI automation agency. Brand positioning, service tiers, and initial client pipeline documented.", tags: ["agency", "strategy"] },
];

export const longTermMemory = {
  lastUpdated: "2026-05-19",
  content: `# Winston's Long-Term Memory

## The Humans
- **Patty & Coye** — Entrepreneurs building an AI automation agency
- Timezone: EST | Based in the US
- Core challenge: Automating repetitive digital workflows

## Key Projects
- **TheraNovex** — Therapy practice AI agents (active, high priority)
- **Email Automation** — Gmail pipeline with n8n
- **Lovable.dev** — Frontend prototyping tool, account: iquzepb@gmail.com

## Technical Context
- Gmail App Password configured for Himalaya
- n8n is the primary workflow automation platform
- Lovable.dev for rapid frontend prototyping
- OpenClaw for agent management and orchestration

## Lessons Learned
- Always confirm external actions (email sends, posts) before executing
- Heartbeats work best when batched (2-4 checks per day)
- Daily memory files → distill weekly into MEMORY.md
- Keep systems simple before making them smart

## Agency Strategy
- Service tiers: Starter, Growth, Scale
- Focus on high-ROI automations first
- Build reusable workflow templates across clients`,
};

export const agents = [
  { id: 1, name: "Winston", emoji: "🦁", role: "Primary Ops Manager", status: "Active", mission: "Keep systems running smooth, ship fast, stay calm.", model: "claude-sonnet-4-6", tasks: 4 },
  { id: 2, name: "Scout", emoji: "🔍", role: "Research Subagent", status: "Idle", mission: "Search, fetch, and summarize information on demand.", model: "claude-haiku-3-5", tasks: 0 },
  { id: 3, name: "Builder", emoji: "🔨", role: "Code Subagent", status: "Active", mission: "Write and deploy code, build features, debug systems.", model: "claude-sonnet-4-6", tasks: 2 },
  { id: 4, name: "Postman", emoji: "📮", role: "Comms Subagent", status: "Idle", mission: "Handle emails, messages, and notifications.", model: "claude-haiku-3-5", tasks: 0 },
  { id: 5, name: "Archivist", emoji: "🗄️", role: "Memory Subagent", status: "Idle", mission: "Manage memory files, distill learnings, keep records.", model: "claude-haiku-3-5", tasks: 0 },
  { id: 6, name: "Conductor", emoji: "🎯", role: "Orchestration Subagent", status: "Idle", mission: "Coordinate multi-step workflows across agents.", model: "claude-sonnet-4-6", tasks: 0 },
];

export const activityFeed = [
  { id: 1, time: "11:21 AM", agent: "Winston 🦁", action: "Started Mission Control dashboard build", type: "build" },
  { id: 2, time: "11:05 AM", agent: "Builder 🔨", action: "Next.js app scaffolded at /mission-control", type: "code" },
  { id: 3, time: "10:47 AM", agent: "Winston 🦁", action: "Heartbeat check completed — all systems nominal", type: "heartbeat" },
  { id: 4, time: "10:30 AM", agent: "Postman 📮", action: "Email digest sent to Patty & Coye", type: "email" },
  { id: 5, time: "9:58 AM", agent: "Scout 🔍", action: "Web search: n8n webhook configuration docs", type: "search" },
  { id: 6, time: "9:30 AM", agent: "Winston 🦁", action: "Daily email check — 3 unread, 1 flagged", type: "email" },
  { id: 7, time: "9:00 AM", agent: "Archivist 🗄️", action: "Memory review triggered by cron job", type: "memory" },
  { id: 8, time: "8:45 AM", agent: "Winston 🦁", action: "Workspace initialized for new session", type: "system" },
];

export const docs = [
  { id: 1, title: "SOUL.md — Winston's Identity", category: "Config", date: "2026-05-19", preview: "Who Winston is. Core persona, tone, specialties, and behavioral guidelines for all interactions." },
  { id: 2, title: "USER.md — About Patty & Coye", category: "Config", date: "2026-05-19", preview: "Context about the humans — names, timezone, role, and what they're building." },
  { id: 3, title: "TOOLS.md — Local Setup Notes", category: "Config", date: "2026-05-19", preview: "Gmail credentials, Lovable.dev account, and environment-specific setup notes." },
  { id: 4, title: "TheraNovex — Requirements Doc", category: "Client Work", date: "2026-05-17", preview: "Initial requirements for TheraNovex AI agent suite. Intake, scheduling, billing automation targets." },
  { id: 5, title: "Email Automation — Architecture", category: "Automation", date: "2026-05-18", preview: "n8n workflow design for Gmail pipeline. Routing rules, spam handling, auto-response templates." },
  { id: 6, title: "Agency Service Tiers", category: "Strategy", date: "2026-05-15", preview: "Starter, Growth, Scale tiers. Pricing structure, deliverables, and onboarding flow per tier." },
  { id: 7, title: "Agent Architecture Guide", category: "Architecture", date: "2026-05-16", preview: "How to design multi-agent systems with OpenClaw. Subagent patterns, memory handoffs, orchestration." },
  { id: 8, title: "Heartbeat System Guide", category: "Architecture", date: "2026-05-18", preview: "How the heartbeat monitor works. Batch checks, quiet hours, proactive outreach triggers." },
];
