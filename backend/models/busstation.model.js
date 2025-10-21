const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('BusStation', {
    bsNum: { type: DataTypes.INTEGER, primaryKey: true },
    bsName: { type: DataTypes.STRING(50), allowNull: false },
    bsLoc: { type: DataTypes.STRING(100) },
    bsNoOfBuses: { type: DataTypes.INTEGER },
    cID: { type: DataTypes.INTEGER }
  }, {
    tableName: 'BusStation',
    timestamps: false
  });
};
