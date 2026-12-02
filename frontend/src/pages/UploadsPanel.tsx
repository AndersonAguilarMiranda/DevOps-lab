import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { subirCsvFlexis, subirCsvComplementarias, subirCsvFestivos } from '../api/api';

export default function UploadsPanel() {
  const [uploading, setUploading] = useState<string | null>(null);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(type);
    setMessage({ type: '', text: '' });

    try {
      let res = '';
      if (type === 'flexis') res = await subirCsvFlexis(file);
      else if (type === 'complementarias') res = await subirCsvComplementarias(file);
      else if (type === 'festivos') res = await subirCsvFestivos(file);

      setMessage({ type: 'success', text: res });
    } catch (error: any) {
      setMessage({ type: 'danger', text: error.message });
    } finally {
      setUploading(null);
    }
  };

  const renderUploader = (type: string, title: string) => (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body p-4">
        <h5 className="fw-bold mb-3">{title}</h5>
        <input
          type="file"
          accept=".csv"
          className="form-control"
          onChange={(e) => handleUpload(e, type)}
          disabled={uploading !== null}
        />
        {uploading === type && <small className="text-primary mt-2 d-block">Subiendo...</small>}
      </div>
    </div>
  );

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <header className="navbar navbar-light bg-white border-bottom px-4 py-3 shadow-sm">
        <div className="d-flex align-items-center gap-3">
          <Link to="/admin" className="btn btn-light"><ArrowLeft size={18} /></Link>
          <h1 className="h5 mb-0 fw-bold">Subida de Archivos CSV</h1>
        </div>
      </header>

      <main className="container py-5 flex-grow-1" style={{ maxWidth: '800px' }}>
        {message.text && (
          <div className={`alert alert-${message.type} mb-4`}>{message.text}</div>
        )}

        {renderUploader('flexis', 'Cargar CSV de Flexis')}
        {renderUploader('complementarias', 'Cargar CSV de Complementarias')}
        {renderUploader('festivos', 'Cargar CSV de Festivos')}
      </main>
    </div>
  );
}
