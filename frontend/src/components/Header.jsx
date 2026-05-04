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
            <li><a href="/">Inicio</a></li>
            <li><a href="/#calendar">Calendario</a></li>
            <li><a href="/#news">Noticias</a></li>
            <li><a href="/admin/login">Admin</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
