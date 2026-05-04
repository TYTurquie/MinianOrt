import { useState, useEffect } from 'react'
import { bannerService } from '../../../services'
import '../Admin.css'

export default function AdminBanners() {
  const [banners, setBanners] = useState([])
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    image: null,
    order: 0
  })

  useEffect(() => {
    loadBanners()
  }, [])

  const loadBanners = async () => {
    try {
      setLoading(true)
      const response = await bannerService.getAll()
      setBanners(response.data || [])
    } catch (error) {
      alert('Error al cargar banners: ' + error.message)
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
        description: formData.description,
        imageUrl: formData.imageUrl,
        order: formData.order,
        image: formData.image
      }

      if (editingId) {
        await bannerService.update(editingId, submitData)
        alert('Banner actualizado correctamente')
      } else {
        await bannerService.create(submitData)
        alert('Banner creado correctamente')
      }

      resetForm()
      loadBanners()
    } catch (error) {
      alert('Error: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (confirm('¿Estás seguro de eliminar este banner?')) {
      try {
        await bannerService.delete(id)
        alert('Banner eliminado')
        loadBanners()
      } catch (error) {
        alert('Error: ' + error.message)
      }
    }
  }

  const handleEdit = (banner) => {
    setFormData({
      title: banner.title,
      description: banner.description,
      imageUrl: banner.imageUrl,
      order: banner.order,
      image: null
    })
    setEditingId(banner.id)
    setShowForm(true)
  }

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      imageUrl: '',
      image: null,
      order: 0
    })
    setEditingId(null)
    setShowForm(false)
  }

  return (
    <div className="admin-section">
      <div className="section-header">
        <h1>Gestionar Banners</h1>
        <button className="primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancelar' : '+ Nuevo Banner'}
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
            <label>URL de Imagen</label>
            <input
              type="text"
              value={formData.imageUrl}
              onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>O subir imagen</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFormData({...formData, image: e.target.files[0]})}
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
                <th>Orden</th>
                <th>Imagen</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {banners.map((banner) => (
                <tr key={banner.id}>
                  <td>{banner.title}</td>
                  <td>{banner.order}</td>
                  <td>
                    {banner.imageUrl && (
                      <img src={banner.imageUrl} alt={banner.title} style={{maxHeight: '50px'}} />
                    )}
                  </td>
                  <td>
                    <button className="secondary" onClick={() => handleEdit(banner)}>
                      Editar
                    </button>
                    <button
                      className="secondary"
                      onClick={() => handleDelete(banner.id)}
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
