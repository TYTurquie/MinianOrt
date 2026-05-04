import './BannerCarousel.css'
import { useState, useEffect } from 'react'

export default function BannerCarousel({ banners = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (banners.length === 0) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [banners.length])

  if (banners.length === 0) {
    return <div className="banner-carousel empty">No hay banners disponibles</div>
  }

  const current = banners[currentIndex]

  return (
    <div className="banner-carousel">
      <div className="carousel-container">
        <img
          src={current.imageUrl}
          alt={current.title}
          className="carousel-image"
        />
        <div className="carousel-content">
          <h2>{current.title}</h2>
          {current.description && <p>{current.description}</p>}
        </div>
      </div>
      <div className="carousel-indicators">
        {banners.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  )
}
