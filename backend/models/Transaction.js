const mongoose = require('mongoose');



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
