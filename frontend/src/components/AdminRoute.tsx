import { useState } from 'react';
import AdminPanel from '../pages/AdminPanel';
import Login from '../pages/Login';

export default function AdminRoute() {
  // Inicializamos el estado leyendo si ya hay un rol guardado
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem('role') === 'ADMIN'
  );

  const handleLogout = () => {
    localStorage.removeItem('role'); // Borramos la "sesión"
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return <AdminPanel onLogout={handleLogout} />;
}
