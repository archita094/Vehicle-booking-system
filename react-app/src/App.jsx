// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './Dashboard';
import BookingDetails from './BookingDetails';
import Sidebar from './Sidebar';
import './App.css';

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/bookings/:id" element={<BookingDetails />} />
          </Routes>
        </div>
      </div>
      
    </Router>
  );
}
