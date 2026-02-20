import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

const AdminLogin = () => {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleAdminLogin = (e) => {
    e.preventDefault();

    // admin password
    if (password === "miss@nova$admin123") {
      localStorage.setItem("isAdmin", "true");
      navigate("/admin-dashboard");
    } else {
      alert("Wrong Admin Password");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <div className="login-header">
          <img src="/missnova.png" alt="MissNova" className="login-robot" />
          <h2 className="welcome-text">Admin Access</h2>
        </div>

        <form className="login-form" onSubmit={handleAdminLogin}>
          <input
            type="password"
            placeholder="Enter Admin Password"
            className="login-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="login-button">
            Login as Admin
          </button>
        </form>

      </div>
    </div>
  );
};

export default AdminLogin;