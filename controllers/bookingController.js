const Event = require('../models/Event');
const Booking = require('../models/Booking');

exports.createPendingBooking = async (req, res) => {
    const userId = req.user.id; 
    const { eventId, tickets, totalAmount } = req.body; 

    try {
        const event = await Event.findById(eventId);
        if (!event || !event.isPublished) {
            return res.status(404).json({ msg: 'Event not found or not published.' });
        }
        
        const pendingBooking = new Booking({
            user: userId,
            event: eventId,
            tickets: tickets,
            totalAmount: totalAmount, 
            paymentStatus: 'pending', 
            stripeSessionId: `PENDING_${Date.now()}_${userId}`, 
        });

        await pendingBooking.save();

        res.status(201).json({ 
            msg: "Booking created successfully. Payment is pending.",
            bookingId: pendingBooking._id,
            status: pendingBooking.paymentStatus
        });

    } catch (err) {
        console.error('Error creating pending booking:', err.message);
        res.status(500).send('Could not create booking record.');
    }
};

exports.getUserBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user.id })
            .populate('event', 'title date location'); 
            
        res.json(bookings);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error retrieving bookings');
    }
};