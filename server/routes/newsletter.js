const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const subscribersPath = path.join(__dirname, '..', 'data', 'subscribers.json');

// Ensure subscribers file exists
if (!fs.existsSync(subscribersPath)) {
  fs.writeFileSync(subscribersPath, '[]', 'utf-8');
}

// POST /api/newsletter — subscribe to newsletter
router.post('/', (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'Email is required.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email address.' });
    }

    const subscribers = JSON.parse(fs.readFileSync(subscribersPath, 'utf-8'));

    // Check duplicates
    if (subscribers.some(s => s.email.toLowerCase() === email.toLowerCase())) {
      return res.status(409).json({ error: 'This email is already subscribed.' });
    }

    subscribers.push({
      id: Date.now(),
      email: email.toLowerCase(),
      subscribedAt: new Date().toISOString(),
    });

    fs.writeFileSync(subscribersPath, JSON.stringify(subscribers, null, 2), 'utf-8');

    res.status(201).json({ success: true, message: 'Welcome to the Jealousy family. Stay envious.' });
  } catch (err) {
    console.error('Newsletter error:', err.message);
    res.status(500).json({ error: 'Failed to subscribe.' });
  }
});

// GET /api/newsletter — list subscribers (admin)
router.get('/', (_req, res) => {
  try {
    const subscribers = JSON.parse(fs.readFileSync(subscribersPath, 'utf-8'));
    res.json({ count: subscribers.length, subscribers });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load subscribers.' });
  }
});

module.exports = router;
