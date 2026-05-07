const Booking = require('../models/Booking');

// POST /api/bookings
exports.createBooking = async (req, res, next) => {
  try {
    const { name, phone, email, service, carModel, address, preferredDate, message } = req.body;

    // Basic required-field check (Mongoose also validates, but we give a cleaner error)
    if (!name || !phone || !service) {
      return res.status(400).json({ error: 'Name, phone, and service are required.' });
    }

    const booking = await Booking.create({
      name, phone, email, service, carModel, address, preferredDate, message,
    });

    res.status(201).json({
      success: true,
      message: 'Booking received! We will contact you shortly.',
      bookingId: booking._id,
    });
  } catch (err) {
    // Mongoose validation errors → friendly message
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ error: messages.join(', ') });
    }
    next(err);
  }
};

// GET /api/bookings  (admin use)
exports.getBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json({ success: true, count: bookings.length, data: bookings });
  } catch (err) {
    next(err);
  }
};
