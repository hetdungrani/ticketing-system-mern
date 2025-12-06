const mongoose = require('mongoose');

const ticketTypeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    totalQuantity: {
        type: Number,
        required: true,
        min: 0
    },
    soldQuantity: {
        type: Number,
        default: 0,
        min: 0
    }
});

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    organizer: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true
    },
    ticketTypes: [ticketTypeSchema], 
    isPublished: {
        type: Boolean,
        default: false 
    }
}, {
    timestamps: true 
});

module.exports = mongoose.model('Event', eventSchema);