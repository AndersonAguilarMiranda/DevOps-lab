import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getFlexis, getComplementarias, getFestivos } from '../api/api';

interface DetailViewProps {
  title: string;
  type: 'flexis' | 'complementarias' | 'festivos';
}

export default function DetailView({ title, type }: DetailViewProps) {
  const [datos, setDatos] = useState<any[]>([]);

  const cargarDatos = async () => {
    try {
      if (type === 'flexis') setDatos(await getFlexis());
      else if (type === 'complementarias') setDatos(await getComplementarias());
      else if (type === 'festivos') setDatos(await getFestivos());
    } catch (error) {
      console.error("Error al cargar datos", error);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, [type]);

  return (
    <>
      <div className="d-flex align-items-center mb-4">
        <Link to="/" className="btn btn-light border me-3 shadow-sm">
          &larr; Volver
        </Link>
        <h2 className="mb-0 fw-bold">{title}</h2>
      </div>

      <div className="card shadow-sm border-0 bg-white">
        <div className="card-body p-0">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              {type === 'flexis' && (
                <tr>
                  <th className="py-3 px-4">ID Trabajador</th>
                  <th>Mes</th>
                  <th>Año</th>
                  <th>Positivas</th>
                  <th>Negativas</th>
                  <th>Parc. Positivas</th>
                  <th>Parc. Negativas</th>
                </tr>
              )}
              {type === 'complementarias' && (
                <tr>
                  <th className="py-3 px-4">ID Trabajador</th>
                  <th>Año</th>
                  <th>Semana</th>
                  <th>Días Trabajados</th>
                </tr>
              )}
              {type === 'festivos' && (
                <tr>
                  <th className="py-3 px-4">ID Trabajador</th>
                  <th>Año</th>
                  <th>Mes</th>
                  <th>Días Festivos</th>
                </tr>
              )}
            </thead>
            <tbody>
              {datos.map((row: any, idx: number) => (
                <tr key={idx}>
                  <td className="px-4 fw-semibold">{row.trabajadorId}</td>

                  {type === 'flexis' && (
                    <>
                      <td>{row.mes}</td>
                      <td>{row.anio}</td>
                      <td className="text-success">{row.positivas}</td>
                      <td className="text-danger">{row.negativas}</td>
                      <td>{row.parcialesPositivas}</td>
                      <td>{row.parcialesNegativas}</td>
                    </>
                  )}
                  {type === 'complementarias' && (
                    <>
                      <td>{row.anio}</td>
                      <td>{row.semana}</td>
                      <td>{row.diasTrabajados}</td>
                    </>
                  )}
                  {type === 'festivos' && (
                    <>
                      <td>{row.anio}</td>
                      <td>{row.mes}</td>
                      <td>{row.diasFestivos}</td>
                    </>
                  )}
                </tr>
              ))}
              {datos.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center text-muted py-4">No hay datos cargados</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
