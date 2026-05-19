import { Link } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import { bannerService, videoService, newsService, hebcalService } from '../services'
import Header from '../components/Header'
import Footer from '../components/Footer'
import BannerCarousel from '../components/BannerCarousel'
import './HomePage.css'
import { useEffect, useState } from 'react'

export default function HomePage() {
  const [news, setNews] = useState([])
  const [videos, setVideos] = useState([])
  const [banners, setBanners] = useState([])
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState(null)
  const { data: calendarData, loading: calendarLoading, error: calendarError } = useFetch(hebcalService.getCalendar)

  useEffect(() => {
    const loadContent = async () => {
      try {
        setLoading(true)
        const [bannerRes, videoRes, newsRes] = await Promise.all([
          bannerService.getAll(),
          videoService.getAll(),
          newsService.getFeatured()
        ])

        setBanners(bannerRes.data || [])
        setVideos(videoRes.data || [])
        setNews(newsRes.data || [])
      } catch (error) {
        setFetchError(error.response?.data?.error || error.message)
      } finally {
        setLoading(false)
      }
    }

    loadContent()
  }, [])

  return (
    <>
      <Header />
      <div className="home-page">
        <BannerCarousel banners={banners} />

        {fetchError && (
          <section className="section about-section">
            <div className="container">
              <p style={{ color: 'red', textAlign: 'center' }}>
                Error cargando contenido: {fetchError}
              </p>
            </div>
          </section>
        )}

        <section className="section about-section">
          <div className="container">
            <h2>Bienvenido a Minian de Ort</h2>
            <p>
              Somos una comunidad judía dedicada a preservar nuestras tradiciones, valores y conexión con la fe.
              Nos reunimos regularmente para orar, estudiar y compartir momentos importantes de nuestra vida.
            </p>
            <div className="about-grid">
              <div className="about-card">
                <h3>🙏 Tradición</h3>
                <p>Mantenemos vivas las tradiciones judías ancestrales</p>
              </div>
              <div className="about-card">
                <h3>👥 Comunidad</h3>
                <p>Formamos una familia unida en valores compartidos</p>
              </div>
              <div className="about-card">
                <h3>📚 Estudio</h3>
                <p>Profundizamos en el conocimiento de nuestra fe</p>
              </div>
            </div>
          </div>
        </section>

        <section id="calendar" className="section calendar-section">
          <div className="container">
            <h2>Calendario Hebreo</h2>
            {calendarData && calendarData.events ? (
              <div className="calendar-container">
                <p>Próximos eventos hebreos y zmanim</p>
                <div className="events-list">
                  {calendarData.events.slice(0, 10)?.map((event, idx) => (
                    <div key={idx} className="event-item">
                      <span className="event-date">{event.date}</span>
                      <span className="event-title">{event.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : calendarError ? (
              <p style={{ color: 'red' }}>Error cargando el calendario: {calendarError}</p>
            ) : (
              <p>Cargando evento del calendario...</p>
            )}
          </div>
        </section>

        {videos?.length > 0 && (
          <section className="section videos-section">
            <div className="container">
              <h2>Multimedia</h2>
              <div className="videos-grid">
                {videos?.map((video) => (
                  <div key={video.id} className="video-card">
                    <div className="video-thumb">
                      {video.type === 'youtube' ? (
                        <iframe
                          width="100%"
                          height="250"
                          src={`https://www.youtube.com/embed/${extractYoutubeId(video.videoUrl)}`}
                          frameBorder="0"
                          allowFullScreen
                          title={video.title}
                        />
                      ) : (
                        <img
                          src={video.thumbnailUrl || '/default-video.jpg'}
                          alt={video.title}
                        />
                      )}
                    </div>
                    <h3>{video.title}</h3>
                    {video.description && <p>{video.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {news?.length > 0 && (
          <section id="news" className="section news-section">
            <div className="container">
              <h2>Noticias Destacadas</h2>
              <div className="news-grid">
                {news?.map((item) => (
                  <article key={item.id} className="news-card">
                    {item.imageUrl && (
                      <div className="news-image">
                        <img src={item.imageUrl} alt={item.title} />
                      </div>
                    )}
                    <div className="news-content">
                      <h3>{item.title}</h3>
                    <p>
                        {item.excerpt || (item.content ? item.content.substring(0, 150) : '')}
                          ...
                    </p>
                      <Link to={`/news/${item.id}`} className="read-more">
                        Leer más →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
      <Footer />
    </>
  )
}

function extractYoutubeId(url) {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^\&\?\/\r\n]+)/);
  return match ? match[1] : '';
}
