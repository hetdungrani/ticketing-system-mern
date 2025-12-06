const Event = require('../models/Event');

exports.createEvent = async (req, res) => {
    if (req.user.role !== 'organizer' && req.user.role !== 'admin') {
        return res.status(403).json({ msg: 'Access denied. Must be an organizer or admin.' });
    }

    const eventData = {
        ...req.body,
        organizer: req.user.id 
    };

    try {
        const newEvent = new Event(eventData);
        await newEvent.save();
        res.status(201).json(newEvent);

    } catch (err) {
        console.error(err.message);
        res.status(400).send('Invalid event data or missing required fields.'); 
    }
};

exports.getAllEvents = async (req, res) => {
    try {
        const events = await Event.find({ isPublished: true }).sort({ date: 1 })
            .populate('organizer', 'name email'); 
            
        res.json(events);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
