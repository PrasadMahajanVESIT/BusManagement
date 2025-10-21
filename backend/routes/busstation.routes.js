const express = require('express');
const router = express.Router();
const busstationController = require('../controllers/busstation.controller');

router.post('/', busstationController.create);
router.get('/', busstationController.findAll);
router.get('/:id', busstationController.findOne);
router.put('/:id', busstationController.update);
router.delete('/:id', busstationController.delete);

module.exports = router ;

