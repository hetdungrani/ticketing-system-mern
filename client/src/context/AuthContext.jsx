import React, { createContext, useState, useEffect, useContext } from 'react';

export const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [authState, setAuthState] = useState({
        token: localStorage.getItem('token') || null,
        user: localStorage.getItem('userName') || null,
        role: localStorage.getItem('role') || null,
        isAuthenticated: !!localStorage.getItem('token'),
    });

    const login = (token, userName, role) => {
        localStorage.setItem('token', token);
        localStorage.setItem('userName', userName);
        localStorage.setItem('role', role);

        setAuthState({
            token,
            user: userName,
            role,
            isAuthenticated: true,
        });
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userName');
        localStorage.removeItem('role');

        setAuthState({
            token: null,
            user: null,
            role: null,
            isAuthenticated: false,
        });
    };

    return (
        <AuthContext.Provider value={{ authState, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};