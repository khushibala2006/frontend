import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './Sidebar.css';
import { FaTachometerAlt, FaCalendarAlt, FaInfoCircle, FaEnvelope, FaSignOutAlt } from 'react-icons/fa';

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear user session
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    // Redirect to login page
    navigate("/login");
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>LearnSphere</h2>
      </div>
      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className="sidebar-link">
          <FaTachometerAlt /> <span>Dashboard</span>
        </NavLink>
        <NavLink to="/MyCalendar" className="sidebar-link">
          <FaCalendarAlt /> <span>Calendar</span>
        </NavLink>
        <NavLink to="/AboutUs" className="sidebar-link">
          <FaInfoCircle /> <span>About Us</span>
        </NavLink>
        <NavLink to="/Contact" className="sidebar-link">
          <FaEnvelope /> <span>Contact</span>
        </NavLink>
      </nav>
      <div className="sidebar-footer">
        <button onClick={handleLogout} className="logout-btn"><FaSignOutAlt /> <span>Logout</span></button>
      </div>
    </div>
  );
};

export default Sidebar;