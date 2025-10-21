const express = require('express');
const router = express.Router();
const passengerController = require('../controllers/passenger.controller');

router.post('/', passengerController.create);
router.get('/', passengerController.findAll);
router.get('/:id', passengerController.findOne);
router.put('/:id', passengerController.update);
router.delete('/:id', passengerController.delete);

module.exports = router;
