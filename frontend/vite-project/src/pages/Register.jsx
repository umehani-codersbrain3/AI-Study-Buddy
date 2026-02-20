import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import "../styles/register.css"

export default function Register() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    fullname: "",
    age: "",
    occupation: "",
    domain: "",
    password: "",
    confirmPassword: "",
    captchaInput: ""
  })

  const [captcha, setCaptcha] = useState("")

  const generateCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
    let text = ""
    for (let i = 0; i < 5; i++) {
      text += chars[Math.floor(Math.random() * chars.length)]
    }
    setCaptcha(text)
  }

  useEffect(() => {
    generateCaptcha()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match")
      return
    }

    if (form.captchaInput !== captcha) {
      alert("Captcha incorrect")
      generateCaptcha()
      return
    }

    alert("Registered successfully 🎉")
    navigate("/login")
  }

  return (
    <div className="register-page">

      {/* LEFT — MISSNOVA */}
      <div className="register-robot">
        <img
          src="/missnova.png"
          alt="MissNova"
          className="robot-img"
        />
        <h2>Welcome Learner 💙</h2>
        <p>Let’s begin your AI Study journey</p>
      </div>

      {/* RIGHT — FORM */}
      <div className="register-card">

        <h2>Create Account</h2>
        <p className="subtitle">Join AI Study Buddy</p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="fullname"
            placeholder="Full Name"
            value={form.fullname}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={form.age}
            onChange={handleChange}
            required
          />

          <select
            name="occupation"
            value={form.occupation}
            onChange={handleChange}
            required
          >
            <option value="">Select Occupation</option>
            <option>Student / Learner</option>
            <option>Interview Preparation</option>
            <option>Teacher</option>
          </select>

          <select
            name="domain"
            value={form.domain}
            onChange={handleChange}
            required
          >
            <option value="">Select Domain</option>
            <option>Web Development</option>
            <option>AI / ML</option>
            <option>Data Science</option>
            <option>Cybersecurity</option>
            <option>Cloud Computing</option>
            <option>Software Development</option>
            <option>Networking</option>
          </select>

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />

          {/* Captcha */}
          <div className="captcha-box">
            <span className="captcha-text">{captcha}</span>
            <button
              type="button"
              className="refresh-btn"
              onClick={generateCaptcha}
            >
              ↻
            </button>
          </div>

          <input
            type="text"
            name="captchaInput"
            placeholder="Enter Captcha"
            value={form.captchaInput}
            onChange={handleChange}
            required
          />

          <button className="register-btn">
            Register
          </button>
        </form>

        <p className="login-link">
          Already have account?
          <span onClick={() => navigate("/login")}>
            Login
          </span>
        </p>

      </div>
    </div>
  )
}