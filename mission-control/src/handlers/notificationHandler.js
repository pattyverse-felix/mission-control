const { v4: uuidv4 } = require('uuid');
const db = require('../db/database');

const createNotification = async (req, res) => {
  try {
    const { type, title, message, priority = 'normal' } = req.body;
    const notificationId = uuidv4();

    await db.run(
      'INSERT INTO notifications (id, type, title, message, priority) VALUES (?, ?, ?, ?, ?)',
      [notificationId, type, title, message, priority]
    );

    res.json({ success: true, id: notificationId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getNotifications = async (req, res) => {
  try {
    const unacknowledgedOnly = req.query.unacknowledged === 'true';
    let sql = 'SELECT * FROM notifications';
    let params = [];

    if (unacknowledgedOnly) {
      sql += ' WHERE acknowledged = 0';
    }

    sql += ' ORDER BY created_at DESC LIMIT 100';

    const notifications = await db.all(sql, params);
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const acknowledgeNotification = async (req, res) => {
  try {
    const { id } = req.params;

    await db.run(
      'UPDATE notifications SET acknowledged = 1, acknowledged_at = CURRENT_TIMESTAMP WHERE id = ?',
      [id]
    );

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  createNotification,
  getNotifications,
  acknowledgeNotification
};
