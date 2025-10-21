const { Passenger } = require('../models');

exports.create = async (req, res) => {
  try {
    const p = await Passenger.create(req.body);
    res.status(201).json(p);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.findAll = async (req, res) => {
  try {
    const list = await Passenger.findAll();
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.findOne = async (req, res) => {
  try {
    const p = await Passenger.findByPk(req.params.id);
    if (!p) return res.status(404).json({ error: 'Passenger not found' });
    res.json(p);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const [updated] = await Passenger.update(req.body, { where: { pID: req.params.id }});
    if (!updated) return res.status(404).json({ error: 'Passenger not found' });
    const updatedP = await Passenger.findByPk(req.params.id);
    res.json(updatedP);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const deleted = await Passenger.destroy({ where: { pID: req.params.id }});
    if (!deleted) return res.status(404).json({ error: 'Passenger not found' });
    res.json({ message: 'Passenger deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
