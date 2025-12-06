import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import api from '../services/api';

const Register = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [message, setMessage] = useState('');

    const { name, email, password, confirmPassword } = formData;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setMessage(''); 
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); 
        setMessage('');

        if (password !== confirmPassword) {
            setMessage('Error: Passwords do not match');
            return;
        }

        try {
            await api.post('/auth/register', { name, email, password });
            
            setMessage('Registration Successful! Redirecting to login...');
            setFormData({ name: '', email: '', password: '', confirmPassword: '' });

            setTimeout(() => {
                navigate('/login');
            }, 1500);

        } catch (err) {
            const errMsg = err.response?.data?.msg || 'Registration failed. Server error.';
            setMessage(`Error: ${errMsg}`);
        }
    };

    return (
        <div className="form-container">
            <h2>User Registration</h2>
            <form onSubmit={handleSubmit} className="form-group">
                <input type="text" placeholder="Name" name="name" value={name} onChange={handleChange} required className="form-input" />
                <input type="email" placeholder="Email Address" name="email" value={email} onChange={handleChange} required className="form-input" />
                <input type="password" placeholder="Password" name="password" value={password} onChange={handleChange} required className="form-input" />
                <input type="password" placeholder="Confirm Password" name="confirmPassword" value={confirmPassword} onChange={handleChange} required className="form-input" />
                
                {message && (
                    <p className={message.includes('Successful') ? 'message-success' : 'message-error'}>
                        {message}
                    </p>
                )}
                
                <button type="submit" className="form-btn-submit">Register</button>
            </form>
        </div>
    );
};

export default Register;