import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext'; 

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [error, setError] = useState('');

    const { email, password } = formData;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); 
        setError(''); 

        try {
            const res = await api.post('/auth/login', formData);
            
            const { token, name, role } = res.data;
            login(token, name, role); 
            
            setFormData({ email: '', password: '' });
            alert(`Login Successful as ${name}! Redirecting to events.`);
            
            navigate('/'); 

        } catch (err) {
            const errMsg = err.response?.data?.msg || 'Login failed. Server error or invalid credentials.';
            setError(errMsg);
        }
    };

    return (
        <div className="form-container">
            <h2>User Login</h2>
            <form onSubmit={handleSubmit} className="form-group">
                <input
                    type="email"
                    placeholder="Email Address"
                    name="email"
                    value={email}
                    onChange={handleChange}
                    required
                    className="form-input"
                />
                <input
                    type="password"
                    placeholder="Password"
                    name="password"
                    value={password}
                    onChange={handleChange}
                    required
                    className="form-input"
                />
                
                {error && <p className="message-error" style={{marginBottom: '0'}}>{error}</p>}
                
                <button type="submit" className="form-btn-submit">Login</button>
            </form>
        </div>
    );
};

export default Login;