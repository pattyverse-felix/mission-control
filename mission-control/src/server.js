const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

const messageHandler = require('./handlers/messageHandler');
const notificationHandler = require('./handlers/notificationHandler');
const dashboardHandler = require('./handlers/dashboardHandler');
const projectsHandler = require('./handlers/projectsHandler');
const tasksHandler = require('./handlers/tasksHandler');
const subagentHandler = require('./handlers/subagentHandler');
const db = require('./db/database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }));

// Serve static files
app.use(express.static(path.join(__dirname, '../public')));

// Initialize database
db.init();

// Routes
app.get('/api/dashboard', dashboardHandler.getDashboard);
app.get('/api/messages', messageHandler.getMessages);
app.post('/api/messages', messageHandler.createMessage);
app.post('/webhooks/telegram', messageHandler.handleTelegram);
app.post('/webhooks/email', messageHandler.handleEmail);
app.post('/webhooks/form', messageHandler.handleForm);

app.get('/api/notifications', notificationHandler.getNotifications);
app.post('/api/notifications', notificationHandler.createNotification);
app.post('/api/notifications/:id/acknowledge', notificationHandler.acknowledgeNotification);

// Projects routes
app.get('/api/projects', projectsHandler.getProjects);
app.get('/api/projects/:id', projectsHandler.getProject);
app.post('/api/projects', projectsHandler.createProject);
app.patch('/api/projects/:id', projectsHandler.updateProject);
app.delete('/api/projects/:id', projectsHandler.deleteProject);

// Tasks routes
app.get('/api/tasks', tasksHandler.getTasks);
app.get('/api/tasks/:id', tasksHandler.getTask);
app.post('/api/tasks', tasksHandler.createTask);
app.patch('/api/tasks/:id', tasksHandler.updateTask);
app.delete('/api/tasks/:id', tasksHandler.deleteTask);

// Sub-agent integration
app.post('/api/task-completions', subagentHandler.logTaskCompletion);
app.get('/api/task-completions', subagentHandler.getAllCompletions);
app.get('/api/task-completions/:taskName', subagentHandler.getCompletionHistory);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Dashboard UI
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Start server - bind to all interfaces
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`
╔════════════════════════════════════════╗
║   MISSION CONTROL RUNNING 🚀           ║
╠════════════════════════════════════════╣
║ Port: ${PORT}                              ║
║ Visit: http://localhost:${PORT}           ║
║        or your machine IP:${PORT}     ║
╚════════════════════════════════════════╝
  `);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use`);
  } else {
    console.error('❌ Server error:', err.message);
  }
  process.exit(1);
});

process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});
