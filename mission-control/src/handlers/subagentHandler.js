const { v4: uuid } = require('uuid');
const db = require('../db/database');

/**
 * Log a sub-agent task completion
 * Called when a sub-agent finishes work and reports back
 */
const logTaskCompletion = async (req, res) => {
  try {
    const { taskName, status, result, duration, errors } = req.body;

    if (!taskName || !status) {
      return res.status(400).json({ error: 'taskName and status are required' });
    }

    // Find the task by taskName
    const task = await db.get('SELECT * FROM tasks WHERE taskName = ?', [taskName]);

    if (!task) {
      return res.status(404).json({ error: `Task with taskName "${taskName}" not found` });
    }

    // Create completion record
    const completionId = uuid();
    const now = new Date().toISOString();

    await db.run(
      `INSERT INTO task_completions (id, task_id, taskName, status, result, duration, errors, timestamp)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        completionId,
        task.id,
        taskName,
        status,
        result ? JSON.stringify(result) : null,
        duration || null,
        errors ? JSON.stringify(errors) : null,
        now
      ]
    );

    // Update task status
    const taskStatus = status === 'completed' ? 'done' : status === 'failed' ? 'todo' : 'todo';
    const completedAt = status === 'completed' ? now : null;

    await db.run(
      'UPDATE tasks SET status = ?, updated_at = ?, completed_at = ? WHERE id = ?',
      [taskStatus, now, completedAt, task.id]
    );

    // Get the project
    const project = await db.get('SELECT * FROM projects WHERE id = ?', [task.project_id]);

    if (project) {
      // Calculate new project progress
      const tasksStats = await db.get(
        'SELECT COUNT(*) as total, SUM(CASE WHEN status = "done" THEN 1 ELSE 0 END) as completed FROM tasks WHERE project_id = ?',
        [project.id]
      );

      if (tasksStats && tasksStats.total > 0) {
        const newProgress = Math.round((tasksStats.completed / tasksStats.total) * 100);
        const newStatus = newProgress === 100 ? 'Complete' : project.status;

        await db.run(
          'UPDATE projects SET progress = ?, status = ?, updated_at = ? WHERE id = ?',
          [newProgress, newStatus, now, project.id]
        );
      }
    }

    // Create notification
    try {
      await createCompletionNotification(taskName, status, result, duration);
    } catch (notifErr) {
      console.error('Warning: Could not create notification:', notifErr.message);
    }

    res.status(201).json({
      completionId,
      taskName,
      taskId: task.id,
      status,
      timestamp: now,
      message: `Task completion logged for ${taskName}`
    });
  } catch (error) {
    console.error('Error logging task completion:', error);
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get completion history for a task
 */
const getCompletionHistory = async (req, res) => {
  try {
    const { taskName } = req.params;

    const completions = await db.all(
      'SELECT * FROM task_completions WHERE taskName = ? ORDER BY timestamp DESC',
      [taskName]
    );

    if (completions.length === 0) {
      return res.status(404).json({ error: `No completion history for ${taskName}` });
    }

    // Parse JSON strings back to objects
    const parsed = completions.map(c => ({
      ...c,
      result: c.result ? JSON.parse(c.result) : null,
      errors: c.errors ? JSON.parse(c.errors) : null
    }));

    res.json(parsed);
  } catch (error) {
    console.error('Error fetching completion history:', error);
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get all task completions (for dashboard/analytics)
 */
const getAllCompletions = async (req, res) => {
  try {
    const { limit = 50, offset = 0 } = req.query;

    const completions = await db.all(
      'SELECT * FROM task_completions ORDER BY timestamp DESC LIMIT ? OFFSET ?',
      [parseInt(limit), parseInt(offset)]
    );

    const total = await db.get('SELECT COUNT(*) as count FROM task_completions');

    // Parse JSON strings
    const parsed = completions.map(c => ({
      ...c,
      result: c.result ? JSON.parse(c.result) : null,
      errors: c.errors ? JSON.parse(c.errors) : null
    }));

    res.json({
      completions: parsed,
      total: total.count,
      limit: parseInt(limit),
      offset: parseInt(offset)
    });
  } catch (error) {
    console.error('Error fetching completions:', error);
    res.status(500).json({ error: error.message });
  }
};

/**
 * Create a notification when sub-agent completes
 * (Called automatically after logging completion)
 */
const createCompletionNotification = async (taskName, status, result, duration) => {
  try {
    const notificationId = uuid();
    const now = new Date().toISOString();

    const title = status === 'completed'
      ? `✅ Task Complete: ${taskName}`
      : status === 'failed'
      ? `❌ Task Failed: ${taskName}`
      : `⏭️ Task Skipped: ${taskName}`;

    const priority = status === 'completed' ? 'high' : status === 'failed' ? 'high' : 'normal';

    let message = '';
    if (result && typeof result === 'object') {
      const keys = Object.keys(result).slice(0, 3);
      const summary = keys.map(k => `${k}: ${result[k]}`).join(' | ');
      message = `${summary}${duration ? ` | ${Math.round(duration / 1000)}s` : ''}`;
    } else {
      message = `Status: ${status}${duration ? ` | Duration: ${Math.round(duration / 1000)}s` : ''}`;
    }

    await db.run(
      `INSERT INTO notifications (id, type, title, message, priority, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [notificationId, 'task_completion', title, message, priority, now]
    );

    return notificationId;
  } catch (error) {
    console.error('Error creating completion notification:', error);
    throw error;
  }
};

module.exports = {
  logTaskCompletion,
  getCompletionHistory,
  getAllCompletions,
  createCompletionNotification
};
