import React, { useState } from 'react'

const galleryImages = [
  { id: 1, category: 'rooms', url: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=600&q=80', title: 'Deluxe Garden Suite' },
  { id: 2, category: 'dining', url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=600&q=80', title: 'Signature Restaurant' },
  { id: 3, category: 'amenities', url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80', title: 'Infinity Pool' },
  { id: 4, category: 'events', url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80', title: 'Grand Ballroom' },
  { id: 5, category: 'rooms', url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80', title: 'Executive Ocean View' },
  { id: 6, category: 'dining', url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80', title: 'Gourmet Dinner Plating' },
  { id: 7, category: 'amenities', url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80', title: 'Wellness Spa Sanctuary' },
  { id: 8, category: 'events', url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=600&q=80', title: 'Lakeside Reception' },
]

function GallerySection() {
  const [filter, setFilter] = useState('all')

  const filteredImages = filter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter)

  return (
    <>
      <div className="events-header-container" style={{ marginBottom: '10px' }}>
        <h3 className="section-title" style={{ fontSize: '1.8rem', margin: '0 0 8px' }}>Resort Gallery</h3>
        <p style={{ color: '#5e7075', margin: 0, fontSize: '0.95rem' }}>
          Browse our high-resolution imagery showcasing our premium accommodations, pristine gardens, and activities.
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div className="gallery-filter-bar">
        {['all', 'rooms', 'dining', 'amenities', 'events'].map((cat) => (
          <button
            key={cat}
            type="button"
            className={`gallery-filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry Style Grid */}
      <div className="gallery-grid">
        {filteredImages.map((img) => (
          <div key={img.id} className="gallery-item">
            <div 
              className="gallery-img" 
              style={{ backgroundImage: `url('${img.url}')` }}
            />
            <div className="gallery-overlay">
              <span>{img.title}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default GallerySection