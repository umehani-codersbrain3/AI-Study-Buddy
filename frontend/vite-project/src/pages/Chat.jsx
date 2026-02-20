import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "../styles/chat.css"

export default function Chat() {
  const navigate = useNavigate()

  const [messages, setMessages] = useState([
    { text: "Hi! I'm MissNova 👋 How can I help you study today?", sender: "bot" }
  ])

  const [input, setInput] = useState("")

  const sendMessage = () => {
    if (!input.trim()) return

    const userMsg = { text: input, sender: "user" }

    const botMsg = {
      text: "I'm still learning 🤖 (AI coming soon)",
      sender: "bot"
    }

    setMessages([...messages, userMsg, botMsg])
    setInput("")
  }

  return (
    <div className="chat-page">

      {/* NAVBAR */}
      <div className="chat-navbar">
        <div className="nav-left">
          <img src="/missnova.png" className="nav-avatar" />
          <span>MissNova Chat</span>
        </div>

        <button className="home-btn" onClick={() => navigate("/home")}>
          ← Home
        </button>
      </div>

      {/* CHAT CENTER */}
      <div className="chat-center">

        <div className="chat-box">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`msg-row ${msg.sender}`}
            >
              {msg.sender === "bot" && (
                <img src="/missnova.png" className="msg-avatar" />
              )}

              <div className="msg">
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* INPUT */}
        <div className="chat-input">
          <input
            placeholder="Ask MissNova..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage}>Send</button>
        </div>

      </div>
    </div>
  )
}
