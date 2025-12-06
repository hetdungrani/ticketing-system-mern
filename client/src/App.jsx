import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Footer from './components/Footer'; 
import EventList from './pages/EventList';
import Register from './pages/Register';
import Login from './pages/Login';
import CreateEvent from './pages/CreateEvent';
import MyBookings from './pages/MyBookings';

function App() {
  return (
    <Router>
      <div className="app-wrapper"> 
        <NavBar /> 
        
        <div className="container">
            <Routes>
                <Route path="/" element={<EventList />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/create-event" element={<CreateEvent />} />
                <Route path="/my-bookings" element={<MyBookings />} />
            </Routes>
        </div>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;