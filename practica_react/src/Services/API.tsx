const API_URL = 'http://localhost:8080/api/items';

const API = {
  getAlumnos: async () => {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Error al obtener datos');
    return await response.json();
  },

  createAlumno: async (alumno: { nombre: string; apellido: string }) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(alumno),
    });
    if (!response.ok) throw new Error('Error al guardar');
    return await response.json();
  }
};

export default API;