const Sequelize = require('sequelize');
const sequelize = require('../config/db');

const City = require('./city.model')(sequelize);
const BusStation = require('./busstation.model')(sequelize);
const Bus = require('./bus.model')(sequelize);
const Driver = require('./driver.model')(sequelize);
const Passenger = require('./passenger.model')(sequelize);

// Associations
City.hasMany(BusStation, { foreignKey: 'cID', onDelete: 'CASCADE' });
BusStation.belongsTo(City, { foreignKey: 'cID' });

BusStation.hasMany(Bus, { foreignKey: 'bsNum', onDelete: 'SET NULL', sourceKey: 'bsNum' });
Bus.belongsTo(BusStation, { foreignKey: 'bsNum', targetKey: 'bsNum' });

City.hasMany(Bus, { foreignKey: 'cID', onDelete: 'SET NULL' });
Bus.belongsTo(City, { foreignKey: 'cID' });

Bus.hasOne(Driver, { foreignKey: 'bNum', sourceKey: 'bNum', onDelete: 'SET NULL' });
Driver.belongsTo(Bus, { foreignKey: 'bNum', targetKey: 'bNum' });

Bus.hasMany(Passenger, { foreignKey: 'bNum', sourceKey: 'bNum', onDelete: 'SET NULL' });
Passenger.belongsTo(Bus, { foreignKey: 'bNum', targetKey: 'bNum' });

module.exports = {
  sequelize,
  City,
  BusStation,
  Bus,
  Driver,
  Passenger
};
