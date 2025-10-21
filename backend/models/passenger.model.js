const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Passenger', {
    pID: { type: DataTypes.INTEGER, primaryKey: true },
    pName: { type: DataTypes.STRING(50), allowNull: false },
    pAddress: { type: DataTypes.STRING(100) },
    pAge: { type: DataTypes.INTEGER },
    pAadhaar: { type: DataTypes.STRING(12), unique: true },
    pSrc: { type: DataTypes.STRING(50) },
    pDest: { type: DataTypes.STRING(50) },
    pSeatNum: { type: DataTypes.INTEGER },
    pPhone: { type: DataTypes.STRING(15) },
    bNum: { type: DataTypes.INTEGER }
  }, {
    tableName: 'Passenger',
    timestamps: false
  });
};
