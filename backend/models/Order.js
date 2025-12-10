const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Order = sequelize.define('Order', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  type: {
    type: DataTypes.ENUM('BUY', 'SELL'),
    allowNull: false,
  },
  quantity: {
    type: DataTypes.DECIMAL(18, 8),
    allowNull: false,
  },
  price: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: true, // Null for market orders
  },
  status: {
    type: DataTypes.ENUM('OPEN', 'EXECUTED', 'CANCELLED', 'REJECTED'),
    allowNull: false,
    defaultValue: 'OPEN',
  },
}, {
  timestamps: true,
});

Order.associate = function(models) {
  Order.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
  Order.belongsTo(models.Instrument, { foreignKey: 'instrumentId', as: 'instrument' });
};

module.exports = Order;
