import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact">
        <div className="contact-container">
      <h2>Contact Us</h2>
      <p>We’d love to hear from you! Reach out with any feedback or questions.</p>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="4"></textarea>
        <button className="btn-primary">Send Message</button>
      </form>
      </div>
    </section>
  );
}