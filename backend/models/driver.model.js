const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Driver', {
    dID: { type: DataTypes.INTEGER, primaryKey: true },
    dName: { type: DataTypes.STRING(50), allowNull: false },
    dAge: { type: DataTypes.INTEGER },
    dPhnNum: { type: DataTypes.STRING(15) },
    dAadhaar: { type: DataTypes.STRING(12), unique: true },
    bNum: { type: DataTypes.INTEGER, unique: true }
  }, {
    tableName: 'Driver',
    timestamps: false
  });
};
