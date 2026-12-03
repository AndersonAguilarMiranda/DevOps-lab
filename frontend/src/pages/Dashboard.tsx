import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getUltimaCarga, getFlexis, getComplementarias, getFestivos } from '../api/api';
import { Clock, Calendar, Star, ArrowRight } from 'lucide-react';

export default function Dashboard() {
  const [fechas, setFechas] = useState({ flexis: 'Cargando...', complementarias: 'Cargando...', festivos: 'Cargando...' });
  const [topData, setTopData] = useState({ flexis: [], complementarias: [], festivos: [] });

  useEffect(() => {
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

        // Obtenemos los datos para simular el Top 3
        const dataFlexis = await getFlexis();
        const dataComp = await getComplementarias();
        const dataFest = await getFestivos();

        // Simulamos un Top 3 ordenando por algún campo (por ejemplo, positivas en flexis)
        setTopData({
          flexis: dataFlexis.sort((a: any, b: any) => b.positivas - a.positivas).slice(0, 3),
          complementarias: dataComp.sort((a: any, b: any) => b.diasTrabajados - a.diasTrabajados).slice(0, 3),
          festivos: dataFest.sort((a: any, b: any) => b.diasFestivos - a.diasFestivos).slice(0, 3),
        });
      } catch (e) {
        console.error(e);
      }
    };
    cargarDatos();
  }, []);

  const renderTable = (title: string, icon: any, data: any[], type: string) => (
    <div className="col-12 col-lg-4">
      <div className="card h-100 border-0 shadow-sm">
        <div className={`card-header bg-${type === 'flexis' ? 'primary' : type === 'complementarias' ? 'success' : 'warning'} bg-opacity-10 border-0 py-3 d-flex justify-content-between align-items-center`}>
          <h5 className="mb-0 fw-bold d-flex align-items-center gap-2">
            {icon} {title}
          </h5>
          <Link to={`/${type}`} className="text-decoration-none small fw-bold text-dark">Ver todos <ArrowRight size={14} /></Link>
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
                <tr><td colSpan={3} className="text-center py-4 text-muted">Sin datos</td></tr>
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
                      {type === 'flexis' ? `${row.positivas}h` : type === 'complementarias' ? `${row.diasTrabajados}d` : `${row.diasFestivos}d`}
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

  return (
    <>
      {/* HERO SECTION */}
      <div className="hero-section shadow-sm">
        <h1 className="hero-title mb-2">Panel de control</h1>
        <p className="text-muted fs-5 mb-0">Resumen general de la organización</p>
      </div>

      {/* TARJETAS RESUMEN */}
      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 h-100 border-start border-4 border-primary">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="text-muted fw-semibold mb-1">Flexis</h6>
                <h2 className="display-5 fw-bold mb-0 text-primary">1º</h2>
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
                <h2 className="display-5 fw-bold mb-0 text-success">1º</h2>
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
                <h2 className="display-5 fw-bold mb-0 text-warning">1º</h2>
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
        {renderTable('Clasificación de Flexis', <Clock size={20} />, topData.flexis, 'flexis')}
        {renderTable('Clasificación de Complementarias', <Calendar size={20} />, topData.complementarias, 'complementarias')}
        {renderTable('Clasificación de Festivos', <Star size={20} />, topData.festivos, 'festivos')}
      </div>
    </>
  );
}
