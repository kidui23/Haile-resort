import React, { useState } from 'react'

const quickStats = [
  { label: 'Occupancy Rate', value: '85%' },
  { label: 'Today Check-outs', value: '12' },
  { label: 'Pending Tasks', value: '07' },
]

function AdminSection() {
  // Auth states
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [authMode, setAuthMode] = useState('login')
  
  // Dashboard Sub-navigation Tab State
  const [activeSubTab, setActiveSubTab] = useState('live-ops') // 'live-ops' or 'chat-monitor'

  // Input states
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Mock DB of admins
  const [users, setUsers] = useState([
    { name: 'Haile Manager', email: 'admin@haile.com', password: 'password123' }
  ])

  // Mock guest support chats for the Chat Monitor dashboard
  const [chatThreads, setChatThreads] = useState([
    { id: 1, guest: 'Sara T.', status: 'escalated', statusLabel: 'Escalated', text: 'The air conditioning in room 402 is making a strange noise...' },
    { id: 2, guest: 'Abebe K.', status: 'ai-handling', statusLabel: 'AI Handling', text: "Certainly! I've booked a table for two at the Zenith Grill at 8:00 PM." },
    { id: 3, guest: 'Maria L.', status: 'ai-handling', statusLabel: 'AI Handling', text: 'Can you tell me more about the snorkeling excursion tomorrow morning?' },
    { id: 4, guest: 'James W.', status: 'idle', statusLabel: 'Idle', text: 'Thank you for the information! Have a good night.' },
  ])

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')
    const foundUser = users.find(u => u.email === email && u.password === password)
    if (foundUser) {
      setIsLoggedIn(true)
    } else {
      setError('Invalid email or password. Try: admin@haile.com / password123')
    }
  }

  const handleRegister = (e) => {
    e.preventDefault()
    setError('')
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    setUsers([...users, { name, email, password }])
    setSuccess('Registration successful! Log in below.')
    setAuthMode('login')
  }

  const handleTakeover = (id) => {
    setChatThreads(prev => prev.map(chat => 
      chat.id === id ? { ...chat, status: 'confirmed', statusLabel: 'Handled' } : chat
    ))
  }

  // --- LOGIN & REGISTER FORMS ---
  if (!isLoggedIn && authMode === 'login') {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <h3>Admin Portal</h3>
            <p>Access Haile Resort Live Operations</p>
          </div>
          {error && <div className="auth-alert error">{error}</div>}
          {success && <div className="auth-alert success">{success}</div>}
          <form onSubmit={handleLogin}>
            <div className="booking-field" style={{ marginBottom: '16px' }}>
              <label>Email Address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="booking-field" style={{ marginBottom: '20px' }}>
              <label>Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className="action-btn auth-submit-btn">Log In to Operations</button>
          </form>
          <p className="auth-switch-text">
            Don't have an account? <button type="button" onClick={() => setAuthMode('register')}>Register here</button>
          </p>
        </div>
      </div>
    )
  }

  if (!isLoggedIn && authMode === 'register') {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <h3>Register Admin</h3>
            <p>Create a new hotel management account</p>
          </div>
          {error && <div className="auth-alert error">{error}</div>}
          <form onSubmit={handleRegister}>
            <div className="booking-field" style={{ marginBottom: '16px' }}>
              <label>Full Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="booking-field" style={{ marginBottom: '16px' }}>
              <label>Email Address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="booking-field" style={{ marginBottom: '20px' }}>
              <label>Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <div className="booking-field" style={{ marginBottom: '20px' }}>
              <label>Confirm Password</label>
              <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
            </div>
            <button type="submit" className="action-btn auth-submit-btn">Register New Admin</button>
          </form>
          <p className="auth-switch-text">
            Already have an account? <button type="button" onClick={() => setAuthMode('login')}>Log In instead</button>
          </p>
        </div>
      </div>
    )
  }

  // --- LOGGED IN: MULTI-TAB DASHBOARD PANEL ---
  return (
    <div className="admin-dashboard-layout">
      
      {/* Admin Panel left-subnav sidebar */}
      <aside className="admin-sub-sidebar">
        <div className="admin-user-info">
          <strong>Operational Console</strong>
          <span>Logged in</span>
        </div>
        <nav className="admin-sub-nav">
          <button 
            type="button" 
            className={`admin-sub-link ${activeSubTab === 'live-ops' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('live-ops')}
          >
            📊 Live Ops Dashboard
          </button>
          <button 
            type="button" 
            className={`admin-sub-link ${activeSubTab === 'chat-monitor' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('chat-monitor')}
          >
            💬 Chat Monitor
          </button>
        </nav>
        <button type="button" className="chat-exit-btn" style={{ marginTop: 'auto' }} onClick={() => setIsLoggedIn(false)}>
          Log Out
        </button>
      </aside>

      {/* Main Inner View Panel */}
      <div className="admin-dashboard-content">
        
        {/* TAB 1: LIVE OPS VIEW */}
        {activeSubTab === 'live-ops' && (
          <div className="page-container">
            <div className="dashboard-grid">
              {quickStats.map((stat) => (
                <div key={stat.label} className="stat-box">
                  <h4>{stat.label}</h4>
                  <div className="number">{stat.value}</div>
                </div>
              ))}
            </div>

            <div className="admin-columns">
              <div className="data-table-card">
                <h3>Recent Reservations Log</h3>
                <div className="ops-row">
                  <div>
                    <strong>Deluxe Garden (Room 104)</strong>
                    <div style={{ fontSize: '0.8rem', color: '#5e7075' }}>Guest: Alpha Mengistu</div>
                  </div>
                  <span className="status-badge checked-in">Checked-In</span>
                </div>
                <div className="ops-row">
                  <div>
                    <strong>Executive Ocean (Room 302)</strong>
                    <div style={{ fontSize: '0.8rem', color: '#5e7075' }}>Guest: Helen Carter</div>
                  </div>
                  <span className="status-badge confirmed">Confirmed</span>
                </div>
                <div className="ops-row">
                  <div>
                    <strong>Presidential Villa (Room 01)</strong>
                    <div style={{ fontSize: '0.8rem', color: '#5e7075' }}>Guest: Minister Office</div>
                  </div>
                  <span className="status-badge pending">Pending</span>
                </div>
              </div>

              <div className="data-table-card">
                <h3>Housekeeping Queue</h3>
                <div className="ops-row">
                  <span>Room 203 (Check-out clean)</span>
                  <span style={{ color: '#d32f2f', fontWeight: '600', fontSize: '0.85rem' }}>High Priority</span>
                </div>
                <div className="ops-row">
                  <span>Room 105 (Daily Touchup)</span>
                  <span style={{ color: '#f57c00', fontWeight: '600', fontSize: '0.85rem' }}>Medium Priority</span>
                </div>
                <div className="ops-row">
                  <span>Lobby Lounge Restocking</span>
                  <span style={{ color: '#388e3c', fontWeight: '600', fontSize: '0.85rem' }}>Completed</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CHAT MONITOR VIEW (Screen 7 from Stitch Design) */}
        {activeSubTab === 'chat-monitor' && (
          <div className="page-container">
            {/* Monitor Stats cards */}
            <div className="dashboard-grid">
              <div className="stat-box" style={{ borderBottomColor: '#14979f' }}>
                <h4>Active Chats</h4>
                <div className="number" style={{ fontSize: '2rem' }}>24</div>
              </div>
              <div className="stat-box" style={{ borderBottomColor: '#d32f2f' }}>
                <h4>Escalated</h4>
                <div className="number" style={{ fontSize: '2rem', color: '#c62828' }}>03</div>
              </div>
              <div className="stat-box" style={{ borderBottomColor: '#388e3c' }}>
                <h4>AI Handling</h4>
                <div className="number" style={{ fontSize: '2rem' }}>21</div>
              </div>
            </div>

            {/* Chat list monitor feed */}
            <div className="data-table-card">
              <h3>Live Interactions Monitor</h3>
              <p style={{ color: '#5e7075', fontSize: '0.88rem', marginBottom: '16px' }}>
                Oversee customer inquiries handled by Haile AI. Click "Take Over" to chat as a human manager.
              </p>

              <div className="chat-monitor-list" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {chatThreads.map((thread) => (
                  <div key={thread.id} className="ops-row" style={{ padding: '16px', background: '#fcfdfe', border: '1px solid #ebeff1', borderRadius: '10px' }}>
                    <div style={{ flexGrow: 1, marginRight: '20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                        <strong style={{ fontSize: '1rem', color: '#021b27' }}>{thread.guest}</strong>
                        <span className={`status-badge ${thread.status}`}>{thread.statusLabel}</span>
                      </div>
                      <p style={{ margin: 0, fontSize: '0.9rem', color: '#5e7075', fontStyle: 'italic' }}>
                        "{thread.text}"
                      </p>
                    </div>

                    {thread.status === 'escalated' ? (
                      <button 
                        type="button" 
                        className="action-btn" 
                        style={{ background: '#c62828', fontSize: '0.82rem' }}
                        onClick={() => handleTakeover(thread.id)}
                      >
                        Take Over Chat
                      </button>
                    ) : (
                      <button 
                        type="button" 
                        className="action-btn" 
                        style={{ background: '#f0f4f5', color: '#021b27', fontSize: '0.82rem' }}
                        disabled
                      >
                        Monitoring
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default AdminSection