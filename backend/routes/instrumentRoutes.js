const express = require('express');
const router = express.Router();
const instrumentController = require('../controllers/instrumentController');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/instruments/search/:query
// @desc    Search for instruments
// @access  Private
router.get(
    '/search/:query',
    protect,
    instrumentController.searchInstruments
);

// @route   GET /api/instruments/marketwatch/:tab?limit=100
// @desc    Get instruments for marketwatch tab (limited)
// @access  Private
router.get(
  '/marketwatch/:tab',
  protect,
  instrumentController.getMarketWatchInstruments
);

// @route   GET /api/instruments/:exchange
// @desc    Get instruments by exchange
// @access  Private
router.get(
  '/:exchange',
  protect,
  instrumentController.getInstrumentsByExchange
);

module.exports = router;
