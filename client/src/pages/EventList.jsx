import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const EventList = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [bookingMessage, setBookingMessage] = useState('');
    const { authState } = useAuth();
    const navigate = useNavigate();
    
    const [quantities, setQuantities] = useState({});

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await api.get('/events');
                setEvents(response.data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch events from the server.');
                setLoading(false);
                console.error(err);
            }
        };

        fetchEvents();
    }, []); 

    const handleQuantityChange = (eventId, ticketName, value) => {
        const quantity = Math.max(0, parseInt(value) || 0);

        setQuantities(prev => ({
            ...prev,
            [eventId]: {
                ...(prev[eventId] || {}),
                [ticketName]: quantity,
            }
        }));
    };

    const handleBook = async (event) => {
        if (!authState.isAuthenticated) {
            setBookingMessage({ type: 'error', text: 'Please log in to book tickets.' });
            navigate('/login'); 
            return;
        }

        const selectedTickets = quantities[event._id] || {};
        
        const ticketsToBook = Object.entries(selectedTickets)
            .filter(([name, quantity]) => quantity > 0)
            .map(([name, quantity]) => {
                const eventTicket = event.ticketTypes.find(t => t.name === name);
                return {
                    ticketTypeName: name,
                    quantity,
                    price: eventTicket.price,
                };
            });

        if (ticketsToBook.length === 0) {
            setBookingMessage({ type: 'error', text: 'Please select at least one ticket.' });
            return;
        }

        const totalAmount = ticketsToBook.reduce((sum, ticket) => sum + (ticket.price * ticket.quantity), 0);
        
        const bookingData = {
            eventId: event._id,
            tickets: ticketsToBook,
            totalAmount: totalAmount,
        };

        try {
            await api.post('/bookings/book', bookingData);
            setBookingMessage({ type: 'success', text: `Booking initiated for ${event.title}. Check My Bookings page for status.` });
            setQuantities({}); 

        } catch (err) {
            const errMsg = err.response?.data?.msg || 'Booking failed. Server error or insufficient stock.';
            setBookingMessage({ type: 'error', text: errMsg });
        }

        setTimeout(() => setBookingMessage(''), 5000);
    };

    if (loading) return <h2>Loading Events...</h2>;
    if (error) return <h2 className="message-error" style={{margin: '20px auto'}}>{error}</h2>;
    if (events.length === 0) return <h2>No published events available at the moment.</h2>;

    return (
        <div className="event-list">
            <h1>Current Available Events</h1>
            {bookingMessage && (
                <p className={bookingMessage.type === 'success' ? 'message-success' : 'message-error'}>
                    {bookingMessage.text}
                </p>
            )}
            
            {events.map(event => (
                <div key={event._id} className="card">
                    <h2>{event.title}</h2>
                    <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
                    <p><strong>Location:</strong> {event.location}</p>
                    
                    <p>
                        <strong>Organizer:</strong> {event.organizer?.name || 'N/A'} ({event.organizer?.email || 'N/A'})
                    </p>

                    <div className="card-ticket-section">
                        <h3>Tickets:</h3>
                        {event.ticketTypes.map(ticket => (
                            <div key={ticket.name} className="card-ticket-row">
                                <span>{ticket.name} (₹{ticket.price})</span>
                                <input
                                    type="number"
                                    min="0"
                                    max={ticket.totalQuantity - ticket.soldQuantity}
                                    value={quantities[event._id]?.[ticket.name] || 0}
                                    onChange={(e) => handleQuantityChange(event._id, ticket.name, e.target.value)}
                                    className="card-quantity-input"
                                />
                                <span className="card-stock">({ticket.totalQuantity - ticket.soldQuantity} available)</span>
                            </div>
                        ))}
                    </div>

                    <button 
                        onClick={() => handleBook(event)} 
                        className="card-book-btn"
                    >
                        {authState.isAuthenticated ? 'Book Tickets' : 'Login to Book'}
                    </button>
                </div>
            ))}
        </div>
    );
};

export default EventList;