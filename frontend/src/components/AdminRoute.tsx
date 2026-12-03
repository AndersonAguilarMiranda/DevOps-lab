import { useState } from 'react';
import AdminPanel from '../pages/AdminPanel';
import Login from '../pages/Login';
import { cerrarSesion } from '../api/api';

export default function AdminRoute() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => !!localStorage.getItem('token')
  );

  const handleLogout = () => {
    cerrarSesion();
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return <AdminPanel onLogout={handleLogout} />;
}
