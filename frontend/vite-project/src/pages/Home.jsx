import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import "../styles/home.css"

export default function Home({ darkMode, setDarkMode }) {
  const navigate = useNavigate()
  const [showHero, setShowHero] = useState(false)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    const t = setTimeout(() => setShowHero(true), 3000)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="home-container">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo" onClick={() => navigate("/")}>
        <img src="/missnova.png" alt="MissNova" className="logo-img" />
        <span className="logo-main">AI STUDY BUDDYY</span>
      </div>

        <div className="nav-links">
          <button onClick={() => scrollTo("about")}>About</button>
          <button onClick={() => scrollTo("interview")}>Interview Prep</button>
          <button onClick={() => scrollTo("skills")}>Skill Development</button>
          <button onClick={() => scrollTo("aim")}>Our Aim</button>
        </div>

        <div className="nav-actions">
          <span className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️" : "🌙"}
          </span>

          <button className="nav-btn" onClick={() => navigate("/login")}>
            Login
          </button>

          <button className="nav-btn" onClick={() => navigate("/register")}>
            Register
          </button>

          <button className="nav-btn admin" onClick={() => navigate("/admin-login")}>
            Admin
          </button>
        </div>
      </nav>

      {/* HERO */}<br></br><br></br><br></br><br></br><br></br><br></br><br></br><br></br><br></br>
      <section className="main">
        <div className={`phone ${showHero ? "expand" : ""}`}>
          <img src="/missnova.png" alt="MissNova" className="mascot" />
        </div>

        {showHero && (
          <div className="orbit">
            <span>📚</span>
            <span>💼</span>
            <span>🎯</span>
            <span>🤖</span>
            <span>🧠</span>
          </div>
        )}

        <h1 className="title">
          The smart, fun, and effective way to grow your career skills!
        </h1>

        <div className="actions">
          <button className="btn-primary" onClick={() => navigate("/register")}>
            GET STARTED
          </button>

          <button className="btn-secondary" onClick={() => navigate("/login")}>
            I ALREADY HAVE AN ACCOUNT
          </button>
        </div>
      </section><br></br><br></br><br></br><br></br><br></br><br></br>

      {/* SECTIONS */}
      <section id="about" className="section">
        <div className="card">
          <h2>What is MissNova?</h2>
          <p>
            MissNova is an AI-powered career companion helping students
            learn, prepare for interviews, and build real-world skills.
          </p>
        </div>
      </section>

      <section id="interview" className="section">
        <div className="card">
          <h2>Interview Preparation</h2>
          <p>
            Practice real interview questions and receive AI-guided explanations.
          </p>
        </div>
      </section>

      <section id="skills" className="section">
        <div className="card">
          <h2>Skill Development</h2>
          <p>
            Learn technical and soft skills through AI-driven learning paths.
          </p>
        </div>
      </section>

      <section id="aim" className="section">
        <div className="card">
          <h2>Our Aim</h2>
          <p>
            Empower students with clarity, confidence, and career readiness.
          </p>
        </div>
      </section>

      {/* CHAT */}
      <div className="chat-bubble" onClick={() => navigate("/chat")}>
        💬 Chat with MissNova
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <span>Interview Prep</span>
        <span>Skill Paths</span>
        <span>AI Chat</span>
        <span>About</span>
      </footer>

    </div>
  )
}