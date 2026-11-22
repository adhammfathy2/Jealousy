const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const messagesPath = path.join(__dirname, '..', 'data', 'messages.json');

// Ensure messages file exists
if (!fs.existsSync(messagesPath)) {
  fs.writeFileSync(messagesPath, '[]', 'utf-8');
}

// POST /api/contact — submit a contact message
router.post('/', (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email and message are required.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email address.' });
    }

    // Save message
    const messages = JSON.parse(fs.readFileSync(messagesPath, 'utf-8'));
    const newMessage = {
      id: Date.now(),
      name,
      email,
      subject: subject || 'No subject',
      message,
      createdAt: new Date().toISOString(),
      read: false,
    };
    messages.push(newMessage);
    fs.writeFileSync(messagesPath, JSON.stringify(messages, null, 2), 'utf-8');

    res.status(201).json({ success: true, message: 'Your message has been received. We\'ll get back to you soon.' });
  } catch (err) {
    console.error('Contact error:', err.message);
    res.status(500).json({ error: 'Failed to submit message.' });
  }
});

// GET /api/contact — list all messages (admin)
router.get('/', (_req, res) => {
  try {
    const messages = JSON.parse(fs.readFileSync(messagesPath, 'utf-8'));
    res.json({ count: messages.length, messages: messages.reverse() });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load messages.' });
  }
});

module.exports = router;
