const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const { protect } = require('../middleware/auth'); 

router.post('/book', protect, bookingController.createPendingBooking);

router.get('/my-bookings', protect, bookingController.getUserBookings);

module.exports = router;