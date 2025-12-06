import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; 
import { useAuth } from '../context/AuthContext';

const NavBar = () => {
    const { authState, logout } = useAuth();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
        setIsMenuOpen(false);
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };
    
    const handleLinkClick = () => {
        setIsMenuOpen(false);
    };

    return (
        <nav className="navbar">
            <h1>🎫 Ticketing System</h1>

            <button className="menu-toggle" onClick={toggleMenu}>
                {isMenuOpen ? '✕' : '☰'} 
            </button>

            <div className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
                <Link to="/" className="navbar-link" onClick={handleLinkClick}>Events</Link>

                {authState.isAuthenticated ? (
                    <>
                        <Link to="/my-bookings" className="navbar-link" onClick={handleLinkClick}>My Bookings</Link>
                        {authState.role === 'organizer' && (
                            <Link to="/create-event" className="navbar-link" onClick={handleLinkClick}>Create Event</Link>
                        )}
                        <span className="navbar-user">
                            Hello, {authState.user} ({authState.role})
                        </span>
                        <button onClick={handleLogout} className="navbar-logout-btn">
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="navbar-link" onClick={handleLinkClick}>Login</Link>
                        <Link to="/register" className="navbar-link" onClick={handleLinkClick}>Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default NavBar;