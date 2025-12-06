import axios from 'axios';

const api = axios.create({
    // IMPORTANT: This must match your Express backend URL
    baseURL: 'http://localhost:5000/api', 
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor to attach the JWT token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers['x-auth-token'] = token; 
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export default api;