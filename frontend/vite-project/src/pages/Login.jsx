import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.type === "password" ? "password" : "email"]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { email, password } = formData;

    // ✅ ADMIN LOGIN
    if (email === "admin@missnova.com" && password === "admin123") {
      localStorage.setItem("role", "admin");
      navigate("/admin");
      return;
    }

    // ✅ USER LOGIN
    if (email && password) {
      localStorage.setItem("role", "user");
      navigate("/");
      return;
    }

    alert("Invalid login");
  };

  return (
    <div className="login-container">
      <div className="login-card">

        {/* Header */}
        <div className="login-header">
          <img
            src="/missnova.png"
            alt="MissNova"
            className="login-robot"
          />
          <h2 className="welcome-text">Welcome Back</h2>
        </div>

        {/* Form */}
        <form className="login-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username or Email"
            className="login-input"
            onChange={handleChange}
          />

          <input
            type="password"
            placeholder="Password"
            className="login-input"
            onChange={handleChange}
          />

          <button type="submit" className="login-button">
            Login
          </button>
        </form>

      </div>
    </div>
  );
};

export default Login;