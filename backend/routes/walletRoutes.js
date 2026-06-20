const express = require('express');
const router = express.Router();
const { getWallet, topUp, withdraw } = require('../controllers/walletController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getWallet);
router.post('/top-up', protect, topUp);
router.post('/withdraw', protect, withdraw);

module.exports = router;
