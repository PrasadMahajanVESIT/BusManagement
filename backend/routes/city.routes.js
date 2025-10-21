const express = require('express');
const router = express.Router();
const cityController = require('../controllers/city.controller');

router.post('/', cityController.create);
router.get('/', cityController.findAll);
router.get('/:id', cityController.findOne);
router.put('/:id', cityController.update);
router.delete('/:id', cityController.delete);

module.exports = router;