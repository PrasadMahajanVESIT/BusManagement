const express = require('express');
const router = express.Router();
const busController = require('../controllers/bus.controller');

router.post('/', busController.create);         // create
router.get('/', busController.findAll);         // list
router.get('/:id', busController.findOne);      // read one
router.put('/:id', busController.update);       // update
router.delete('/:id', busController.delete);    // delete

module.exports = router;
