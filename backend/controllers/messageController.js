const Conversation = require('../models/Conversation');
const Message = require('../models/Message');
const User = require('../models/User');
const { createNotification } = require('../utils/notify');


const getConversations = async (req, res, next) => {
  try {
    const conversations = await Conversation.find({ participants: req.user._id })
      .populate('participants', 'username avatar')
      .populate('property', 'title')
      .sort({ lastMessageAt: -1 });

    res.json(conversations);
  } catch (err) {
    next(err);
  }
};


const startConversation = async (req, res, next) => {
  try {
    const { recipientId, propertyId, text } = req.body;

    if (!recipientId || !text) {
      return res.status(400).json({ message: 'recipientId and text are required' });
    }

    if (recipientId === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot message yourself' });
    }

    const recipient = await User.findById(recipientId);
    if (!recipient) {
      return res.status(404).json({ message: 'Recipient not found' });
    }

    let conversation = await Conversation.findOne({
      participants: { $all: [req.user._id, recipientId] },
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [req.user._id, recipientId],
        property: propertyId || undefined,
      });
    }

    const message = await Message.create({
      conversation: conversation._id,
      sender: req.user._id,
      text,
      readBy: [req.user._id],
    });

    conversation.lastMessage = text;
    conversation.lastMessageAt = new Date();
    await conversation.save();

    await createNotification({
      user: recipientId,
      type: 'message',
      title: 'New Message',
      text: `${req.user.username} sent you a message`,
      relatedConversation: conversation._id,
    });

    res.status(201).json({ conversation, message });
  } catch (err) {
    next(err);
  }
};


const getMessages = async (req, res, next) => {
  try {
    const conversation = await Conversation.findById(req.params.id);

    if (!conversation) {
      return res.status(404).json({ message: 'Conversation not found' });
    }

    const isParticipant = conversation.participants.some(
      (p) => p.toString() === req.user._id.toString()
    );
    if (!isParticipant) {
      return res.status(403).json({ message: 'You are not part of this conversation' });
    }

    const messages = await Message.find({ conversation: req.params.id })
      .populate('sender', 'username avatar')
      .sort({ createdAt: 1 });

    res.json(messages);
  } catch (err) {
    next(err);
  }
};


const sendMessage = async (req, res, next) => {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ message: 'Message text is required' });
    }

    const conversation = await Conversation.findById(req.params.id);
    if (!conversation) {
      return res.status(404).json({ message: 'Conversation not found' });
    }

    const isParticipant = conversation.participants.some(
      (p) => p.toString() === req.user._id.toString()
    );
    if (!isParticipant) {
      return res.status(403).json({ message: 'You are not part of this conversation' });
    }

    const message = await Message.create({
      conversation: conversation._id,
      sender: req.user._id,
      text,
      readBy: [req.user._id],
    });

    conversation.lastMessage = text;
    conversation.lastMessageAt = new Date();
    await conversation.save();

    const otherParticipants = conversation.participants.filter(
      (p) => p.toString() !== req.user._id.toString()
    );
    for (const participantId of otherParticipants) {
      await createNotification({
        user: participantId,
        type: 'message',
        title: 'New Message',
        text: `${req.user.username} sent you a message`,
        relatedConversation: conversation._id,
      });
    }

    const populatedMessage = await message.populate('sender', 'username avatar');

    res.status(201).json(populatedMessage);
  } catch (err) {
    next(err);
  }
};

module.exports = { getConversations, startConversation, getMessages, sendMessage };
