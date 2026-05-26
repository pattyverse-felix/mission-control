const { v4: uuidv4 } = require('uuid');
const db = require('../db/database');

const handleTelegram = async (req, res) => {
  try {
    const { message, chat } = req.body;
    const messageId = uuidv4();
    
    const msg = {
      id: messageId,
      channel: 'telegram',
      source: chat?.id || 'unknown',
      sender: message?.from?.first_name || 'Unknown',
      content: message?.text || '',
      metadata: JSON.stringify({ chat_id: chat?.id, message_id: message?.message_id }),
      routed_to: null
    };

    await db.run(
      'INSERT INTO messages (id, channel, source, sender, content, metadata) VALUES (?, ?, ?, ?, ?, ?)',
      [msg.id, msg.channel, msg.source, msg.sender, msg.content, msg.metadata]
    );

    res.json({ success: true, id: messageId });
  } catch (err) {
    console.error('Telegram handler error:', err);
    res.status(500).json({ error: err.message });
  }
};

const handleEmail = async (req, res) => {
  try {
    const { from, subject, text, html } = req.body;
    const messageId = uuidv4();

    const msg = {
      id: messageId,
      channel: 'email',
      source: from,
      sender: from || 'Email',
      content: text || html || '',
      metadata: JSON.stringify({ subject }),
      routed_to: null
    };

    await db.run(
      'INSERT INTO messages (id, channel, source, sender, content, metadata) VALUES (?, ?, ?, ?, ?, ?)',
      [msg.id, msg.channel, msg.source, msg.sender, msg.content, msg.metadata]
    );

    res.json({ success: true, id: messageId });
  } catch (err) {
    console.error('Email handler error:', err);
    res.status(500).json({ error: err.message });
  }
};

const handleForm = async (req, res) => {
  try {
    const { name, email, message, form_name } = req.body;
    const messageId = uuidv4();

    const msg = {
      id: messageId,
      channel: 'web_form',
      source: email,
      sender: name || 'Form Submission',
      content: message || '',
      metadata: JSON.stringify({ form_name, email }),
      routed_to: null
    };

    await db.run(
      'INSERT INTO messages (id, channel, source, sender, content, metadata) VALUES (?, ?, ?, ?, ?, ?)',
      [msg.id, msg.channel, msg.source, msg.sender, msg.content, msg.metadata]
    );

    res.json({ success: true, id: messageId });
  } catch (err) {
    console.error('Form handler error:', err);
    res.status(500).json({ error: err.message });
  }
};

const getMessages = async (req, res) => {
  try {
    const limit = req.query.limit || 50;
    const messages = await db.all(
      'SELECT * FROM messages ORDER BY created_at DESC LIMIT ?',
      [limit]
    );
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createMessage = async (req, res) => {
  try {
    const { channel, source, sender, content } = req.body;
    const messageId = uuidv4();

    await db.run(
      'INSERT INTO messages (id, channel, source, sender, content) VALUES (?, ?, ?, ?, ?)',
      [messageId, channel, source, sender, content]
    );

    res.json({ success: true, id: messageId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  handleTelegram,
  handleEmail,
  handleForm,
  getMessages,
  createMessage
};
