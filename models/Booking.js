const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true,
    },
    stripeSessionId: {
        type: String,
        required: true,
        unique: true,
    },
    tickets: [
        {
            ticketTypeName: String,
            quantity: {
                type: Number,
                required: true,
                min: 1
            },
            price: Number,
        }
    ],
    totalAmount: {
        type: Number,
        required: true
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'paid', 'failed'],
        default: 'pending',
    },
    ticketCode: {
        type: String,
        unique: true,
        sparse: true 
    }
}, {
    timestamps: true 
});

module.exports = mongoose.model('Booking', bookingSchema);