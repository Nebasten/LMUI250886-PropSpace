const Notification = require('../models/Notification');

// small helper so any controller can fire off a notification without
// repeating the same Notification.create({...}) code everywhere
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
    // notifications are "nice to have" - if creating one fails we don't want
    // to break the main request (like sending a message), just log it
    console.error('Failed to create notification:', err.message);
  }
}

module.exports = { createNotification };
