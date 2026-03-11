import { useState, useEffect } from 'react'
import API from './Services/API'
import ListaAlumnos from './Components/GetAlumnos'
import PostAlumno from './Components/PostAlumnos'
import './App.css'

function App() {
  const [items, setItems] = useState([]);

  const cargarDatos = async () => {
    try {
      const data = await API.getAlumnos();
      setItems(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center text-white-600 mb-8">
        Sistema de Gestión Escolar
      </h1>

      <div className="flex flex-col gap-8">
        <PostAlumno onAlumnoCreado={cargarDatos} />
        <ListaAlumnos estudiantes={items} />
      </div>
    </div>
  )
}

export default App