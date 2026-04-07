import { useState, useRef, useEffect } from 'react'
import './App.css'

function App() {
  const [messages, setMessages] = useState([])
  const [sessions, setSessions] = useState([])
  const [currentSession, setCurrentSession] = useState(null)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const chatEndRef = useRef(null)

  const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5ZDNkNGYyYmJlOTAwOGQwOTI3ZDgxYSIsImlhdCI6MTc3NTQ5MDcxMywiZXhwIjoxNzc4MDgyNzEzfQ.CfotDCu2Eu07VKzRhK_FRmrzd49QpeK2LD4mDF8ykhY" // 🔥 replace with your token

  // 🔥 Auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // 🔥 Fetch sessions
  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/sessions', {
          headers: {
            Authorization: `Bearer ${TOKEN}`
          }
        })

        const data = await res.json()
        setSessions(data)

        if (data.length > 0) {
          setCurrentSession(data[0]._id)
        }

      } catch (error) {
        console.error(error)
      }
    }

    fetchSessions()
  }, [])

  // 🔥 Load messages when session changes
  useEffect(() => {
    const fetchMessages = async () => {
      if (!currentSession) return

      try {
        const res = await fetch(`http://localhost:5000/api/chat/${currentSession}`, {
          headers: {
            Authorization: `Bearer ${TOKEN}`
          }
        })

        const data = await res.json()

        // backend returns array or object → handle safely
        if (Array.isArray(data)) {
          setMessages(data)
        }

      } catch (error) {
        console.error(error)
      }
    }

    fetchMessages()
  }, [currentSession])

  // 🔥 Send message
  const sendMessage = async () => {
    if (!input || !currentSession) return

    const userMessage = {
      role: 'user',
      content: input,
      time: new Date().toLocaleTimeString()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch(`http://localhost:5000/api/chat/${currentSession}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${TOKEN}`
        },
        body: JSON.stringify({ content: input })
      })

      const data = await res.json()

      const aiMessage = {
        role: 'assistant',
        content: data.aiMessage.content,
        time: new Date().toLocaleTimeString()
      }

      setMessages(prev => [...prev, aiMessage])

    } catch (error) {
      console.error(error)
    }

    setLoading(false)
  }

  // 🔥 Create new chat
  const createSession = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/sessions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${TOKEN}`
        }
      })

      const data = await res.json()

      setSessions(prev => [data, ...prev])
      setCurrentSession(data._id)
      setMessages([])

    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className="container">

      {/* 🔥 SIDEBAR */}
      <div className="sidebar">
        <h3>Chats</h3>

        <button onClick={createSession}>+ New Chat</button>

        {sessions.map((s) => (
          <div
            key={s._id}
            className={`chat-item ${currentSession === s._id ? 'active' : ''}`}
            onClick={() => setCurrentSession(s._id)}
          >
            {s.title}
          </div>
        ))}
      </div>

      {/* 🔥 MAIN */}
      <div className="main">
        <h1>🤖 AI Assistant</h1>

        <div className="chat-box">
          {messages.map((msg, i) => (
            <div key={i} className={msg.role === 'user' ? 'msg user' : 'msg bot'}>
              <div>{msg.content}</div>
              <small>{msg.time}</small>
            </div>
          ))}

          {loading && <div className="typing">AI is typing...</div>}

          <div ref={chatEndRef}></div>
        </div>

        <div className="input-box">
          <input
  value={input}
  onChange={(e) => setInput(e.target.value)}
  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
/>
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>

    </div>
  )
}

export default App