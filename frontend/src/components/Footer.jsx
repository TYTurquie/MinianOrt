import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Minian de Ort</h3>
          <p>Comunidad Judía dedicada a preservar nuestras tradiciones</p>
        </div>
        <div className="footer-section">
          <h3>Enlaces</h3>
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><a href="/#calendar">Calendario</a></li>
            <li><a href="/#news">Noticias</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Contacto</h3>
          <p>Email: info@minianort.com</p>
          <p>Teléfono: +34 123 456 789</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Minian de Ort. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
