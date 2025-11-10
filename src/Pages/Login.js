import React, { useState } from "react";
import api from "../api";       // your axios instance (baseURL etc)
import { useNavigate } from "react-router-dom";
import "./Login.css";
import loginImage from "./login.jpeg"; // ✅ make sure this image exists in /src/components/

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login", formData);
      const { token, user } = res.data;
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-box">

        {/* LEFT SECTION (Form) */}
        <div className="login-left">
          <h2>Login</h2>
          <p>Enter your credentials to login.</p>
          {error && <div className="error-message">{error}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email address"
                required
              />
            </div>
            <div className="input-group">
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                required
              />
            </div>
            <button type="submit">Login</button>
          </form>

          <p className="signup-text">
            Not a member? <a href="/register">Sign up now</a>
          </p>
        </div>

        {/* RIGHT SECTION (Blue background with illustration) */}
        <div className="login-right">
          <img src={loginImage} alt="Welcome to Student Portal" />
          
        </div>
      </div>
    </div>
  );
}