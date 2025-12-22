const express = require('express');
const router = express.Router();
const instrumentController = require('../controllers/instrumentController');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/instruments/:exchange
// @desc    Get instruments by exchange
// @access  Private
router.get(
  '/:exchange',
  protect,
  instrumentController.getInstrumentsByExchange
);

module.exports = router;

