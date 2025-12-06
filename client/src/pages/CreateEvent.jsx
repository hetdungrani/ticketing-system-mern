import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const CreateEvent = () => {
    const navigate = useNavigate();
    const { authState } = useAuth();
    
    // Redirect if not authenticated or not an organizer
    if (!authState.isAuthenticated || authState.role !== 'organizer') {
        setTimeout(() => navigate('/login'), 50); // Small delay to avoid render flash
        return <h2 className="message-error">Access Denied. Organizer login required.</h2>;
    }

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        isPublished: true,
    });
    const [ticketTypes, setTicketTypes] = useState([{ name: '', price: 0, totalQuantity: 0 }]);
    const [message, setMessage] = useState('');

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
            await api.post('/events', eventData);
            
            setMessage('Event created successfully! Redirecting...');
            
            setTimeout(() => {
                navigate('/');
            }, 1500);

        } catch (err) {
            const errMsg = err.response?.data?.msg || 'Failed to create event. Server error.';
            setMessage(`Error: ${errMsg}`);
        }
    };

    return (
        <div className="form-container" style={{maxWidth: '800px'}}>
            <h2>Create New Event</h2>
            {message && (
                <p className={message.includes('Success') ? 'message-success' : 'message-error'}>
                    {message}
                </p>
            )}
            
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

                <button type="submit" className="form-btn-submit" style={{backgroundColor: '#337ab7', marginTop: '20px'}}>Create Event</button>
            </form>
        </div>
    );
};

export default CreateEvent;