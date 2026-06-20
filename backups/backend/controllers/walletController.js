const Transaction = require('../models/Transaction');
const User = require('../models/User');

// @desc    Get wallet balance + recent transactions
// @route   GET /api/wallet
// @access  Private
const getWallet = async (req, res, next) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({
      balance: req.user.walletBalance,
      transactions,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Top up the wallet
// @route   POST /api/wallet/top-up
// @access  Private
const topUp = async (req, res, next) => {
  try {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Please provide a valid top up amount' });
    }

    const user = await User.findById(req.user._id);
    user.walletBalance += Number(amount);
    await user.save();

    const transaction = await Transaction.create({
      user: req.user._id,
      type: 'top_up',
      amount: Number(amount),
      description: 'Wallet top up',
    });

    res.status(201).json({ balance: user.walletBalance, transaction });
  } catch (err) {
    next(err);
  }
};

// @desc    Withdraw from the wallet
// @route   POST /api/wallet/withdraw
// @access  Private
const withdraw = async (req, res, next) => {
  try {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Please provide a valid withdrawal amount' });
    }

    const user = await User.findById(req.user._id);

    if (user.walletBalance < amount) {
      return res.status(400).json({ message: 'Insufficient wallet balance' });
    }

    user.walletBalance -= Number(amount);
    await user.save();

    const transaction = await Transaction.create({
      user: req.user._id,
      type: 'withdrawal',
      amount: -Number(amount),
      description: 'Wallet withdrawal',
    });

    res.status(201).json({ balance: user.walletBalance, transaction });
  } catch (err) {
    next(err);
  }
};

module.exports = { getWallet, topUp, withdraw };
