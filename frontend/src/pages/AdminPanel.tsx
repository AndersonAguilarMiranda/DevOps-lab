import { Link } from 'react-router-dom';
import { ArrowLeft, Upload, UserPlus, LogOut } from 'lucide-react';

interface AdminPanelProps {
  onLogout: () => void;
}

export default function AdminPanel({ onLogout }: AdminPanelProps) {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <header className="navbar navbar-light bg-white border-bottom px-4 py-3 shadow-sm">
        <div className="d-flex align-items-center gap-3">
          <Link to="/" className="btn btn-light"><ArrowLeft size={18} /></Link>
          <h1 className="h5 mb-0 fw-bold">Panel de Administración</h1>
        </div>
        <button onClick={onLogout} className="btn btn-outline-danger btn-sm d-flex align-items-center gap-2">
          <LogOut size={16} /> Cerrar Sesión
        </button>
      </header>

      <main className="container py-5 flex-grow-1">
        <div className="row g-4">
          <div className="col-md-6">
            <div className="card shadow-sm border-0 h-100 text-center p-5">
              <Upload size={48} className="text-primary mx-auto mb-3" />
              <h3 className="h5 fw-bold">Cargar CSVs</h3>
              <p className="text-muted">Sube los archivos de Flexis, Complementarias y Festivos.</p>
              <Link to="/admin/cargas" className="btn btn-primary mt-auto">Ir a Cargas</Link>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card shadow-sm border-0 h-100 text-center p-5">
              <UserPlus size={48} className="text-success mx-auto mb-3" />
              <h3 className="h5 fw-bold">Gestionar Trabajadores</h3>
              <p className="text-muted">Añade nuevos IDs de trabajadores a la plantilla.</p>
              <button className="btn btn-success mt-auto">Añadir Trabajador</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
