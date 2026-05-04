import { useState, useEffect } from 'react'
import { hebcalService } from '../../../services'
import '../Admin.css'

export default function AdminHebcal() {
  const [config, setConfig] = useState(null)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    year: new Date().getFullYear(),
    geonameid: '3435910',
    showMajor: true,
    showMinor: true,
    showModern: false,
    showZmanim: true,
    daysInAdvance: 10
  })

  useEffect(() => {
    loadConfig()
  }, [])

  const loadConfig = async () => {
    try {
      setLoading(true)
      const response = await hebcalService.getConfig()
      setConfig(response.data)
      setFormData(response.data || formData)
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
      await hebcalService.updateConfig(formData)
      alert('Configuración actualizada')
      loadConfig()
    } catch (error) {
      alert('Error: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-section">
      <h1>Configuración del Calendario Hebreo</h1>

      <form onSubmit={handleSubmit} className="admin-form">
        <div className="form-row">
          <div className="form-group">
            <label>Año</label>
            <input
              type="number"
              value={formData.year}
              onChange={(e) => setFormData({...formData, year: parseInt(e.target.value)})}
            />
          </div>

          <div className="form-group">
            <label>Días en Avance</label>
            <input
              type="number"
              value={formData.daysInAdvance}
              onChange={(e) => setFormData({...formData, daysInAdvance: parseInt(e.target.value)})}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Geoname ID (Localidad)</label>
          <input
            type="text"
            value={formData.geonameid}
            onChange={(e) => setFormData({...formData, geonameid: e.target.value})}
          />
          <small>Por defecto: 3435910 (Buenos Aires)</small>
        </div>

        <fieldset>
          <legend>Eventos a Mostrar</legend>
          
          <div className="checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={formData.showMajor}
                onChange={(e) => setFormData({...formData, showMajor: e.target.checked})}
              />
              Festividades Mayores (Pesaj, Shavuot, etc.)
            </label>
          </div>

          <div className="checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={formData.showMinor}
                onChange={(e) => setFormData({...formData, showMinor: e.target.checked})}
              />
              Festividades Menores
            </label>
          </div>

          <div className="checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={formData.showModern}
                onChange={(e) => setFormData({...formData, showModern: e.target.checked})}
              />
              Festividades Modernas
            </label>
          </div>

          <div className="checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={formData.showZmanim}
                onChange={(e) => setFormData({...formData, showZmanim: e.target.checked})}
              />
              Zmanim (Horarios de Oración)
            </label>
          </div>
        </fieldset>

        <button type="submit" className="primary" disabled={loading}>
          {loading ? 'Guardando...' : 'Guardar Configuración'}
        </button>
      </form>

      {config && (
        <div className="config-info">
          <h3>Información Actual</h3>
          <p>Última actualización: {config.lastUpdated ? new Date(config.lastUpdated).toLocaleString() : 'Nunca'}</p>
        </div>
      )}
    </div>
  )
}
