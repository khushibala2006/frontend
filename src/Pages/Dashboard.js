import React, { useState, useEffect } from "react";
import "./Dashboard.css";
import { FaUserCircle, FaBookOpen, FaTasks, FaCalendarCheck } from "react-icons/fa";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    // Retrieve user data from localStorage
    const userData = localStorage.getItem("user");
    if (userData) {
      const user = JSON.parse(userData);
      setUserName(user.firstName); // Assuming the user object has a firstName property
    }
  }, []);

  return (
    <div className="dashboard">
      <Sidebar />
      <main className="dashboard-main-content">
        <div className="user-profile">
          <FaUserCircle size={24} />
          <span>{userName}</span>
        </div>
        <div className="dashboard-content">
          <div className="welcome-box">
            <h1>Welcome to LearnSphere</h1>
            <p>Your smart student management portal</p>
          </div>

          <div className="stats-container">
            <div className="stat-card">
              <FaBookOpen size={30} className="stat-icon" />
              <h2>4</h2>
              <p>Courses Enrolled</p>
            </div>
            <div className="stat-card">
              <FaTasks size={30} className="stat-icon" />
              <h2>3</h2>
              <p>Upcoming Assignments</p>
            </div>
            <div className="stat-card">
              <FaCalendarCheck size={30} className="stat-icon" />
              <h2>92%</h2>
              <p>Attendance</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}