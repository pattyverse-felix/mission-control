const { v4: uuid } = require('uuid');
const db = require('../db/database');

const getProjects = async (req, res) => {
  try {
    const projects = await db.all('SELECT * FROM projects ORDER BY updated_at DESC');
    res.json(projects || []);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ error: error.message });
  }
};

const getProject = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await db.get('SELECT * FROM projects WHERE id = ?', [id]);
    
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Get tasks count by status
    const tasksStats = await db.get(`
      SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN status = 'done' THEN 1 ELSE 0 END) as completed,
        SUM(CASE WHEN status = 'inprogress' THEN 1 ELSE 0 END) as inprogress,
        SUM(CASE WHEN status = 'todo' THEN 1 ELSE 0 END) as todo
      FROM tasks WHERE project_id = ?
    `, [id]);

    res.json({ ...project, tasksStats });
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({ error: error.message });
  }
};

const createProject = async (req, res) => {
  try {
    const { name, description, status, progress, color, emoji } = req.body;
    
    if (!name) {
      return res.status(400).json({ error: 'Project name is required' });
    }

    const id = uuid();
    const now = new Date().toISOString();

    await db.run(
      `INSERT INTO projects (id, name, description, status, progress, color, emoji, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, name, description || '', status || 'Planning', progress || 0, color || '#F59E0B', emoji || '📌', now, now]
    );

    res.status(201).json({
      id,
      name,
      description: description || '',
      status: status || 'Planning',
      progress: progress || 0,
      color: color || '#F59E0B',
      emoji: emoji || '📌',
      created_at: now,
      updated_at: now
    });
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({ error: error.message });
  }
};

const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, status, progress, color, emoji } = req.body;

    const project = await db.get('SELECT * FROM projects WHERE id = ?', [id]);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const now = new Date().toISOString();
    const updates = [];
    const values = [];

    if (name !== undefined) {
      updates.push('name = ?');
      values.push(name);
    }
    if (description !== undefined) {
      updates.push('description = ?');
      values.push(description);
    }
    if (status !== undefined) {
      updates.push('status = ?');
      values.push(status);
    }
    if (progress !== undefined) {
      updates.push('progress = ?');
      values.push(progress);
    }
    if (color !== undefined) {
      updates.push('color = ?');
      values.push(color);
    }
    if (emoji !== undefined) {
      updates.push('emoji = ?');
      values.push(emoji);
    }

    updates.push('updated_at = ?');
    values.push(now);
    values.push(id);

    if (updates.length > 1) {
      await db.run(
        `UPDATE projects SET ${updates.join(', ')} WHERE id = ?`,
        values
      );
    }

    const updated = await db.get('SELECT * FROM projects WHERE id = ?', [id]);
    res.json(updated);
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(500).json({ error: error.message });
  }
};

const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await db.get('SELECT * FROM projects WHERE id = ?', [id]);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Delete associated tasks
    await db.run('DELETE FROM task_completions WHERE task_id IN (SELECT id FROM tasks WHERE project_id = ?)', [id]);
    await db.run('DELETE FROM tasks WHERE project_id = ?', [id]);
    await db.run('DELETE FROM projects WHERE id = ?', [id]);

    res.json({ message: 'Project deleted', id });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject
};
