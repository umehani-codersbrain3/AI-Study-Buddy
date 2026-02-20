import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useState, useEffect } from "react"

import IntroLanding from "./pages/IntroLanding"
import Landing from "./pages/Landing"
import Home from "./pages/Home"
import Chat from "./pages/Chat"
import Login from "./pages/Login"
import Register from "./pages/Register"
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

import Loader from "./components/Loader"   // ✅ Loader

function App() {
  const [darkMode, setDarkMode] = useState(false)

  // ✅ Loader state
  const [loading, setLoading] = useState(true)

  // ✅ Load saved theme
  useEffect(() => {
    const saved = localStorage.getItem("theme")
    if (saved === "dark") setDarkMode(true)
  }, [])

  // ✅ Apply theme globally
  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light"
    localStorage.setItem("theme", darkMode ? "dark" : "light")
  }, [darkMode])

  // ✅ Global loader on app start
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  // ✅ Show loader first
  if (loading) return <Loader />

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<IntroLanding />} />
        <Route path="/landing" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} /> 

        <Route
          path="/home"
          element={<Home darkMode={darkMode} setDarkMode={setDarkMode} />}
        />

        <Route path="/chat" element={<Chat />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App