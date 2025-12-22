const { User, Transaction, sequelize, Wallet, UserScriptPreference } = require('../models');
const { Op } = require('sequelize');

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;

  try {
    const { count, rows } = await User.findAndCountAll({
      attributes: { exclude: ['password'] },
      include: [{
        model: Wallet,
        as: 'wallet',
        attributes: ['balance']
      }],
      limit: limit,
      offset: offset,
      order: [['createdAt', 'DESC']] // Order by creation date, newest first
    });

    const users = rows.map(user => {
      const { wallet, ...userData } = user.get({ plain: true });
      return {
        ...userData,
        balance: wallet ? wallet.balance : '0.00'
      };
    });

    res.json({
      users: users,
      currentPage: page,
      totalPages: Math.ceil(count / limit),
      totalUsers: count,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all pending deposit and withdrawal requests
// @route   GET /api/admin/transactions/pending
// @access  Private/Admin
const getPendingTransactions = async (req, res) => {
  try {
    const pendingTransactions = await Transaction.findAll({
      where: { status: 'pending' },
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'name', 'email'],
      }],
      order: [['createdAt', 'ASC']],
    });
    res.json(pendingTransactions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Approve a deposit or withdrawal
// @route   PUT /api/admin/transactions/approve
// @access  Private/Admin
const approveTransaction = async (req, res) => {
  const { transactionId } = req.body;

  if (!transactionId) {
    return res.status(400).json({ message: 'Transaction ID is required' });
  }

  try {
    const result = await sequelize.transaction(async (t) => {
      const transaction = await Transaction.findByPk(transactionId, { transaction: t, lock: t.LOCK.UPDATE });

      if (!transaction || transaction.status !== 'pending') {
        throw new Error('Pending transaction not found or already processed.');
      }

      let userWallet = await Wallet.findOne({ where: { userId: transaction.userId }, transaction: t, lock: t.LOCK.UPDATE });
      if (!userWallet) {
        userWallet = await Wallet.create({ userId: transaction.userId, balance: 0 }, { transaction: t });
      }

      if (transaction.type === 'deposit') {
        userWallet.balance = parseFloat(userWallet.balance) + parseFloat(transaction.amount);
      } else { // withdrawal
        if (parseFloat(userWallet.balance) < parseFloat(transaction.amount)) {
          throw new Error('Insufficient balance to approve withdrawal.');
        }
        userWallet.balance = parseFloat(userWallet.balance) - parseFloat(transaction.amount);
      }
      
      transaction.status = 'approved';

      await userWallet.save({ transaction: t });
      await transaction.save({ transaction: t });

      const updatedUser = await User.findByPk(transaction.userId, {
        include: [{
          model: Wallet,
          as: 'wallet',
          attributes: ['balance']
        }],
        transaction: t
      });

      return updatedUser;
    });

    res.json(result);

  } catch (error) {
    console.error(error);
    // Distinguish between business logic errors and server errors
    res.status(error.message.includes('Insufficient balance') || error.message.includes('not found') ? 400 : 500).json({ message: error.message });
  }
};

// @desc    Reject a deposit or withdrawal
// @route   PUT /api/admin/transactions/reject
// @access  Private/Admin
const rejectTransaction = async (req, res) => {
  const { transactionId } = req.body;

  if (!transactionId) {
    return res.status(400).json({ message: 'Transaction ID is required' });
  }

  try {
    const transaction = await Transaction.findByPk(transactionId);

    if (!transaction || transaction.status !== 'pending') {
      return res.status(404).json({ message: 'Pending transaction not found or already processed' });
    }

    transaction.status = 'rejected';
    await transaction.save();

    res.json({ message: 'Transaction rejected successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Admin directly deposits into a user's wallet
// @route   POST /api/admin/wallet/deposit
// @access  Private/Admin
const adminDeposit = async (req, res) => {
  const { userId, amount } = req.body;
  const parsedAmount = parseFloat(amount);

  if (!userId || !parsedAmount || parsedAmount <= 0) {
    return res.status(400).json({ message: 'User ID and a valid positive amount are required' });
  }

  try {
    const result = await sequelize.transaction(async (t) => {
      const userWallet = await Wallet.findOne({ where: { userId }, transaction: t, lock: t.LOCK.UPDATE });
      if (!userWallet) {
        throw new Error('User wallet not found.');
      }

      userWallet.balance = parseFloat(userWallet.balance) + parsedAmount;
      await userWallet.save({ transaction: t });

      await Transaction.create({
        userId,
        type: 'deposit',
        amount: parsedAmount,
        status: 'approved', // Directly approved by admin
      }, { transaction: t });

      return { message: `Admin deposited ${parsedAmount} into user ${userId}'s wallet. New balance: ${userWallet.balance}` };
    });
    res.status(200).json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Admin directly withdraws from a user's wallet
// @route   POST /api/admin/wallet/withdraw
// @access  Private/Admin
const adminWithdraw = async (req, res) => {
  const { userId, amount } = req.body;
  const parsedAmount = parseFloat(amount);

  if (!userId || !parsedAmount || parsedAmount <= 0) {
    return res.status(400).json({ message: 'User ID and a valid positive amount are required' });
  }

  try {
    const result = await sequelize.transaction(async (t) => {
      const userWallet = await Wallet.findOne({ where: { userId }, transaction: t, lock: t.LOCK.UPDATE });
      if (!userWallet) {
        throw new Error('User wallet not found.');
      }

      if (parseFloat(userWallet.balance) < parsedAmount) {
        throw new Error('Insufficient balance in user wallet for this withdrawal.');
      }

      userWallet.balance = parseFloat(userWallet.balance) - parsedAmount;
      await userWallet.save({ transaction: t });

      await Transaction.create({
        userId,
        type: 'withdrawal',
        amount: parsedAmount,
        status: 'approved', // Directly approved by admin
      }, { transaction: t });

      return { message: `Admin withdrew ${parsedAmount} from user ${userId}'s wallet. New balance: ${userWallet.balance}` };
    });
    res.status(200).json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all transactions with pagination and filtering
// @route   GET /api/admin/transactions
// @access  Private/Admin
const getTransactions = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const { type, status } = req.query;
    
    const whereClause = {};
    if (type) whereClause.type = type;
    if (status) whereClause.status = status;

    const { count, rows } = await Transaction.findAndCountAll({
      where: whereClause,
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'name', 'email']
      }],
      order: [['createdAt', 'DESC']],
      limit: limit,
      offset: offset
    });

    res.json({
      transactions: rows,
      total: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page
    });
  } catch (error) {
    console.error('Error fetching transactions:', error);
    res.status(500).json({ message: 'Error fetching transactions', error: error.message });
  }
};

// @desc    Update transaction status
// @route   PUT /api/admin/transactions/:status
// @access  Private/Admin
const updateTransactionStatus = async (req, res) => {
  const { transactionId } = req.body;
  const { status } = req.params;

  if (!['approve', 'reject'].includes(status)) {
    return res.status(400).json({ message: 'Invalid status' });
  }

  try {
    const updatedTxn = await sequelize.transaction(async (t) => {
      const txn = await Transaction.findOne({
        where: { id: transactionId },
        include: [{
          model: User,
          as: 'user',
          include: [{
            model: Wallet,
            as: 'wallet'
          }]
        }],
        transaction: t
      });

      if (!txn) {
        throw new Error('Transaction not found');
      }

      if (txn.status !== 'pending') {
        throw new Error('Transaction has already been processed');
      }

      txn.status = status === 'approve' ? 'approved' : 'rejected';
      txn.updatedAt = new Date();
      await txn.save({ transaction: t });

      if (status === 'approve') {
        let userWallet = txn.user.wallet;
        if (!userWallet) {
            userWallet = await Wallet.create({ userId: txn.userId, balance: 0 }, { transaction: t });
        }
        if (txn.type === 'deposit') {
          userWallet.balance = parseFloat(userWallet.balance) + parseFloat(txn.amount);
        } else if (txn.type === 'withdrawal') {
          if (parseFloat(userWallet.balance) < parseFloat(txn.amount)) {
            throw new Error('Insufficient balance');
          }
          userWallet.balance = parseFloat(userWallet.balance) - parseFloat(txn.amount);
        }
        await userWallet.save({ transaction: t });
      }
      return txn;
    });

    const result = await Transaction.findByPk(updatedTxn.id, {
        include: [{
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email']
        }]
      });

    res.json(result);

  } catch (error) {
    console.error('Error updating transaction status:', error);
    res.status(400).json({ message: error.message || 'Error updating transaction status' });
  }
};

const updateUserScriptPreference = async (req, res) => {
  const { userId } = req.params;
  const { exchange, symbols } = req.body;

  if (!exchange || !symbols) {
    return res.status(400).json({ message: 'Exchange and symbols are required' });
  }

  try {
    const [preference, created] = await UserScriptPreference.upsert({
      userId,
      exchange,
      symbols,
    });

    res.json(preference);
  } catch (error) {
    console.error('Failed to update user script preference:', error);
    res.status(500).json({ message: 'Failed to update user script preference' });
  }
};

module.exports = {
  getUsers,
  getPendingTransactions,
  approveTransaction,
  rejectTransaction,
  adminDeposit,
  adminWithdraw,
  getTransactions,
  updateTransactionStatus,
  updateUserScriptPreference,
};