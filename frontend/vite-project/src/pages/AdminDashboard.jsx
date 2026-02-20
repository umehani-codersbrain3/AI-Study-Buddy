import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/admin.css";

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="admin-container">

      {/* NAVBAR */}
      <div className="admin-nav">
        <div className="admin-logo" onClick={() => navigate("/")}>
          <img src="/missnova.png" alt="logo"/>
          <span>Admin Panel</span>
        </div>

        <button className="back-btn" onClick={() => navigate("/")}>
          Back Home
        </button>
      </div>

      {/* DASHBOARD */}
      <div className="admin-dashboard">

        <div className="admin-card">
          <div className="card-icon">👥</div>
          <h3>Total Users</h3>
          <p>All: 0</p>
          <p>Students: 0</p>
          <p>Teachers: 0</p>
          <p>Interview Prep: 0</p>
        </div>

        <div className="admin-card">
          <div className="card-icon">🟢</div>
          <h3>Active Users</h3>
          <p>All: 0</p>
          <p>Students: 0</p>
          <p>Teachers: 0</p>
          <p>Interview Prep: 0</p>
        </div>

        <div className="admin-card">
          <div className="card-icon">🌐</div>
          <h3>Domain Usage</h3>
          <p>Web Dev: 0</p>
          <p>AI/ML: 0</p>
          <p>Data Science: 0</p>
          <p>Cybersecurity: 0</p>
          <p>Cloud: 0</p>
          <p>Networking: 0</p>
        </div>

        <div className="admin-card">
          <div className="card-icon">📝</div>
          <h3>Total Quizzes</h3>
          <p>0 Attempted</p>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;