const API_URL = 'http://localhost:8080/api/trabajadores';

// --- GESTIÓN DEL TOKEN ---
export const guardarToken = (token: string) => {
  localStorage.setItem('token', token);
};

export const obtenerToken = () => {
  return localStorage.getItem('token');
};

export const cerrarSesion = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
};

export interface Trabajador {
  id: number;
}

export const getTrabajadores = async (): Promise<Trabajador[]> => {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error('Error al cargar trabajadores');
  return response.json();
};

export const crearTrabajador = async (id: number): Promise<Trabajador> => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id }),
  });
  if (!response.ok) throw new Error('Error al crear trabajador');
  return response.json();
};

export const getUltimaCarga = async (tipo: string) => {
  const response = await fetch(`http://localhost:8080/api/historial/${tipo}`);
  if (!response.ok) throw new Error('Error al cargar la fecha');
  return response.json();
};

// --- SUBIDA DE CSVs (AHORA CON TOKEN) ---
export const subirCsvFlexis = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  const token = obtenerToken();

  const response = await fetch('http://localhost:8080/api/flexis/upload', {
    method: 'POST',
    body: formData,
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'Error al subir el archivo');
  }
  return response.text();
};

export const subirCsvComplementarias = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  const token = obtenerToken();

  const response = await fetch('http://localhost:8080/api/complementarias/upload', {
    method: 'POST',
    body: formData,
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'Error al subir el archivo');
  }
  return response.text();
};

export const subirCsvFestivos = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  const token = obtenerToken();

  const response = await fetch('http://localhost:8080/api/festivos/upload', {
    method: 'POST',
    body: formData,
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'Error al subir el archivo');
  }
  return response.text();
};

// --- LECTURA DE DATOS (AHORA CON TOKEN) ---
export const getFlexis = async () => {
  const token = obtenerToken();
  const response = await fetch('http://localhost:8080/api/flexis', {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  if (!response.ok) throw new Error('Error al cargar flexis');
  return response.json();
};

export const getComplementarias = async () => {
  const token = obtenerToken();
  const response = await fetch('http://localhost:8080/api/complementarias', {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  if (!response.ok) throw new Error('Error al cargar complementarias');
  return response.json();
};

export const getFestivos = async () => {
  const token = obtenerToken();
  const response = await fetch('http://localhost:8080/api/festivos', {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  if (!response.ok) throw new Error('Error al cargar festivos');
  return response.json();
};

// --- LOGIN (AHORA GUARDA EL TOKEN) ---
export const login = async (email: string, password: string) => {
  const response = await fetch('http://localhost:8080/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error('Credenciales incorrectas');
  }

  const data = await response.json();
  guardarToken(data.token);
  localStorage.setItem('role', data.role);
  return data;
};

export const getTopFlexis = async () => {
  const token = obtenerToken();
  const response = await fetch('http://localhost:8080/api/flexis/top', {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  if (!response.ok) throw new Error('Error al cargar Top Flexis');
  return response.json();
};

export const getTopComplementarias = async () => {
  const token = obtenerToken();
  const response = await fetch('http://localhost:8080/api/complementarias/top', {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  if (!response.ok) throw new Error('Error al cargar Top Complementarias');
  return response.json();
};

export const getTopFestivos = async () => {
  const token = obtenerToken();
  const response = await fetch('http://localhost:8080/api/festivos/top', {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  if (!response.ok) throw new Error('Error al cargar Top Festivos');
  return response.json();
};

export const crearTrabajadoresEnMasa = async (ids: number[]) => {
  const token = obtenerToken();
  const response = await fetch('http://localhost:8080/api/trabajadores/bulk', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(ids),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'Error al crear trabajadores');
  }
  return response.text();
};
