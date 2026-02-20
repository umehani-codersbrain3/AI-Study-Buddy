import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import "../styles/introLanding.css"

function IntroLanding() {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/landing")
    }, 3000)

    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="intro-container">
      <img
        src="/missnova.png"
        alt="MissNova"
        className="intro-robot"
      />

      <h1 className="intro-title">
        Hi! I'm MissNova 💙
      </h1>

      <p className="intro-sub">
        Your AI Study Buddy
      </p>
    </div>
  )
}

export default IntroLanding
