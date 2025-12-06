// client/src/pages/EditEvent.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const EditEvent = () => {
    const { id } = useParams(); // Get the event ID from the URL
    const navigate = useNavigate();
    const { authState } = useAuth();
    
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        isPublished: true,
    });
    const [ticketTypes, setTicketTypes] = useState([]);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true);

    // Fetch existing event data
    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const res = await api.get(`/events/${id}`);
                const event = res.data;
                
                // Format date for input field (YYYY-MM-DDThh:mm)
                const dateObj = new Date(event.date);
                const formattedDate = dateObj.toISOString().slice(0, 16);

                setFormData({
                    title: event.title,
                    description: event.description,
                    date: formattedDate,
                    location: event.location,
                    isPublished: event.isPublished
                });
                setTicketTypes(event.ticketTypes);
                setLoading(false);
            } catch (err) {
                setMessage('Error fetching event data');
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleTicketChange = (index, e) => {
        const newTickets = ticketTypes.map((ticket, i) => {
            if (index === i) {
                return { 
                    ...ticket, 
                    [e.target.name]: e.target.name === 'name' ? e.target.value : Number(e.target.value) 
                };
            }
            return ticket;
        });
        setTicketTypes(newTickets);
    };

    const addTicketType = () => {
        setTicketTypes([...ticketTypes, { name: '', price: 0, totalQuantity: 0 }]);
    };

    const removeTicketType = (index) => {
        setTicketTypes(ticketTypes.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        const eventData = {
            ...formData,
            ticketTypes: ticketTypes.filter(t => t.name && t.totalQuantity > 0),
        };
        
        try {
            // PUT Request to Update
            await api.put(`/events/${id}`, eventData);
            setMessage('Event updated successfully! Redirecting...');
            setTimeout(() => {
                navigate('/my-events'); // Redirect back to My Events dashboard
            }, 1500);
        } catch (err) {
            const errMsg = err.response?.data?.msg || 'Failed to update event.';
            setMessage(`Error: ${errMsg}`);
        }
    };

    if (loading) return <h2>Loading...</h2>;

    return (
        <div className="form-container" style={{maxWidth: '800px'}}>
            <h2>Edit Event</h2>
            {message && <p className={message.includes('Success') ? 'message-success' : 'message-error'}>{message}</p>}
            
            <form onSubmit={handleSubmit} className="form-group">
                <input type="text" placeholder="Event Title" name="title" value={formData.title} onChange={handleChange} required className="form-input" />
                <textarea placeholder="Description" name="description" value={formData.description} onChange={handleChange} required className="form-input" style={{minHeight: '100px'}} />
                <input type="datetime-local" placeholder="Date and Time" name="date" value={formData.date} onChange={handleChange} required className="form-input" />
                <input type="text" placeholder="Location" name="location" value={formData.location} onChange={handleChange} required className="form-input" />

                <h3 style={{margin: '10px 0'}}>Ticket Types</h3>
                {ticketTypes.map((ticket, index) => (
                    <div key={index} className="card-ticket-row" style={{gap: '10px', border: '1px solid #eee', padding: '10px', borderRadius: '4px'}}>
                        <input type="text" placeholder="Ticket Name" name="name" value={ticket.name} onChange={(e) => handleTicketChange(index, e)} required className="form-input" style={{flex: 2}} />
                        <input type="number" placeholder="Price (₹)" name="price" value={ticket.price} onChange={(e) => handleTicketChange(index, e)} required min="0" className="form-input" style={{flex: 1}} />
                        <input type="number" placeholder="Quantity" name="totalQuantity" value={ticket.totalQuantity} onChange={(e) => handleTicketChange(index, e)} required min="1" className="form-input" style={{flex: 1}} />
                        <button type="button" onClick={() => removeTicketType(index)} style={{padding: '5px 10px', backgroundColor: '#d9534f', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'}}>Remove</button>
                    </div>
                ))}
                
                <button type="button" onClick={addTicketType} style={{padding: '10px', backgroundColor: '#5cb85c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'}}>+ Add Ticket Type</button>

                <button type="submit" className="form-btn-submit" style={{marginTop: '20px'}}>Update Event</button>
            </form>
        </div>
    );
};

export default EditEvent;