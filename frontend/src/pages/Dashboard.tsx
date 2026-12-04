import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getUltimaCarga, getTopFlexis, getTopComplementarias, getTopFestivos } from '../api/api';
import { Clock, Calendar, Star, ArrowRight } from 'lucide-react';

export default function Dashboard() {
  const [fechas, setFechas] = useState({ flexis: '...', complementarias: '...', festivos: '...' });
  const [topData, setTopData] = useState<any>({ flexis: [], complementarias: [], festivos: [] });
  const [loading, setLoading] = useState(true);

  const cargarDatos = async () => {
    try {
      const f = await getUltimaCarga('flexis');
      const c = await getUltimaCarga('complementarias');
      const fe = await getUltimaCarga('festivos');
      setFechas({
        flexis: f.fecha ? new Date(f.fecha).toLocaleDateString() : 'Sin datos',
        complementarias: c.fecha ? new Date(c.fecha).toLocaleDateString() : 'Sin datos',
        festivos: fe.fecha ? new Date(fe.fecha).toLocaleDateString() : 'Sin datos',
      });

      const topFlexis = await getTopFlexis();
      const topComp = await getTopComplementarias();
      const topFest = await getTopFestivos();

      setTopData({
        flexis: topFlexis,
        complementarias: topComp,
        festivos: topFest,
      });
    } catch (error) {
      console.error("Error cargando datos del dashboard:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  if (loading) return <div className="text-center py-5">Cargando panel de control...</div>;

  // Función auxiliar para obtener el valor de la propiedad según el tipo
  const getValue = (row: any, type: string) => {
    if (type === 'flexis') return `${row.positivas}h`;
    if (type === 'complementarias') return `${row.diasTrabajados}d`;
    return `${row.diasFestivos}d`;
  };

  const renderTable = (title: string, icon: any, data: any[], type: string, path: string) => {
    const color = type === 'flexis' ? 'primary' : type === 'complementarias' ? 'success' : 'warning';
    return (
      <div className="col-12 col-lg-4">
        <div className="card h-100 border-0 shadow-sm">
          <div className={`card-header bg-${color} bg-opacity-10 border-0 py-3 d-flex justify-content-between align-items-center`}>
            <h5 className="mb-0 fw-bold d-flex align-items-center gap-2">
              {icon} {title}
            </h5>
            <Link to={path} className="text-decoration-none small fw-bold text-dark">Ver todos <ArrowRight size={14} /></Link>
          </div>
          <div className="card-body p-0">
            <table className="table table-hover mb-0">
              <thead>
                <tr>
                  <th className="ps-4">Pos.</th>
                  <th>Trabajador</th>
                  <th className="text-end pe-4">Total</th>
                </tr>
              </thead>
              <tbody>
                {data.length === 0 ? (
                  <tr><td colSpan={3} className="text-center py-4 text-muted">No hay datos cargados</td></tr>
                ) : (
                  data.map((row, index) => (
                    <tr key={index}>
                      <td className="ps-4">
                        <span className={`badge rounded-pill bg-${index === 0 ? 'warning' : index === 1 ? 'secondary' : 'danger'} bg-opacity-25 text-dark`}>
                          {index + 1}
                        </span>
                      </td>
                      <td className="fw-medium">Trabajador {row.trabajadorId}</td>
                      <td className="text-end pe-4 fw-bold">
                        {getValue(row, type)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* HERO SECTION */}
      <div className="hero-section shadow-sm mb-5">
        <h1 className="hero-title mb-2">Panel de control</h1>
        <p className="text-muted fs-5 mb-0">Resumen general de la organización</p>
      </div>

      {/* TARJETAS RESUMEN (Con datos reales) */}
      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 h-100 border-start border-4 border-primary">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="text-muted fw-semibold mb-1">Flexis</h6>
                <h2 className="display-5 fw-bold mb-0 text-primary">
                  {topData.flexis && topData.flexis.length > 0 ? `ID ${topData.flexis[0].trabajadorId}` : '---'}
                </h2>
                <small className="text-muted">Mayor saldo ({fechas.flexis})</small>
              </div>
              <div className="bg-primary bg-opacity-10 p-3 rounded-circle">
                <Clock size={32} className="text-primary" />
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 h-100 border-start border-4 border-success">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="text-muted fw-semibold mb-1">Complementarias</h6>
                <h2 className="display-5 fw-bold mb-0 text-success">
                  {topData.complementarias && topData.complementarias.length > 0 ? `ID ${topData.complementarias[0].trabajadorId}` : '---'}
                </h2>
                <small className="text-muted">Mayor número de días ({fechas.complementarias})</small>
              </div>
              <div className="bg-success bg-opacity-10 p-3 rounded-circle">
                <Calendar size={32} className="text-success" />
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 h-100 border-start border-4 border-warning">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="text-muted fw-semibold mb-1">Festivos</h6>
                <h2 className="display-5 fw-bold mb-0 text-warning">
                  {topData.festivos && topData.festivos.length > 0 ? `ID ${topData.festivos[0].trabajadorId}` : '---'}
                </h2>
                <small className="text-muted">Mayor número de días ({fechas.festivos})</small>
              </div>
              <div className="bg-warning bg-opacity-10 p-3 rounded-circle">
                <Star size={32} className="text-warning" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TABLAS TOP 3 */}
      <div className="row g-4">
        {renderTable('Clasificación de Flexis', <Clock size={20} />, topData.flexis || [], 'flexis', '/flexis')}
        {renderTable('Clasificación de Complementarias', <Calendar size={20} />, topData.complementarias || [], 'complementarias', '/complementarias')}
        {renderTable('Clasificación de Festivos', <Star size={20} />, topData.festivos || [], 'festivos', '/festivos')}
      </div>
    </>
  );
}
