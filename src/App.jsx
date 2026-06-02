import { useMemo, useState } from 'react'
import './App.css'

// Import modular pages cleanly
import HomepageSection from './components/Homepage.jsx'
import RoomsSection from './components/Rooms.jsx'
import EventsSection from './components/Events.jsx'
import GallerySection from './components/Gallery.jsx'
import AdminSection from './components/Admin.jsx'
import ChatSection from './components/Chat.jsx'

const pages = [
  { id: 'homepage', label: 'Home' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'events', label: 'Events' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'admin', label: 'Admin' },
]

const initialMessages = [
  { from: 'bot', text: 'Welcome to Haile AI Concierge. How can I assist you with your luxury stay today?' },
  { from: 'user', text: 'I need an ocean view room for 2 nights with airport pickup.' },
  { from: 'bot', text: 'I have found our Executive Suite available for those dates. Would you like me to hold this reservation?' },
]

function App() {
  const [activePage, setActivePage] = useState('homepage')
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const [isChatOpen, setIsChatOpen] = useState(false)

  const activeTitle = useMemo(() => pages.find((page) => page.id === activePage)?.label, [activePage])

  const handleSend = (event) => {
    event.preventDefault()
    const trimmed = input.trim()
    if (!trimmed) return

    setMessages((prev) => [
      ...prev,
      { from: 'user', text: trimmed },
      { from: 'bot', text: 'Perfect. I have noted that request. Our operational desk is preparing details for you now.' },
    ])
    setInput('')
  }

  return (
    <div className="layout-vertical">
      {/* Premium Top Navigation Bar */}
      <header className="navbar">
        <div className="nav-brand">
          <h1>Haile Resort</h1>
          <span className="nav-subtitle">Hospitality System</span>
        </div>
        
        <nav className="nav-links">
          {pages.map((page) => (
            <button
              key={page.id}
              type="button"
              className={`nav-link-btn ${activePage === page.id ? 'active' : ''}`}
              onClick={() => setActivePage(page.id)}
            >
              {page.label}
            </button>
          ))}
        </nav>

        <button 
          type="button" 
          className="nav-cta-btn"
          onClick={() => setActivePage('rooms')}
        >
          Book Now
        </button>
      </header>

      {/* Main Content Area */}
      <main className="content">
        <div className="page-container">
          {activePage === 'homepage' && <HomepageSection />}
          {activePage === 'rooms' && <RoomsSection />}
          {activePage === 'events' && <EventsSection />}
          {activePage === 'gallery' && <GallerySection />}
          {activePage === 'admin' && <AdminSection />}
        </div>
      </main>

      {/* Floating Action Button (FAB) for AI Concierge */}
      <button 
        type="button" 
        className="chat-fab" 
        onClick={() => setIsChatOpen(!isChatOpen)}
        title="Open AI Concierge"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </button>

      {/* Floating Chat Panel overlay */}
      {isChatOpen && (
        <div className="chat-floating-panel">
          <ChatSection 
            messages={messages} 
            input={input} 
            setInput={setInput} 
            onSend={handleSend} 
          />
        </div>
      )}

      {/* Global Footer */}
      <footer className="premium-footer">
        <div className="footer-content">
          <strong style={{ color: 'white' }}>Haile Resort Portal</strong>
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Contact Operations</span>
          <span>© 2026 All Rights Reserved</span>
        </div>
      </footer>
    </div>
  )
}

export default App