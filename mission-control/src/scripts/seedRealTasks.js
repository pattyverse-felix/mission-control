/**
 * Seed real projects and tasks based on actual work
 * Source: PHASE3_CONTENT_OPTIMIZATION.md + current roadmap
 */

const { v4: uuid } = require('uuid');
const db = require('../db/database');

const projectsData = [
  {
    name: "Phase 3: Content Optimization",
    description: "Advanced content tools + social media optimization. X Impact Checker, Larry TikTok engine, Mission Control dashboard, Anti-AI slop removal.",
    status: "Active",
    progress: 0,
    color: "#F59E0B",
    emoji: "🚀"
  },
  {
    name: "Phase 4: Communication Layer",
    description: "Unified incoming message routing, notification aggregation, context-aware responses. Email webhooks, Telegram, web forms.",
    status: "Planning",
    progress: 5,
    color: "#D97706",
    emoji: "📡"
  },
  {
    name: "AI Automation Agency",
    description: "Build and scale the AI automation agency. Client systems, workflows, templates, pricing.",
    status: "Active",
    progress: 25,
    color: "#10B981",
    emoji: "🤝"
  }
];

const tasksData = [
  // Phase 3 Tasks
  { project: 0, title: "Audit & Install: X Impact Checker", category: "Phase3", priority: "High", due: "2026-05-27", status: "todo", description: "Review X Impact Checker skill, audit code, install in workspace. Enables tweet optimization before posting." },
  { project: 0, title: "Audit & Install: Larry (TikTok)", category: "Phase3", priority: "High", due: "2026-05-28", status: "todo", description: "Review Larry TikTok engine, audit code, test slideshow generation. Estimated ROI: 8M views/week." },
  { project: 0, title: "Audit & Install: Anti-AI Slop (Code)", category: "Phase3", priority: "Medium", due: "2026-05-29", status: "todo", description: "Review Anti-AI Slop code detector, audit implementation, integrate into CI/CD or code review flow." },
  { project: 0, title: "Test X Impact Checker on real tweets", category: "Phase3", priority: "High", due: "2026-05-30", status: "todo", description: "Generate 5 test tweets, run through X Impact Checker, measure engagement improvements vs baseline." },
  { project: 0, title: "Generate first batch of TikTok slideshows (5)", category: "Phase3", priority: "Medium", due: "2026-06-02", status: "todo", description: "Use Larry to create 5 TikTok slideshows, post to test account, monitor view count and engagement." },

  // Phase 4 Tasks
  { project: 1, title: "Setup email webhook handler", category: "Phase4", priority: "High", due: "2026-06-01", status: "todo", description: "Build Express webhook to receive emails from Mailgun. Parse email content, route to handlers." },
  { project: 1, title: "Connect Telegram bot", category: "Phase4", priority: "High", due: "2026-06-02", status: "todo", description: "Configure Telegram bot API, set webhook to Mission Control, enable incoming/outgoing messages." },
  { project: 1, title: "Build web form handler", category: "Phase4", priority: "Medium", due: "2026-06-03", status: "todo", description: "Create endpoint to receive form submissions from landing pages, log to Mission Control inbox." },
  { project: 1, title: "Setup notification aggregation", category: "Phase4", priority: "Medium", due: "2026-06-04", status: "todo", description: "Implement daily digest, reduce alert fatigue, batch similar notifications, send summary." },

  // Agency Tasks
  { project: 2, title: "Define service tiers (Starter/Growth/Scale)", category: "Agency", priority: "High", due: "2026-05-31", status: "todo", description: "Create 3 service tier packages with pricing, deliverables, and onboarding process." },
  { project: 2, title: "Build client intake form", category: "Agency", priority: "High", due: "2026-06-01", status: "todo", description: "Create form to collect client info, automation goals, budget, timeline. Route to intake pipeline." },
  { project: 2, title: "Create onboarding automation workflow", category: "Agency", priority: "Medium", due: "2026-06-05", status: "todo", description: "Design automated onboarding: contract → setup → first automation → handoff. Reduce manual work." },
];

const seed = async () => {
  try {
    console.log('🌱 Seeding REAL projects and tasks...\n');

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

      console.log(`✓ Project: ${projectData.emoji} ${projectData.name}`);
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

      console.log(`  ✓ Task: ${taskData.title}`);
    }

    console.log('\n✅ Real data seeded!');
    console.log(`   - ${projectsData.length} projects (Phase 3, Phase 4, Agency)`);
    console.log(`   - ${tasksData.length} real tasks`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

// Initialize database then seed
db.init();
setTimeout(seed, 1000);
