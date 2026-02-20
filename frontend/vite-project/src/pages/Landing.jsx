import { useNavigate } from "react-router-dom"
import "../styles/landing.css"

function Landing() {
  const navigate = useNavigate()

  return (
    <div className="landing-container">
      <div className="landing-card">
        
        <img
          src="/missnova.png"
          alt="MissNova"
          className="landing-robot"
        />

        <h1 className="landing-title">
          Welcome to AI Study Buddy 💙
        </h1>

        <p className="landing-sub">
          Learn smarter with MissNova
        </p>

        <button
          className="landing-btn"
          onClick={() => navigate("/home")}
        >
          Get Started
        </button>

      </div>
    </div>
  )
}

export default Landing
