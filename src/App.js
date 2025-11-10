import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MyApp from './components/myApp';
import Login from './Pages/Login';
import Register from './Pages/Register';
import Dashboard from './Pages/Dashboard';
import EventCalendar from './Pages/EventCalendar'; // Corrected import path
import AboutUs from './components/AboutUs';
import Contact from './components/Contact';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MyApp />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/MyCalendar" element={<EventCalendar />} /> {/* Use the correct component */}
      <Route path="/AboutUs" element={<AboutUs />} />
      <Route path="/Contact" element={<Contact />} />
    </Routes>
  );
}