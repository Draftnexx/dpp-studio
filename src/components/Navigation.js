import './Navigation.css';

export default function Navigation() {
  return (
    <nav className="app-nav">
      <ul className="nav-list">
        <li>
          <a href="/" className="nav-link" aria-current="page">
            <span className="nav-icon">🏠</span>
            <span className="nav-text">Home</span>
          </a>
        </li>
        <li>
          <a href="/products" className="nav-link">
            <span className="nav-icon">📦</span>
            <span className="nav-text">Produkte</span>
          </a>
        </li>
        <li>
          <a href="/about" className="nav-link">
            <span className="nav-icon">ℹ️</span>
            <span className="nav-text">Über</span>
          </a>
        </li>
        <li>
          <a href="/contact" className="nav-link">
            <span className="nav-icon">📧</span>
            <span className="nav-text">Kontakt</span>
          </a>
        </li>
      </ul>
    </nav>
  );
}
