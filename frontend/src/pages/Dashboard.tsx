import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getUltimaCarga } from '../api/api';

export default function Dashboard() {
  const [fechas, setFechas] = useState({
    flexis: 'Cargando...',
    complementarias: 'Cargando...',
    festivos: 'Cargando...'
  });

  const stats = [
    { title: 'Flexis', path: '/flexis' },
    { title: 'Complementarias', path: '/complementarias' },
    { title: 'Festivos', path: '/festivos' },
  ];

  useEffect(() => {
    const cargarFechas = async () => {
      try {
        const f = await getUltimaCarga('flexis');
        const c = await getUltimaCarga('complementarias');
        const fe = await getUltimaCarga('festivos');

        setFechas({
          flexis: f.fecha ? new Date(f.fecha).toLocaleDateString() : 'Sin datos',
          complementarias: c.fecha ? new Date(c.fecha).toLocaleDateString() : 'Sin datos',
          festivos: fe.fecha ? new Date(fe.fecha).toLocaleDateString() : 'Sin datos',
        });
      } catch (e) {
        console.error("Error al cargar fechas", e);
      }
    };
    cargarFechas();
  }, []);

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h4 fw-bold text-dark mb-0">Panel de Trabajadores</h2>
      </div>

      {/* TARJETAS CLICABLES */}
      <div className="row g-3 mb-5">
        {stats.map((stat, index) => (
          <div className="col-12 col-md-4" key={index}>
            <Link to={stat.path} className="text-decoration-none">
              <div className="card border-0 shadow-sm h-100 card-hover bg-white">
                <div className="card-body p-4">
                  <h4 className="fw-bold text-dark mb-1">{stat.title}</h4>
                  <p className="text-muted small mb-0">
                    {stat.title === 'Flexis' ? `Última: ${fechas.flexis}` :
                     stat.title === 'Complementarias' ? `Última: ${fechas.complementarias}` :
                     `Última: ${fechas.festivos}`}
                  </p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}
