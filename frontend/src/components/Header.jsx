import { Link } from 'react-router-dom'
import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>Minian de Ort</h1>
        </div>
        <nav className="nav">
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><a href="/#calendar">Calendario</a></li>
            <li><a href="/#news">Noticias</a></li>
            <li><Link to="/admin/login">Admin</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
