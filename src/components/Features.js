import React from "react";
import "./Features.css";

export default function Features() {
  const features = [
    { title: "Smart Dashboard", desc: "Track all your activities in one place." },
    { title: "Session Management", desc: "Schedule and manage learning sessions easily." },
    { title: "To-Do List", desc: "Keep track of your tasks and goals." },
    { title: "Attendance", desc: "Monitor class attendance with ease." },
    { title: "Teacher Panel", desc: "Dedicated interface for teachers to manage their classes." }
  ];

  return (
    <section className="features">
      <h2>Our Features</h2>
      <div className="feature-grid">
        {features.map((f, index) => (
          <div className="feature-card" key={index}>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}