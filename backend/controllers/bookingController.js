const Booking = require('../models/Booking');
const Property = require('../models/Property');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const { createNotification } = require('../utils/notify');




const getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ guest: req.user._id })
      .populate('property', 'title city country images')
      .populate('host', 'username')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (err) {
    next(err);
  }
};




const getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('property', 'title city country images')
      .populate('host', 'username phone')
      .populate('guest', 'username phone');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    
    const isGuest = booking.guest._id.toString() === req.user._id.toString();
    const isHost = booking.host._id.toString() === req.user._id.toString();
    if (!isGuest && !isHost) {
      return res.status(403).json({ message: 'Not allowed to view this booking' });
    }

    res.json(booking);
  } catch (err) {
    next(err);
  }
};




const createBooking = async (req, res, next) => {
  try {
    const { propertyId, date, guests, amount, paymentMethod } = req.body;

    if (!propertyId || !date || !amount) {
      return res.status(400).json({ message: 'propertyId, date and amount are required' });
    }

    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    if (property.owner.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot book your own property' });
    }

    const method = paymentMethod || 'Wallet';

    
    if (method === 'Wallet') {
      const user = await User.findById(req.user._id);
      if (user.walletBalance < amount) {
        return res.status(400).json({ message: 'Insufficient wallet balance' });
      }
      user.walletBalance -= Number(amount);
      await user.save();

      await Transaction.create({
        user: req.user._id,
        type: 'booking_payment',
        amount: -Number(amount),
        description: `Booking payment for ${property.title}`,
      });
    }

    const booking = await Booking.create({
      property: propertyId,
      guest: req.user._id,
      host: property.owner,
      date,
      guests: guests || 1,
      amount,
      paymentMethod: method,
      status: 'Pending',
    });

    
    if (method === 'Wallet') {
      await Transaction.findOneAndUpdate(
        { user: req.user._id, type: 'booking_payment', relatedBooking: { $exists: false } },
        { relatedBooking: booking._id },
        { sort: { createdAt: -1 } }
      );
    }

    await createNotification({
      user: property.owner,
      type: 'system',
      title: 'Booking Request',
      text: `${req.user.username} requested to book "${property.title}"`,
      relatedProperty: property._id,
    });

    res.status(201).json(booking);
  } catch (err) {
    next(err);
  }
};




const updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Please provide a valid status' });
    }

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    const isGuest = booking.guest.toString() === req.user._id.toString();
    const isHost = booking.host.toString() === req.user._id.toString();

    if (!isGuest && !isHost) {
      return res.status(403).json({ message: 'Not allowed to update this booking' });
    }

    
    if (status === 'Cancelled' && booking.status !== 'Cancelled' && booking.paymentMethod === 'Wallet') {
      const guestUser = await User.findById(booking.guest);
      guestUser.walletBalance += booking.amount;
      await guestUser.save();

      await Transaction.create({
        user: booking.guest,
        type: 'refund',
        amount: booking.amount,
        description: 'Refund for cancelled booking',
        relatedBooking: booking._id,
      });
    }

    booking.status = status;
    await booking.save();

    res.json(booking);
  } catch (err) {
    next(err);
  }
};

module.exports = { getMyBookings, getBookingById, createBooking, updateBookingStatus };
