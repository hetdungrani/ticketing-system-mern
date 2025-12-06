import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { authState } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!authState.isAuthenticated) {
            navigate('/login');
        }
    }, [authState.isAuthenticated, navigate]);

    useEffect(() => {
        if (authState.isAuthenticated) {
            const fetchBookings = async () => {
                try {
                    const response = await api.get('/bookings/my-bookings');
                    setBookings(response.data);
                    setLoading(false);
                } catch (err) {
                    setError('Failed to fetch your bookings. Please ensure you are logged in.');
                    setLoading(false);
                    console.error(err);
                }
            };
            fetchBookings();
        }
    }, [authState.isAuthenticated]);

    if (!authState.isAuthenticated) return null;
    if (loading) return <h2 style={{margin: '50px auto'}}>Loading your bookings...</h2>;
    if (error) return <h2 className="message-error" style={{margin: '20px auto'}}>{error}</h2>;
    if (bookings.length === 0) return <h2 style={{margin: '50px auto'}}>You have no bookings yet. Time to attend an event!</h2>;

    return (
        <div className="my-bookings">
            <h1>My Bookings</h1>
            {bookings.map(booking => (
                <div key={booking._id} className="card">
                    
                    <h3>{booking.event?.title || 'Event Details Not Found'}</h3>
                    <p>
                        <strong>Date:</strong> 
                        {booking.event?.date ? new Date(booking.event.date).toLocaleString() : 'N/A'}
                    </p>
                    <p><strong>Location:</strong> {booking.event?.location || 'N/A'}</p>
                    
                    <p><strong>Total Paid:</strong> ₹{booking.totalAmount}</p>
                    <p><strong>Status:</strong> 
                        <span className={booking.paymentStatus === 'paid' ? 'status-paid' : 'status-pending'}>
                            {booking.paymentStatus.toUpperCase()}
                        </span>
                    </p>
                    <div className="card-ticket-section">
                        <h4>Tickets Purchased:</h4>
                        {booking.tickets.map((ticket, index) => (
                            <p key={index} style={{marginLeft: '10px', fontSize: '0.95em'}}>
                                {ticket.quantity} x {ticket.ticketTypeName} (₹{ticket.price} each)
                            </p>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MyBookings;