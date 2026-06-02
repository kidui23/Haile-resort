import React from 'react'

function ChatSection({ messages, input, setInput, onSend }) {
  
  // Hardcoded timestamps and images for the preview mockups
  const mockTimes = ['09:00 AM', '09:01 AM', '09:01 AM', '09:02 AM', '09:02 AM', '09:03 AM']

  const handleSuggestionClick = (text) => {
    setInput(text);
  }

  return (
    <div className="chat-page-premium">
      {/* Premium Chat Header */}
      <div className="chat-premium-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span className="chat-back-arrow">←</span>
          <h3>HAILE AI</h3>
        </div>
        <button type="button" className="chat-exit-btn">Exit</button>
      </div>

      {/* Message Stream */}
      <div className="chat-box-premium">
        {messages.map((message, index) => {
          const isBot = message.from === 'bot';
          const time = mockTimes[index] || '09:03 AM';

          return (
            <div 
              key={`${message.from}-${index}`} 
              className={`message-wrapper ${message.from}`}
            >
              <div className={`bubble-premium ${message.from}`}>
                
                {/* Inline Banner Image (matches the mockup for the second bot message) */}
                {isBot && index === 2 && (
                  <img 
                    className="chat-inline-image" 
                    src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80" 
                    alt="Ocean View Suite"
                  />
                )}
                
                <p style={{ margin: 0 }}>{message.text}</p>
              </div>
              <span className="message-timestamp">
                {isBot ? `Haile AI • ${time}` : `You • ${time}`}
              </span>
            </div>
          );
        })}
      </div>

      {/* Suggested Action Chips */}
      <div className="chat-suggestions-container">
        <span className="suggestions-label">Suggested for you:</span>
        <div className="suggestion-chips">
          <button type="button" onClick={() => handleSuggestionClick("Check Room Availability")}>Check Room Availability</button>
          <button type="button" onClick={() => handleSuggestionClick("Restaurant Hours")}>Restaurant Hours</button>
          <button type="button" onClick={() => handleSuggestionClick("Local Tours")}>Local Tours</button>
          <button type="button" onClick={() => handleSuggestionClick("Spa Menu")}>Spa Menu</button>
        </div>
      </div>

      {/* Pill Styled Chat Input */}
      <form className="chat-pill-form" onSubmit={onSend}>
        <button type="button" className="pill-add-btn">+</button>
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Message Haile AI..."
        />
        <button type="submit" className="pill-send-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        </button>
      </form>
    </div>
  )
}

export default ChatSection