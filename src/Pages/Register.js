import React, { useState } from "react";
import "./Register.css";
import api from "../api";
import { useNavigate } from "react-router-dom";
import signupImage from "./signup.avif";


export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    address: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
 
  const [showPassword, setShowPassword] = useState(false); 

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    // ✅ Check if password and confirmPassword match
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;  // stop further execution
    }

    try {
    await api.post("/auth/register", formData);
      alert("Account created successfully!");
      // Redirect user to login page
      navigate("/login");
    }catch (err) {
      console.error(err.response?.data || err.message);
      alert(err.response?.data?.message || "Registration failed");
    }
  };
  return (
    <div
      className="register-container"

    >
      <div className="register-wrapper">
        <div className="register-image-container">
          <img src={signupImage} alt="Take the leap and transform your vision into reality." />
        </div>
        <div className="register-box">
          <h2>Create your Account</h2>
          <form onSubmit={handleSubmit}>
            <div className="name-row">
              <input
                type="text"
                name="firstName"
                placeholder="First name"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last name"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>

            <input
                type="text"
                name="address"
                placeholder="Street address"
                value={formData.address}
                onChange={handleChange}
                required
            />

            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <div className="password-row">
              <input
                type={showPassword ? "text" : "password"} // 👈 toggle type
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <input
                type={showPassword ? "text" : "password"} // 👈 toggle type
                name="confirmPassword"
                placeholder="Confirm"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <div className="checkbox-row">
              <input
                type="checkbox"
                id="showPass"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)} // 👈 toggle logic
              />
              <label htmlFor="showPass">Show password</label>
            </div>

            <button type="submit" className="submit-btn">Submit</button>
            
            <p>Already have an account? <a href="/Login">Login</a></p>
          </form>
        </div>
      </div>
    </div>
  );
}