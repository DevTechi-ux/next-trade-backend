const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Instrument = sequelize.define('Instrument', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  symbol: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  type: {
    type: DataTypes.ENUM('STOCK', 'CRYPTO', 'OPTION', 'BINARY'),
    allowNull: false,
  },
  underlyingSymbol: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  strikePrice: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: true,
  },
  expiryDate: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  optionType: {
    type: DataTypes.ENUM('CALL', 'PUT'),
    allowNull: true,
  },
}, {
  timestamps: true,
});

module.exports = Instrument;
