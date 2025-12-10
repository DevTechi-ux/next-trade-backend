const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Position = sequelize.define('Position', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  quantity: {
    type: DataTypes.DECIMAL(18, 8),
    allowNull: false,
  },
  averagePrice: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false,
  },
}, {
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ['userId', 'instrumentId'],
    },
  ],
});

Position.associate = function(models) {
  Position.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
  Position.belongsTo(models.Instrument, { foreignKey: 'instrumentId', as: 'instrument' });
};

module.exports = Position;
