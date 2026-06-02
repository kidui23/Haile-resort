import React from 'react'

function EventsSection() {
  return (
    <>
      {/* Premium Venues Hero */}
      <div 
        className="hero-banner-new"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80')` }}
      >
        <div className="hero-content">
          <p className="eyebrow" style={{ color: '#c8a27c', letterSpacing: '0.15em', fontWeight: 'bold' }}>CELEBRATIONS & SUMMITS</p>
          <h3>Exquisite Venues for Memorable Occasions</h3>
          <p>From intimate board meetings to grand wedding celebrations, Haile Resort provides the perfect backdrop of elegance and world-class service.</p>
        </div>
      </div>

      {/* Ballroom Grid */}
      <div className="curated-grid">
        <article className="experience-card">
          <div 
            className="experience-img" 
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80')` }}
          />
          <div className="experience-body">
            <h4 style={{ fontSize: '1.4rem', color: '#021b27', fontWeight: '700', margin: '0 0 12px' }}>Aha Gado Ballroom</h4>
            <p>Our flagship venue, ideal for large-scale conferences, gala dinners, and majestic weddings with customizable layouts.</p>
            
            {/* Meta Tags matching Mockup */}
            <div className="event-meta-list" style={{ display: 'flex', gap: '8px', margin: '15px 0' }}>
              <span className="event-tag">👥 800 Guests</span>
              <span className="event-tag">📐 1,200 sq. m.</span>
              <span className="event-tag">⚡ Fiber-optic Wi-Fi</span>
            </div>
          </div>
        </article>

        {/* Rift Valley Room with Premium Amenities list next to it */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <article className="experience-card" style={{ display: 'flex', height: '100%' }}>
            <div 
              className="experience-img" 
              style={{ width: '40%', height: '100%', minHeight: '180px', backgroundImage: `url('https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80')` }}
            />
            <div className="experience-body" style={{ width: '60%' }}>
              <h4 style={{ fontSize: '1.25rem', color: '#021b27', fontWeight: '700', margin: '0 0 8px' }}>Rift Valley Room</h4>
              <p style={{ fontSize: '0.85rem' }}>A sophisticated mid-sized venue ideal for business summits, workshops, or reunions.</p>
              <span className="event-tag">👥 Capacity: 150 Guests</span>
            </div>
          </article>

          {/* Premium Amenities list card */}
          <div className="data-table-card" style={{ flexGrow: 1, padding: '20px' }}>
            <span style={{ fontSize: '0.65rem', fontWeight: '700', color: '#8fa0a4', letterSpacing: '0.08em', textTransform: 'uppercase' }}>PREMIUM SERVICES</span>
            <h4 style={{ margin: '4px 0 12px', color: '#021b27' }}>Premium Amenities</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem', color: '#5e7075', fontWeight: '600' }}>
              <span>✓ Professional AV Tech Support</span>
              <span>✓ Bespoke Catering Menus</span>
              <span>✓ Dedicated Event Concierge</span>
            </div>
          </div>
        </div>
      </div>

      {/* Two-Column Form Layout matching Screen 6 */}
      <div className="admin-columns" style={{ marginTop: '20px' }}>
        
        {/* Left Column: Call out details */}
        <div className="data-table-card" style={{ padding: '30px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#c8a27c', letterSpacing: '0.12em', textTransform: 'uppercase' }}>INQUIRIES</span>
          <h3 style={{ fontSize: '1.8rem', color: '#021b27', margin: '6px 0 12px' }}>Plan Your Event With Us</h3>
          <p style={{ color: '#5e7075', fontSize: '0.92rem', lineHeight: '1.6', marginBottom: '25px' }}>
            Tell us about your upcoming occasion, and our dedicated events team will craft a tailored proposal within 24 hours.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.9rem' }}>
            <div>
              <div style={{ color: '#8fa0a4', fontWeight: '700', fontSize: '0.75rem' }}>EMAIL US</div>
              <strong style={{ color: '#14979f' }}>events@haileresort.com</strong>
            </div>
            <div>
              <div style={{ color: '#8fa0a4', fontWeight: '700', fontSize: '0.75rem' }}>CALL DIRECTLY</div>
              <strong style={{ color: '#021b27' }}>+251 112 345 678</strong>
            </div>
          </div>
        </div>

        {/* Right Column: Dynamic Form fields */}
        <div className="data-table-card" style={{ padding: '30px' }}>
          <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }} onSubmit={(e) => e.preventDefault()}>
            <div className="booking-field">
              <label>Full Name</label>
              <input type="text" placeholder="John Doe" required />
            </div>
            <div className="booking-field">
              <label>Email Address</label>
              <input type="email" placeholder="john@company.com" required />
            </div>
            <div className="booking-field">
              <label>Event Type</label>
              <select>
                <option>Corporate Conference</option>
                <option>Wedding Celebration</option>
                <option>Private Gala</option>
              </select>
            </div>
            <div className="booking-field">
              <label>Estimated Guests</label>
              <input type="number" placeholder="e.g. 150" required />
            </div>
            <div className="booking-field" style={{ gridColumn: 'span 2' }}>
              <label>Additional Details</label>
              <textarea 
                style={{ width: '100%', padding: '12px', border: '1px solid #ebeff1', borderRadius: '6px', fontSize: '0.9rem', outline: 'none', height: '80px', fontFamily: 'inherit' }}
                placeholder="Tell us more about your vision..."
              />
            </div>
            <button type="submit" className="action-btn" style={{ gridColumn: 'span 2', height: '46px', background: '#9d2235' }}>
              Send Request
            </button>
          </form>
        </div>

      </div>
    </>
  )
}

export default EventsSection