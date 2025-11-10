import React from "react";
import { Link } from "react-router-dom";
import "./MyApp.css";


export default function MyApp() {
  return (
    <div className="container">
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">
          <span className="logo-main">LearnSphere</span> 
        </div>
        <nav>
          <ul className="nav-links">
            <li><Link to="/" className="active">Home</Link></li>
            <li><Link to="/EnentCalendar">Calendar</Link></li>
            <li><Link to="/Resources">Resources</Link></li>
            <li><Link to="/AboutUs">About Us</Link></li>
            <li><Link to="/Contact">Contact Us</Link></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-text">
          <h1>
            <span className="highlight">STUDENT</span> LEARNING
          </h1>
            <p>
                Learning made easier and smarter — explore, discover, and grow your skills with our guided platform.  
                Join thousands of students transforming their learning experience today!
            </p>
          <div className="buttons">
            <Link to="/register" className="btn-primary"> SignUp</Link>
            <Link to="/login" className="btn-secondary">Login</Link>
          </div>
        </div>

        <div className="hero-image">
            <img src="/img.jpg" alt="Hero" />
        </div>

      </section>
    </div>
  );
}