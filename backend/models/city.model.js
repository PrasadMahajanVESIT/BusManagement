const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('City', {
    cID: { type: DataTypes.INTEGER, primaryKey: true },
    cName: { type: DataTypes.STRING(50), allowNull: false },
    cLoc: { type: DataTypes.STRING(100) },
    cPinCode: { type: DataTypes.STRING(10), unique: true, allowNull: false },
    cNoOfStns: { type: DataTypes.INTEGER }
  }, {
    tableName: 'City',
    timestamps: false
  });
};
