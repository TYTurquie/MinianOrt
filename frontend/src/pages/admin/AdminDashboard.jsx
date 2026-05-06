import { NavLink, Routes, Route, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import AdminBanners from './sections/AdminBanners'
import AdminVideos from './sections/AdminVideos'
import AdminNews from './sections/AdminNews'
import AdminHebcal from './sections/AdminHebcal'
import './AdminDashboard.css'

export default function AdminDashboard() {
  const { logout, admin } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <h2>Admin Panel</h2>
          {admin && <p className="admin-name">{admin.fullName || admin.email}</p>}
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/admin" end className="nav-item">
            📊 Dashboard
          </NavLink>
          <NavLink to="/admin/banners" className="nav-item">
            🖼️ Banners
          </NavLink>
          <NavLink to="/admin/videos" className="nav-item">
            🎬 Videos
          </NavLink>
          <NavLink to="/admin/news" className="nav-item">
            📰 Noticias
          </NavLink>
          <NavLink to="/admin/hebcal" className="nav-item">
            📅 Calendario
          </NavLink>
        </nav>

        <button onClick={handleLogout} className="logout-btn">
          🚪 Cerrar sesión
        </button>
      </aside>

      <main className="admin-content">
        <Routes>
          <Route path="/" element={<AdminDashboardHome />} />
          <Route path="/banners" element={<AdminBanners />} />
          <Route path="/videos" element={<AdminVideos />} />
          <Route path="/news" element={<AdminNews />} />
          <Route path="/hebcal" element={<AdminHebcal />} />
        </Routes>
      </main>
    </div>
  )
}

function AdminDashboardHome() {
  return (
    <div className="dashboard-home">
      <h1>Panel de Control</h1>
      <p>Bienvenido al panel de administración de Minian de Ort</p>
      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Banners</h3>
          <p>Gestiona las imágenes y banners principales</p>
        </div>
        <div className="dashboard-card">
          <h3>Multimedia</h3>
          <p>Administra videos y reels destacados</p>
        </div>
        <div className="dashboard-card">
          <h3>Noticias</h3>
          <p>Crea y edita contenido de noticias</p>
        </div>
        <div className="dashboard-card">
          <h3>Calendario</h3>
          <p>Configura parámetros del calendario hebreo</p>
        </div>
      </div>
    </div>
  )
}
