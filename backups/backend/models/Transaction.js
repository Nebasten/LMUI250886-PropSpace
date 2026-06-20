const mongoose = require('mongoose');

// records every wallet transaction so the balance is always provable/auditable
// instead of just being a number we trust blindly
const transactionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: ['top_up', 'withdrawal', 'booking_payment', 'refund'],
      required: true,
    },
    amount: {
      // positive for money coming in (top up, refund), negative for money going out
      type: Number,
      required: true,
    },
    description: {
      type: String,
      default: '',
    },
    relatedBooking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Transaction', transactionSchema);
