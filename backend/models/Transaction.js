const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Transaction = sequelize.define('Transaction', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  type: {
    type: DataTypes.ENUM('deposit', 'withdrawal'),
    allowNull: false,
  },
  amount: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('pending', 'approved', 'rejected'),
    defaultValue: 'pending',
  },
  // For deposits
  depositImage: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  remark: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  // For withdrawals
  accountName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  accountInformation: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  ifscCode: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  upiId: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  // This can be the external transaction ID from a payment processor
  transactionId: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  timestamps: true,
});

Transaction.associate = function(models) {
  Transaction.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
};

module.exports = Transaction;
