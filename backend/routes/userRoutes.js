const express = require('express');
const router = express.Router();
const {
  registerUser,
  authUser,
  getUserProfile,
  requestDeposit,
  requestWithdrawal,
  getUserScriptPreference,
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { uploadDepositImage } = require('../middleware/uploadMiddleware'); // Import upload middleware

// Public routes
router.post('/register', registerUser);
router.post('/login', authUser);

// Private routes
router.route('/profile').get(protect, getUserProfile);
router.route('/wallet/deposit').post(protect, uploadDepositImage.single('depositImage'), requestDeposit); // Apply upload middleware
router.route('/wallet/withdraw').post(protect, requestWithdrawal);
router.route('/script-preference').get(protect, getUserScriptPreference);

module.exports = router;

