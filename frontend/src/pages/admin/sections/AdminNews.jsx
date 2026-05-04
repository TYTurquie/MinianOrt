import { useState, useEffect } from 'react'
import { newsService } from '../../../services'
import '../Admin.css'

export default function AdminNews() {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    excerp: '',
    featured: false,
    image: null,
    imageUrl: '',
    publishedAt: new Date().toISOString().split('T')[0]
  })

  useEffect(() => {
    loadNews()
  }, [])

  const loadNews = async () => {
    try {
      setLoading(true)
      const response = await newsService.getAll()
      setNews(response.data || [])
    } catch (error) {
      alert('Error: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const submitData = {
        title: formData.title,
        content: formData.content,
        excerp: formData.excerp,
        featured: formData.featured,
        publishedAt: formData.publishedAt,
        image: formData.image
      }

      if (editingId) {
        await newsService.update(editingId, submitData)
      } else {
        await newsService.create(submitData)
      }
      resetForm()
      loadNews()
    } catch (error) {
      alert('Error: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (confirm('¿Eliminar esta noticia?')) {
      try {
        await newsService.delete(id)
        loadNews()
      } catch (error) {
        alert('Error: ' + error.message)
      }
    }
  }

  const handleEdit = (item) => {
    setFormData({
      title: item.title,
      content: item.content,
      excerp: item.excerp,
      featured: item.featured,
      image: null,
      imageUrl: item.imageUrl,
      publishedAt: new Date(item.publishedAt).toISOString().split('T')[0]
    })
    setEditingId(item.id)
    setShowForm(true)
  }

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      excerp: '',
      featured: false,
      image: null,
      imageUrl: '',
      publishedAt: new Date().toISOString().split('T')[0]
    })
    setEditingId(null)
    setShowForm(false)
  }

  return (
    <div className="admin-section">
      <div className="section-header">
        <h1>Gestionar Noticias</h1>
        <button className="primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancelar' : '+ Nueva Noticia'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="admin-form">
          <div className="form-group">
            <label>Título</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>Contenido</label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({...formData, content: e.target.value})}
              required
              rows="6"
            />
          </div>

          <div className="form-group">
            <label>Excerp (resumen corto)</label>
            <input
              type="text"
              value={formData.excerp}
              onChange={(e) => setFormData({...formData, excerp: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Fecha de Publicación</label>
            <input
              type="date"
              value={formData.publishedAt}
              onChange={(e) => setFormData({...formData, publishedAt: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Imagen</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFormData({...formData, image: e.target.files[0]})}
            />
          </div>

          <div className="form-group">
            <label>
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({...formData, featured: e.target.checked})}
              />
              Destacada
            </label>
          </div>

          <button type="submit" className="primary" disabled={loading}>
            {loading ? 'Guardando...' : editingId ? 'Actualizar' : 'Crear'}
          </button>
        </form>
      )}

      {loading && !showForm ? <p>Cargando...</p> : (
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Título</th>
                <th>Destacada</th>
                <th>Fecha</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {news.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.featured ? '✓' : '✗'}</td>
                  <td>{new Date(item.publishedAt).toLocaleDateString()}</td>
                  <td>
                    <button className="secondary" onClick={() => handleEdit(item)}>
                      Editar
                    </button>
                    <button
                      className="secondary"
                      onClick={() => handleDelete(item.id)}
                      style={{background: '#fee', color: '#c00'}}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
