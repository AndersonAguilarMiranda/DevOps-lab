import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Moon, Sun, Search, User } from 'lucide-react';

export default function Layout() {
  const [darkMode, setDarkMode] = useState(false);
  const location = useLocation();

  const toggleTheme = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.documentElement.setAttribute('data-bs-theme', newMode ? 'dark' : 'light');
  };

  const isActive = (path: string) => location.pathname === path ? 'active' : '';

  return (
    <div className="d-flex flex-column min-vh-100 bg-body">
      <header className="dmz-navbar px-4 py-3 shadow-sm sticky-top">
        <div className="container-fluid d-flex align-items-center justify-content-between">

          {/* LOGO Y ENLACES */}
          <div className="d-flex align-items-center gap-4">
            {/* Quitamos el estilo de enlace (text-decoration-none) para que no tenga fondo blanco al pasar el ratón */}
            <Link
  to="/"
  className="d-flex align-items-center gap-2 text-white fw-bold fs-4 logo-link"
  style={{ textDecoration: 'none', backgroundColor: 'transparent' }}
>
  <img src="/logo.png" alt="DMZ2 Logo" style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
  DMZ2
            </Link>

            <nav className="d-none d-md-flex align-items-center gap-2 ms-4">
              <Link to="/" className={`text-white text-decoration-none px-3 py-2 rounded ${isActive('/')}`}>Inicio</Link>
              <Link to="/flexis" className={`text-white text-decoration-none px-3 py-2 rounded ${isActive('/flexis')}`}>Flexis</Link>
              <Link to="/complementarias" className={`text-white text-decoration-none px-3 py-2 rounded ${isActive('/complementarias')}`}>Complementarias</Link>
              <Link to="/festivos" className={`text-white text-decoration-none px-3 py-2 rounded ${isActive('/festivos')}`}>Festivos</Link>
            </nav>
          </div>

          {/* ACCIONES DE LA DERECHA (Sin duplicados) */}
          <div className="d-flex align-items-center gap-3">

            <div className="position-relative d-none d-lg-block">
              <Search size={18} className="position-absolute text-muted" style={{ left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              <input type="search" className="form-control bg-white bg-opacity-10 border-0 text-white ps-5" placeholder="Buscar..." style={{ width: '250px' }} />
            </div>

            <button onClick={toggleTheme} className="btn btn-link text-white p-0">
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* UN SOLO ICONO DE USUARIO */}
            <Link to="/admin" className="d-flex align-items-center gap-2 ms-2 text-decoration-none" title="Acceso Administración">
              <div className="bg-white bg-opacity-25 rounded-circle p-2 d-flex align-items-center justify-content-center transition-all hover-bg-white">
                <User size={20} className="text-white" />
              </div>
            </Link>
          </div>

        </div>
      </header>

      <main className="container-fluid py-4 px-4 flex-grow-1">
        <Outlet />
      </main>

      <footer className="bg-body border-top py-3 mt-auto">
        <div className="container-fluid px-4 d-flex justify-content-between align-items-center text-muted small">
          <span>&copy; {new Date().getFullYear()} DMZ2 Delivery Station</span>
          <span>DevOps Portfolio</span>
        </div>
      </footer>
    </div>
  );
}
