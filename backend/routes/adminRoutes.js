const express = require('express');
const router = express.Router();
const {
  getUsers,
  getPendingTransactions,
  approveTransaction,
  rejectTransaction,
  adminDeposit,
  adminWithdraw,
  getTransactions,
  updateTransactionStatus,
  updateUserScriptPreference,
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

// All routes in this file are protected and for admins only
router.use(protect, admin);

// @route   GET /api/admin/users
// @desc    Get all users
// @access  Private/Admin
router.route('/users').get(getUsers);

// @route   PUT /api/admin/users/:userId/script-preference
// @desc    Update a user's script preference
// @access  Private/Admin
router.route('/users/:userId/script-preference').put(updateUserScriptPreference);

// @route   GET /api/admin/transactions
// @desc    Get all transactions with filtering and pagination
// @access  Private/Admin
router.route('/transactions').get(getTransactions);

// @route   PUT /api/admin/transactions/:status
// @desc    Update transaction status (approve/reject)
// @access  Private/Admin
router.route('/transactions/:status').put(updateTransactionStatus);

// @route   GET /api/admin/transactions/pending
// @desc    Get all pending deposit and withdrawal requests
// @access  Private/Admin
router.route('/transactions/pending').get(getPendingTransactions);

// @route   PUT /api/admin/transactions/approve
// @desc    Approve a deposit or withdrawal (legacy, use /:status instead)
// @access  Private/Admin
router.route('/transactions/approve').put(approveTransaction);

// @route   PUT /api/admin/transactions/reject
// @desc    Reject a deposit or withdrawal (legacy, use /:status instead)
// @access  Private/Admin
router.route('/transactions/reject').put(rejectTransaction);

// @route   POST /api/admin/wallet/deposit
// @desc    Admin directly deposits into a user's wallet
// @access  Private/Admin
router.route('/wallet/deposit').post(adminDeposit);

// @route   POST /api/admin/wallet/withdraw
// @desc    Admin directly withdraws from a user's wallet
// @access  Private/Admin
router.route('/wallet/withdraw').post(adminWithdraw);

module.exports = router;

