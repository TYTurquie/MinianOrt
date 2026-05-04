import { useState, useEffect } from 'react'
import { videoService } from '../../../services'
import '../Admin.css'

export default function AdminVideos() {
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    videoUrl: '',
    type: 'youtube',
    thumbnailUrl: '',
    order: 0
  })

  useEffect(() => {
    loadVideos()
  }, [])

  const loadVideos = async () => {
    try {
      setLoading(true)
      const response = await videoService.getAll()
      setVideos(response.data || [])
    } catch (error) {
      alert('Error al cargar videos: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      if (editingId) {
        await videoService.update(editingId, formData)
        alert('Video actualizado')
      } else {
        await videoService.create(formData)
        alert('Video creado')
      }
      resetForm()
      loadVideos()
    } catch (error) {
      alert('Error: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (confirm('¿Eliminar este video?')) {
      try {
        await videoService.delete(id)
        loadVideos()
      } catch (error) {
        alert('Error: ' + error.message)
      }
    }
  }

  const handleEdit = (video) => {
    setFormData(video)
    setEditingId(video.id)
    setShowForm(true)
  }

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      videoUrl: '',
      type: 'youtube',
      thumbnailUrl: '',
      order: 0
    })
    setEditingId(null)
    setShowForm(false)
  }

  return (
    <div className="admin-section">
      <div className="section-header">
        <h1>Gestionar Videos</h1>
        <button className="primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancelar' : '+ Nuevo Video'}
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
            <label>Descripción</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Tipo de Video</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value})}
            >
              <option value="youtube">YouTube</option>
              <option value="vimeo">Vimeo</option>
              <option value="uploaded">Subido</option>
            </select>
          </div>

          <div className="form-group">
            <label>URL del Video</label>
            <input
              type="text"
              value={formData.videoUrl}
              onChange={(e) => setFormData({...formData, videoUrl: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>URL Miniatura</label>
            <input
              type="text"
              value={formData.thumbnailUrl}
              onChange={(e) => setFormData({...formData, thumbnailUrl: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Orden</label>
            <input
              type="number"
              value={formData.order}
              onChange={(e) => setFormData({...formData, order: parseInt(e.target.value)})}
            />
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
                <th>Tipo</th>
                <th>URL</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {videos.map((video) => (
                <tr key={video.id}>
                  <td>{video.title}</td>
                  <td>{video.type}</td>
                  <td><a href={video.videoUrl} target="_blank" rel="noreferrer">Ver</a></td>
                  <td>
                    <button className="secondary" onClick={() => handleEdit(video)}>
                      Editar
                    </button>
                    <button
                      className="secondary"
                      onClick={() => handleDelete(video.id)}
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
