const express = require('express');
const router  = express.Router();
const { chat } = require('../controllers/chatController');

// Extra tight rate limit on AI endpoint (10 req / 15 min per IP)
const rateLimit = require('express-rate-limit');
const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: 'Too many AI requests. Please wait a moment.' },
});

router.post('/', chatLimiter, chat);

module.exports = router;
