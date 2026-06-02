import React from 'react'

function HomepageSection() {
  return (
    <>
      {/* Hero Banner Section */}
      <div 
        className="hero-banner-new"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80')` }}
      >
        <div className="hero-content">
          <p className="eyebrow" style={{ color: '#c8a27c', letterSpacing: '0.15em', fontWeight: 'bold' }}>HAILE RESORT</p>
          <h3>Escape to an Oasis of Elegance</h3>
          <p style={{ maxWidth: '580px', lineHeight: '1.5' }}>
            Experience world-class hospitality in the heart of Adama, where luxury meets Ethiopian heritage.
          </p>
        </div>
      </div>

      {/* Booking Form Overlay */}
      <div className="booking-widget">
        <div className="booking-field">
          <label>Check In</label>
          <input type="date" defaultValue="2025-10-12" />
        </div>
        <div className="booking-field">
          <label>Check Out</label>
          <input type="date" defaultValue="2025-10-14" />
        </div>
        <div className="booking-field">
          <label>Guests</label>
          <select>
            <option>1 Adult</option>
            <option defaultValue>2 Adults</option>
            <option>Family (4+)</option>
          </select>
        </div>
        <button type="button" className="booking-submit">Check Availability</button>
      </div>

      {/* Offerings Header (Split Layout) */}
      <div className="home-offerings-header">
        <div>
          <span className="offerings-eyebrow">OUR OFFERINGS</span>
          <h3 className="section-title" style={{ margin: '4px 0 0', fontSize: '1.8rem' }}>Curated Experiences</h3>
        </div>
        <p className="offerings-desc">
          Discover a sanctuary of peace, where every detail is crafted to provide an unforgettable stay.
        </p>
      </div>

      {/* Custom Unequal Homepage Grid Layout */}
      <div className="home-custom-grid-container">
        
        {/* ROW 1: Two Horizontal Thin Banner Cards */}
        <div className="home-row-top">
          
          <article 
            className="home-horizontal-card"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=600&q=80')` }}
          >
            <div className="home-card-overlay">
              <h4>Sanctuary Suites</h4>
              <p>Spacious suites designed for ultimate tranquility and panoramic views.</p>
            </div>
          </article>

          <article 
            className="home-horizontal-card"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=600&q=80')` }}
          >
            <div className="home-card-overlay">
              <h4>Gourmet Dining</h4>
              <p>Savor rich, authentic flavors and global cuisines crafted by our master chefs.</p>
            </div>
          </article>

        </div>

        {/* ROW 2: Unequal bottom elements */}
        <div className="home-row-bottom">
          
          {/* Bottom Left: Tall Spa Card */}
          <article 
            className="home-tall-card"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80')` }}
          >
            <div className="home-card-overlay">
              <h4>Wellness Retreat</h4>
              <p>Holistic therapies and world-class spa treatments for complete rejuvenation.</p>
            </div>
          </article>

          {/* Bottom Right: Wide Membership CTA Panel */}
          <div className="home-membership-cta">
            <div className="cta-icon-spark">✦</div>
            <h4>Your Extraordinary Stay Starts Here</h4>
            <p>
              Join our membership program and unlock exclusive rates, late check-outs, and personalized amenities.
            </p>
            <div className="cta-buttons-row">
              <button type="button" className="action-btn cta-btn-dark">Join Now</button>
              <button type="button" className="action-btn cta-btn-outline">Learn More</button>
            </div>
          </div>

        </div>

      </div>
    </>
  )
}

export default HomepageSection