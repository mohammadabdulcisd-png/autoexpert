const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name too long'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      match: [/^[0-9\+\-\s]{7,20}$/, 'Invalid phone number format'],
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Invalid email format'],
    },
    service: {
      type: String,
      required: [true, 'Service is required'],
      enum: [
        'Brake Repair',
        'Oil Change',
        'Engine Diagnostics',
        'Battery Replacement',
        'AC & Cooling',
        'Tire Services',
        'Car Inspection',
        'Other',
      ],
    },
    carModel: {
      type: String,
      trim: true,
      maxlength: [100, 'Car model too long'],
    },
    address: {
      type: String,
      trim: true,
      maxlength: [300, 'Address too long'],
    },
    preferredDate: {
      type: Date,
    },
    message: {
      type: String,
      trim: true,
      maxlength: [500, 'Message too long'],
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'completed', 'cancelled'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
