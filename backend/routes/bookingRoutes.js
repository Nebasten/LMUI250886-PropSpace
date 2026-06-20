const express = require('express');
const router = express.Router();
const {
  getMyBookings,
  getBookingById,
  createBooking,
  updateBookingStatus,
} = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getMyBookings).post(protect, createBooking);
router.route('/:id').get(protect, getBookingById).put(protect, updateBookingStatus);

module.exports = router;
