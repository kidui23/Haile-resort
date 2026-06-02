import React, { useState } from 'react'

const roomsData = [
  {
    id: 'deluxe',
    title: 'Deluxe Garden',
    badge: 'Best Value',
    badgeClass: 'badge-pink',
    img: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=600&q=80',
    amenities: ['Free WiFi', 'AC Room', 'Private Patio'],
    price: 'ETB 14,500',
    btnClass: 'arrow-teal',
  },
  {
    id: 'executive',
    title: 'Executive Rift',
    badge: 'Top Rated',
    badgeClass: 'badge-teal',
    img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80',
    amenities: ['Rift View', 'Premium Bar', 'King Bed'],
    price: 'ETB 19,800',
    btnClass: 'arrow-teal',
  },
  {
    id: 'presidential',
    title: 'Presidential Villa',
    badge: 'Exclusive',
    badgeClass: 'badge-black',
    img: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=600&q=80',
    amenities: ['Private Pool', 'Butler Service', 'Full Kitchen'],
    price: 'ETB 45,000',
    btnClass: 'arrow-black',
  },
]

function RoomsSection() {
  const [bookingRoom, setBookingRoom] = useState(null) // Modal toggle state
  const [bookingSuccess, setBookingSuccess] = useState(false)

  const handleOpenBooking = (room) => {
    setBookingRoom(room)
    setBookingSuccess(false)
  }

  const handleConfirmBooking = (e) => {
    e.preventDefault()
    setBookingSuccess(true)
    setTimeout(() => {
      setBookingRoom(null)
    }, 2000)
  }

  return (
    <>
      {/* Premium Stays Header */}
      <div className="rooms-header-container" style={{ textAlign: 'center', marginBottom: '15px' }}>
        <p className="eyebrow" style={{ color: '#c8a27c', letterSpacing: '0.15em', fontWeight: 'bold', margin: '0 0 6px' }}>LUXURY STAYS</p>
        <h3 className="section-title" style={{ fontSize: '2.4rem', fontWeight: '700', color: '#021b27', margin: '0 0 10px' }}>
          Our Sanctuary of Comfort
        </h3>
        <p style={{ color: '#5e7075', margin: '0 auto', maxWidth: '640px', fontSize: '0.98rem', lineHeight: '1.6' }}>
          Experience the perfect blend of modern luxury and traditional Ethiopian hospitality across our curated selection of premium suites.
        </p>
      </div>

      <div className="offers-grid">
        {roomsData.map((room) => (
          <article key={room.id} className="room-card-premium">
            <div 
              className="room-img" 
              style={{ backgroundImage: `url('${room.img}')` }}
            >
              <span className={`room-badge-custom ${room.badgeClass}`}>{room.badge}</span>
            </div>
            
            <div className="room-body">
              <h4 className="room-title-new">{room.title}</h4>
              
              {/* Custom Amenity Badge List matching Mockup */}
              <div className="amenity-badges-list">
                {room.amenities.map((amenity, i) => (
                  <span key={i} className="amenity-badge-item">
                    <span className="dot">•</span> {amenity}
                  </span>
                ))}
              </div>

              <div className="room-footer" style={{ borderTop: '1px solid #f2f6f8', paddingTop: '20px' }}>
                <div className="room-price-new">
                  <span className="price-starting">STARTING FROM</span>
                  <div className="price-value">{room.price} <span className="price-night">/ night</span></div>
                </div>
                
                {/* Circular Booking Button */}
                <button 
                  type="button" 
                  className={`circular-arrow-btn ${room.btnClass}`}
                  onClick={() => handleOpenBooking(room)}
                  title={`Book ${room.title}`}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Booking Confirmation Modal Overlay */}
      {bookingRoom && (
        <div className="modal-backdrop">
          <div className="modal-card">
            {!bookingSuccess ? (
              <>
                <h3>Request Reservation</h3>
                <p style={{ color: '#5e7075', fontSize: '0.9rem', marginBottom: '20px' }}>
                  You are holding a reservation query for the **{bookingRoom.title}** ({bookingRoom.price} / night).
                </p>
                <form onSubmit={handleConfirmBooking}>
                  <div className="booking-field" style={{ marginBottom: '16px' }}>
                    <label>Full Name</label>
                    <input type="text" placeholder="Abebe Mengesha" required />
                  </div>
                  <div className="booking-field" style={{ marginBottom: '20px' }}>
                    <label>Check-in Date</label>
                    <input type="date" defaultValue="2025-10-12" required />
                  </div>
                  <div style={{ display: 'flex', gap: '15px' }}>
                    <button 
                      type="button" 
                      className="action-btn" 
                      style={{ background: '#f5f5f5', color: '#5e7075', flex: 1 }}
                      onClick={() => setBookingRoom(null)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="action-btn" style={{ flex: 1 }}>
                      Confirm Hold
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{ fontSize: '3rem', color: '#2e7d32', marginBottom: '15px' }}>✓</div>
                <h3>Reservation Inquiry Sent</h3>
                <p style={{ color: '#5e7075', fontSize: '0.9rem' }}>
                  Your request has been saved. Our front desk manager will contact you shortly.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default RoomsSection