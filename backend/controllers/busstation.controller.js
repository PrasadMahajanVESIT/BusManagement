const { BusStationStation } = require('../models');

exports.create = async (req, res) => {
  try {
    const station = await BusStation.create(req.body);
    res.status(201).json(station);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.findAll = async (req, res) => {
  try {
    const stations = await BusStation.findAll();
    res.json(stations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.findOne = async (req, res) => {
  try {
    const station = await BusStation.findByPk(req.params.id);
    if (!station) return res.status(404).json({ error: 'BusStation not found' });
    res.json(station);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const [updated] = await BusStation.update(req.body, { where: { bNum: req.params.id }});
    if (!updated) return res.status(404).json({ error: 'BusStation not found' });
    const updatedBusStation = await BusStation.findByPk(req.params.id);
    res.json(updatedBusStation);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const deleted = await BusStation.destroy({ where: { bNum: req.params.id }});
    if (!deleted) return res.status(404).json({ error: 'BusStation not found' });
    res.json({ message: 'BusStation deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
