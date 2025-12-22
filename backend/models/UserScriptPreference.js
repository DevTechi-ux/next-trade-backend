const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const UserScriptPreference = sequelize.define('UserScriptPreference', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Users', // table name
      key: 'id',
    },
    unique: true, // Each user has only one preference record
  },
  exchange: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  symbols: {
    type: DataTypes.JSON,
    allowNull: false,
  },
}, {
  timestamps: true,
});

UserScriptPreference.associate = function(models) {
  UserScriptPreference.belongsTo(models.User, {
    foreignKey: 'userId',
    onDelete: 'CASCADE',
  });
};

module.exports = UserScriptPreference;

