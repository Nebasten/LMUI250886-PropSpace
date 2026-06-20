const express = require('express');
const router = express.Router();
const {
  getConversations,
  startConversation,
  getMessages,
  sendMessage,
} = require('../controllers/messageController');
const { protect } = require('../middleware/authMiddleware');

// all messaging routes require login
router.get('/conversations', protect, getConversations);
router.post('/conversations', protect, startConversation);
router.get('/conversations/:id', protect, getMessages);
router.post('/conversations/:id', protect, sendMessage);

module.exports = router;
