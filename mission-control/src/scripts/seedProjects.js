/**
 * Seed initial projects and tasks from data.ts
 * Run once to populate the database
 */

const { v4: uuid } = require('uuid');
const db = require('../db/database');

const projectsData = [
  {
    name: "TheraNovex AI Agents",
    description: "End-to-end AI agent suite for therapy practice management — intake, scheduling, follow-up, billing automation.",
    status: "Active",
    progress: 35,
    color: "#F59E0B",
    emoji: "🧠"
  },
  {
    name: "Winston's Ops Board",
    description: "Mission control dashboard for AI operations management. Real-time visibility into tasks, agents, and workflows.",
    status: "Active",
    progress: 75,
    color: "#D97706",
    emoji: "🦁"
  },
  {
    name: "Email Automation Suite",
    description: "Intelligent email triage, routing, and auto-response system using Gmail API and n8n workflows.",
    status: "Active",
    progress: 55,
    color: "#10B981",
    emoji: "📧"
  },
  {
    name: "AI Receptionist (Lovable)",
    description: "Frontend prototype for an AI-powered receptionist for small businesses. Built with Lovable.dev.",
    status: "Planning",
    progress: 10,
    color: "#8B5CF6",
    emoji: "🤖"
  },
  {
    name: "Client Onboarding System",
    description: "Automated onboarding workflow for new agency clients — contracts, setup, first-week automation.",
    status: "Planning",
    progress: 20,
    color: "#3B82F6",
    emoji: "🚀"
  },
  {
    name: "Memory Architecture v2",
    description: "Improved memory system with semantic search, daily summaries, and long-term distillation.",
    status: "Complete",
    progress: 100,
    color: "#6B7280",
    emoji: "🧩"
  }
];

const tasksData = [
  { project: 0, title: "Set up TheraNovex intake automation", category: "Automation", priority: "High", due: "2026-05-21", status: "todo", description: "Build n8n workflow for client intake forms" },
  { project: 0, title: "Review email pipeline logic", category: "Automation", priority: "High", due: "2026-05-20", status: "todo", description: "Check spam filters and routing rules" },
  { project: 1, title: "Deploy Winston ops board v1", category: "Vibe Coding", priority: "High", due: "2026-05-19", status: "inprogress", description: "Mission control dashboard live deploy" },
  { project: 1, title: "Write weekly memory review", category: "Admin", priority: "Medium", due: "2026-05-25", status: "inprogress", description: "Distill daily logs into MEMORY.md" },
  { project: 4, title: "Client onboarding docs template", category: "Client Work", priority: "Medium", due: "2026-05-22", status: "todo", description: "Standard onboarding checklist for new clients" },
  { project: 3, title: "Lovable.dev prototype — AI receptionist", category: "Vibe Coding", priority: "Medium", due: "2026-05-23", status: "todo", description: "Frontend prototype for demo" },
  { project: 2, title: "Calendar sync automation", category: "Automation", priority: "Low", due: "2026-05-28", status: "todo", description: "Sync Google Calendar to ops board" },
  { project: 1, title: "Set up heartbeat monitor", category: "Automation", priority: "High", due: "2026-05-19", status: "done", description: "Periodic health check for agent systems" },
  { project: 1, title: "Initial workspace bootstrap", category: "Admin", priority: "High", due: "2026-05-19", status: "done", description: "SOUL.md, USER.md, AGENTS.md configured" },
  { project: 2, title: "Gmail app password integration", category: "Automation", priority: "High", due: "2026-05-19", status: "done", description: "Himalaya CLI configured with app password" }
];

const seed = async () => {
  try {
    console.log('🌱 Starting database seed...\n');

    // Insert projects
    const projectMap = {};
    for (const projectData of projectsData) {
      const projectId = uuid();
      projectMap[projectsData.indexOf(projectData)] = projectId;

      const now = new Date().toISOString();
      await db.run(
        `INSERT INTO projects (id, name, description, status, progress, color, emoji, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [projectId, projectData.name, projectData.description, projectData.status, projectData.progress, projectData.color, projectData.emoji, now, now]
      );

      console.log(`✓ Created project: ${projectData.emoji} ${projectData.name}`);
    }

    // Insert tasks
    for (const taskData of tasksData) {
      const taskId = uuid();
      const now = new Date().toISOString();
      const projectId = projectMap[taskData.project];

      await db.run(
        `INSERT INTO tasks (id, project_id, title, description, category, priority, status, due_date, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [taskId, projectId, taskData.title, taskData.description, taskData.category, taskData.priority, taskData.status, taskData.due, now, now]
      );

      console.log(`  ✓ Task: ${taskData.title} (${taskData.status})`);
    }

    console.log('\n✅ Database seeding complete!');
    console.log(`   - ${projectsData.length} projects created`);
    console.log(`   - ${tasksData.length} tasks created`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

// Initialize database then seed
db.init();
setTimeout(seed, 1000);
