import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { newsService } from '../services'
import './HomePage.css'

export default function NewsPage() {
  const { id } = useParams()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadArticle = async () => {
      try {
        const response = await newsService.getById(id)
        setArticle(response.data)
      } catch (err) {
        setError(err.response?.data?.error || err.message)
      } finally {
        setLoading(false)
      }
    }
    loadArticle()
  }, [id])

  if (loading) {
    return <div className="news-page container"><p>Cargando noticia...</p></div>
  }

  if (error || !article) {
    return (
      <div className="news-page container">
        <p>No se pudo cargar la noticia.</p>
        <p>{error}</p>
        <Link to="/">Volver al inicio</Link>
      </div>
    )
  }

  return (
    <div className="news-page container">
      <article className="news-detail">
        <h1>{article.title}</h1>
        <p className="news-meta">Publicado el {new Date(article.publishedAt).toLocaleDateString()}</p>
        {article.imageUrl && <img src={article.imageUrl} alt={article.title} className="news-detail-image" />}
        <div className="news-detail-content">
          <p>{article.content}</p>
        </div>
        <Link to="/" className="primary">Volver al inicio</Link>
      </article>
    </div>
  )
}
