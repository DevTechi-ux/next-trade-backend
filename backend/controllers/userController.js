const { User, Transaction, Order, Position, Instrument, Wallet } = require('../models');
const generateToken = require('../utils/generateToken.js');

// @desc    Register a new user
// @route   POST /api/users/register
// @access  Public
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userExists = await User.findOne({ where: { email } });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      name,
      email,
      password,
    });

    if (user) {
      res.status(201).json({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user.id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Auth user & get token
// @route   POST /api/users/login
// @access  Public
const authUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ where: { email } });

    if (user && (await user.matchPassword(password))) {
      res.json({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user.id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password'] },
      include: [
        {
          model: Transaction,
          as: 'transactions',
        },
        {
          model: Order,
          as: 'orders',
          include: [{ model: Instrument, as: 'instrument' }]
        },
        {
          model: Position,
          as: 'positions',
          include: [{ model: Instrument, as: 'instrument' }]
        },
        {
          model: Wallet,
          as: 'wallet', // Use the alias defined in index.js
          attributes: ['balance'] // Only fetch the balance
        }
      ]
    });

    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Request a deposit
// @route   POST /api/users/wallet/deposit
// @access  Private
const requestDeposit = async (req, res) => {
  const { amount } = req.body;

  if (!amount || amount <= 0) {
    return res.status(400).json({ message: 'Invalid amount' });
  }

  try {
    await Transaction.create({
      userId: req.user.id,
      type: 'deposit',
      amount: parseFloat(amount),
      status: 'pending',
    });
    res.status(201).json({ message: 'Deposit request submitted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Request a withdrawal
// @route   POST /api/users/wallet/withdraw
// @access  Private
const requestWithdrawal = async (req, res) => {
  const { amount } = req.body;
  const parsedAmount = parseFloat(amount);

  if (!parsedAmount || parsedAmount <= 0) {
    return res.status(400).json({ message: 'Invalid amount' });
  }

  try {
    const userWallet = await Wallet.findOne({ where: { userId: req.user.id } });

    if (!userWallet || userWallet.balance < parsedAmount) {
      return res.status(400).json({ message: 'Insufficient balance' });
    }
    
    await Transaction.create({
      userId: req.user.id,
      type: 'withdrawal',
      amount: parsedAmount,
      status: 'pending',
    });

    res.status(201).json({ message: 'Withdrawal request submitted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { registerUser, authUser, getUserProfile, requestDeposit, requestWithdrawal };