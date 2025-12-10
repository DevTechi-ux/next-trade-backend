const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const bcrypt = require('bcryptjs');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM('user', 'admin'),
    defaultValue: 'user',
  },

}, {
  hooks: {
    beforeCreate: async (user) => {
      if (user.password) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
      }
    },
    beforeUpdate: async (user) => {
      if (user.changed('password')) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
      }
    },
        afterCreate: async (user, options) => {
          // Import Wallet from the main db object
          const { Wallet } = require('./index');
          if (Wallet) {
            await Wallet.create({ userId: user.id, balance: 0 }, { transaction: options.transaction });
          } else {
            console.error('Wallet model not available during afterCreate hook for User.');
          }
        },  },
  timestamps: true,
});

// Define associations
User.associate = function(models) {
  User.hasOne(models.Wallet, { foreignKey: 'userId', as: 'wallet' });
  User.hasMany(models.Order, { foreignKey: 'userId', as: 'orders' });
  User.hasMany(models.Position, { foreignKey: 'userId', as: 'positions' });
  User.hasMany(models.Transaction, { foreignKey: 'userId', as: 'transactions' });
};


// Instance method to compare passwords
User.prototype.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = User;