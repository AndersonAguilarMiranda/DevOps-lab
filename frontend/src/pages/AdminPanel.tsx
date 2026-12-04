import { Link } from 'react-router-dom';
import { ArrowLeft, Upload, UserPlus, LogOut } from 'lucide-react';
import { useState } from 'react';
import { crearTrabajadoresEnMasa } from '../api/api';

export default function AdminPanel({ onLogout }: { onLogout: () => void }) {
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [idsInput, setIdsInput] = useState('');

  const handleBulkCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idsInput.trim()) return;

    setIsUploading(true);
    setMessage({ type: '', text: '' });

    // Convertimos el texto en un array de números, quitando espacios y comas extra
    const ids = idsInput
      .split(/[\n,]+/)
      .map(id => id.trim())
      .filter(id => id !== '')
      .map(id => Number(id));

    try {
      const response = await crearTrabajadoresEnMasa(ids);
      setMessage({ type: 'success', text: response });
      setIdsInput(''); // Limpiamos el cuadro de texto
    } catch (error: any) {
      setMessage({ type: 'danger', text: error.message || 'Error al crear trabajadores' });
    } finally {
      setIsUploading(false);
    }
  };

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

      <main className="container py-5 flex-grow-1" style={{ maxWidth: '900px' }}>
        <div className="row g-4">

          {/* TARJETA 1: CARGAR DATOS (FLEXIS, COMPLES, FESTIVOS) */}
          <div className="col-md-6">
            <div className="card shadow-sm border-0 h-100 text-center p-5 bg-white">
              <Upload size={48} className="text-primary mx-auto mb-3" />
              <h3 className="h5 fw-bold">Cargar Datos</h3>
              <p className="text-muted mb-4">Sube los archivos de Flexis, Complementarias y Festivos.</p>
              <Link to="/admin/cargas" className="btn btn-primary mt-auto w-100 py-2 fw-semibold">Ir a Cargas</Link>
            </div>
          </div>

          {/* TARJETA 2: CREAR TRABAJADORES EN MASA */}
          <div className="col-md-6">
            <div className="card shadow-sm border-0 h-100 text-center p-5 bg-white">
              <UserPlus size={48} className="text-success mx-auto mb-3" />
              <h3 className="h5 fw-bold">Gestionar Plantilla</h3>
              <p className="text-muted mb-3 small">Pega los IDs separados por comas o saltos de línea.</p>

              <form onSubmit={handleBulkCreate} className="mt-auto">
                <textarea
                  className="form-control mb-3 bg-light border-0"
                  rows={5}
                  placeholder="112747091, 200579527, 200667234..."
                  value={idsInput}
                  onChange={(e) => setIdsInput(e.target.value)}
                  disabled={isUploading}
                />
                <button type="submit" className="btn btn-success w-100 fw-semibold" disabled={isUploading || !idsInput.trim()}>
                  {isUploading ? 'Guardando...' : 'Añadir Trabajadores'}
                </button>
              </form>

              {message.text && (
                <div className={`alert alert-${message.type} mt-3 mb-0 py-2 small`}>
                  {message.text}
                </div>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
