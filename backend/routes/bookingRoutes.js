const express  = require('express');
const router   = express.Router();
const { createBooking, getBookings } = require('../controllers/bookingController');

router.post('/',   createBooking);  // Public – submit a booking
router.get('/',    getBookings);    // Admin – list all bookings

module.exports = router;
