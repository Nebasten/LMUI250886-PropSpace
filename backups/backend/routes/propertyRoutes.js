const express = require('express');
const router = express.Router();
const {
  getProperties,
  getPropertyById,
  getMyListings,
  createProperty,
  updateProperty,
  deleteProperty,
} = require('../controllers/propertyController');
const { protect, optionalAuth } = require('../middleware/authMiddleware');

// NOTE: this specific route has to come before "/:id" or express will
// think "my-listings" is an :id param and try to look it up as one
router.get('/my-listings', protect, getMyListings);

router.route('/').get(getProperties).post(protect, createProperty);

router
  .route('/:id')
  .get(optionalAuth, getPropertyById)
  .put(protect, updateProperty)
  .delete(protect, deleteProperty);

module.exports = router;
