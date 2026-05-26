const db = require('../db/database');

const getDashboard = async (req, res) => {
  try {
    // Get stats
    const totalMessages = await db.get('SELECT COUNT(*) as count FROM messages');
    const unreadMessages = await db.get('SELECT COUNT(*) as count FROM messages WHERE routed_to IS NULL');
    const unacknowledgedNotifications = await db.get('SELECT COUNT(*) as count FROM notifications WHERE acknowledged = 0');

    // Get recent messages by channel
    const messagesByChannel = await db.all(`
      SELECT channel, COUNT(*) as count FROM messages GROUP BY channel
    `);

    // Get recent notifications
    const recentNotifications = await db.all(`
      SELECT * FROM notifications WHERE acknowledged = 0 ORDER BY created_at DESC LIMIT 10
    `);

    // Get recent messages
    const recentMessages = await db.all(`
      SELECT * FROM messages ORDER BY created_at DESC LIMIT 10
    `);

    const dashboard = {
      timestamp: new Date().toISOString(),
      stats: {
        totalMessages: totalMessages?.count || 0,
        unreadMessages: unreadMessages?.count || 0,
        unacknowledgedNotifications: unacknowledgedNotifications?.count || 0,
        messagesByChannel: messagesByChannel || []
      },
      recentNotifications,
      recentMessages,
      status: 'operational'
    };

    res.json(dashboard);
  } catch (err) {
    console.error('Dashboard handler error:', err);
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getDashboard
};
