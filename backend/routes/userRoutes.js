const express = require('express');
const router = express.Router();
const {
  registerUser,
  authUser,
  getUserProfile,
  requestDeposit,
  requestWithdrawal,
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

// Public routes
router.post('/register', registerUser);
router.post('/login', authUser);

// Private routes
router.route('/profile').get(protect, getUserProfile);
router.route('/wallet/deposit').post(protect, requestDeposit);
router.route('/wallet/withdraw').post(protect, requestWithdrawal);

module.exports = router;
