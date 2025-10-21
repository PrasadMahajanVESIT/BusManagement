const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Bus', {
    bNum: { type: DataTypes.INTEGER, primaryKey: true },
    bCapacity: { type: DataTypes.INTEGER, allowNull: false },
    bArrTime: { type: DataTypes.TIME },
    bDepTime: { type: DataTypes.TIME },
    bType: { type: DataTypes.STRING(30) },
    bStatus: { type: DataTypes.STRING(20) },
    bsNum: { type: DataTypes.INTEGER },
    cID: { type: DataTypes.INTEGER }
  }, {
    tableName: 'Bus',
    timestamps: false
  });
};
