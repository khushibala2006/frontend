import React from "react";
import "./About.css";

export default function AboutUs() {
  return (
    <div className="about-container">
      <div className="about-card">
        <div className="about-image"></div>

        <div className="about-content">
          <h4>INNOVATIVE LEARNING PLATFORM</h4>
          <br/>
          <br/>
          <br/>
          <br/>
          <h1>About Us</h1>
          <p>
            LearnSphere is designed to bring together students, teachers, and
            resources in a unified digital space. Our mission is to make
            education accessible, engaging, and efficient for everyone. From
            managing sessions to tracking progress, we aim to simplify the
            learning process. <br />
            <br />
            “LearnSphere connects students and teachers on one smart platform to
            manage sessions, track progress, and share knowledge seamlessly.”
          </p>
        </div>
      </div>
    </div>
  );
}