const db = require('../models');

// @desc    Place a binary order
// @route   POST /api/orders/binary
// @access  Private
const placeBinaryOrder = async (req, res) => {
  try {
    const { instrumentToken, amount, direction, duration } = req.body;
    const userId = req.user.id;

    if (!instrumentToken || !amount || !direction || !duration) {
      res.status(400);
      throw new Error('Please provide all required order details');
    }

    const wallet = await db.Wallet.findOne({ where: { userId } });

    if (!wallet || wallet.balance < amount) {
      res.status(400);
      throw new Error('Insufficient funds');
    }

    // For simplicity, we'll just record the transaction.
    // A real implementation would involve a more complex order matching and execution system.

    const transaction = await db.sequelize.transaction();

    try {
      // 1. Create the order
      const order = await db.Order.create({
        userId,
        instrumentToken,
        orderType: 'BINARY',
        transactionType: direction, // 'UP' or 'DOWN'
        quantity: 1, // Or based on amount
        price: amount,
        status: 'EXECUTED', // Simplified
      }, { transaction });

      // 2. Debit the wallet
      wallet.balance -= parseFloat(amount);
      await wallet.save({ transaction });

      // 3. Create a transaction record
      await db.Transaction.create({
        userId,
        orderId: order.id,
        transactionType: 'DEBIT',
        amount,
        description: `Binary trade ${direction} on ${instrumentToken}`,
      }, { transaction });

      await transaction.commit();

      res.status(201).json(order);

    } catch (error) {
      await transaction.rollback();
      res.status(500);
      throw new Error('Failed to place binary order');
    }
  } catch (error) {
    res.status(res.statusCode || 500).json({ message: error.message });
  }
};

module.exports = {
  placeBinaryOrder,
};
