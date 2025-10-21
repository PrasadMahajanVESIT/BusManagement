const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// DB
const sequelize = require('./config/db');
const { City, BusStation, Bus, Driver, Passenger } = require('./models');

// Routes
app.use('/api/cities', require('./routes/city.routes'));
app.use('/api/stations', require('./routes/busstation.routes'));
app.use('/api/buses', require('./routes/bus.routes'));
app.use('/api/drivers', require('./routes/driver.routes'));
app.use('/api/passengers', require('./routes/passenger.routes'));

(async () => {
  try {
    await sequelize.authenticate();
    console.log('DB connected.');
    // Don't use { force: true } in production — will drop tables
    await sequelize.sync(); // creates tables if not present
    app.listen(port, () => console.log(`Server running on port ${port}`));
  } catch (err) {
    console.error('Unable to connect to DB:', err);
  }
})();
