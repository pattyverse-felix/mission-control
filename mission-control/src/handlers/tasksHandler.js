const { v4: uuid } = require('uuid');
const db = require('../db/database');

const getTasks = async (req, res) => {
  try {
    const { project_id, status, priority } = req.query;
    let query = 'SELECT * FROM tasks WHERE 1=1';
    const params = [];

    if (project_id) {
      query += ' AND project_id = ?';
      params.push(project_id);
    }
    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }
    if (priority) {
      query += ' AND priority = ?';
      params.push(priority);
    }

    query += ' ORDER BY priority DESC, due_date ASC';
    const tasks = await db.all(query, params);
    res.json(tasks || []);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ error: error.message });
  }
};

const getTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await db.get('SELECT * FROM tasks WHERE id = ?', [id]);
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    // Get completion history
    const completions = await db.all(
      'SELECT * FROM task_completions WHERE task_id = ? ORDER BY timestamp DESC',
      [id]
    );

    res.json({ ...task, completions });
  } catch (error) {
    console.error('Error fetching task:', error);
    res.status(500).json({ error: error.message });
  }
};

const createTask = async (req, res) => {
  try {
    const { project_id, title, description, category, priority, status, due_date, taskName } = req.body;
    
    if (!project_id || !title) {
      return res.status(400).json({ error: 'project_id and title are required' });
    }

    // Verify project exists
    const project = await db.get('SELECT * FROM projects WHERE id = ?', [project_id]);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const id = uuid();
    const now = new Date().toISOString();

    await db.run(
      `INSERT INTO tasks (id, project_id, title, description, category, priority, status, due_date, taskName, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, project_id, title, description || '', category || '', priority || 'Medium', status || 'todo', due_date || null, taskName || null, now, now]
    );

    res.status(201).json({
      id,
      project_id,
      title,
      description: description || '',
      category: category || '',
      priority: priority || 'Medium',
      status: status || 'todo',
      due_date: due_date || null,
      taskName: taskName || null,
      created_at: now,
      updated_at: now,
      completed_at: null,
      completions: []
    });
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ error: error.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, category, priority, status, due_date, taskName } = req.body;

    const task = await db.get('SELECT * FROM tasks WHERE id = ?', [id]);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const now = new Date().toISOString();
    const updates = [];
    const values = [];

    if (title !== undefined) {
      updates.push('title = ?');
      values.push(title);
    }
    if (description !== undefined) {
      updates.push('description = ?');
      values.push(description);
    }
    if (category !== undefined) {
      updates.push('category = ?');
      values.push(category);
    }
    if (priority !== undefined) {
      updates.push('priority = ?');
      values.push(priority);
    }
    if (status !== undefined) {
      updates.push('status = ?');
      values.push(status);
      
      // If moving to done, set completed_at
      if (status === 'done' && task.status !== 'done') {
        updates.push('completed_at = ?');
        values.push(now);
      }
    }
    if (due_date !== undefined) {
      updates.push('due_date = ?');
      values.push(due_date);
    }
    if (taskName !== undefined) {
      updates.push('taskName = ?');
      values.push(taskName);
    }

    updates.push('updated_at = ?');
    values.push(now);
    values.push(id);

    if (updates.length > 1) {
      await db.run(
        `UPDATE tasks SET ${updates.join(', ')} WHERE id = ?`,
        values
      );
    }

    const updated = await db.get('SELECT * FROM tasks WHERE id = ?', [id]);
    res.json(updated);
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({ error: error.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await db.get('SELECT * FROM tasks WHERE id = ?', [id]);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    // Delete completions
    await db.run('DELETE FROM task_completions WHERE task_id = ?', [id]);
    await db.run('DELETE FROM tasks WHERE id = ?', [id]);

    res.json({ message: 'Task deleted', id });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask
};
