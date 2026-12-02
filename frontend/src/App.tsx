import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import DetailView from './pages/DetailView';
import AdminRoute from './components/AdminRoute';
import UploadsPanel from './pages/UploadsPanel';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* LAYOUT PRINCIPAL (Público - Empleados) */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="flexis" element={<DetailView title="Detalle de Flexis" type="flexis" />} />
          <Route path="complementarias" element={<DetailView title="Detalle de Complementarias" type="complementarias" />} />
          <Route path="festivos" element={<DetailView title="Detalle de Festivos" type="festivos" />} />
        </Route>

        {/* RUTA DE ADMIN (Protegida internamente) */}
        <Route path="/admin" element={<AdminRoute />} />
        <Route path="/admin/cargas" element={<UploadsPanel />} />

        {/* Redirección por defecto */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
