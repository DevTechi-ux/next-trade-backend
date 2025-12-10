const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Wallet = sequelize.define('Wallet', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  userId: { 
    type: DataTypes.INTEGER, 
    allowNull: false, 
    unique: true 
  },
  balance: { 
    type: DataTypes.DECIMAL(20, 2), 
    defaultValue: 0 
  },
}, {
  timestamps: true,
});

Wallet.associate = function(models) {
  Wallet.belongsTo(models.User, { 
    foreignKey: 'userId',
    as: 'user'
  });
};

module.exports = Wallet;
