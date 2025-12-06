const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');
const { protect } = require('../middleware/auth'); 

router.post('/', protect, eventController.createEvent);

router.get('/', eventController.getAllEvents); 

module.exports = router;