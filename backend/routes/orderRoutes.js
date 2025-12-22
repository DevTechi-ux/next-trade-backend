const express = require('express');
const router = express.Router();
const { placeBinaryOrder } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

router.route('/binary').post(protect, placeBinaryOrder);

module.exports = router;
