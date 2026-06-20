const Notification = require('../models/Notification');



async function createNotification({ user, type, title, text, relatedProperty, relatedConversation }) {
  try {
    await Notification.create({
      user,
      type,
      title,
      text,
      relatedProperty,
      relatedConversation,
    });
  } catch (err) {
    
    
    console.error('Failed to create notification:', err.message);
  }
}

module.exports = { createNotification };
