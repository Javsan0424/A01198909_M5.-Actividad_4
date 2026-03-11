import { useState } from "react";
import API from "../Services/API";

interface PostAlumnoProps {
  onAlumnoCreado: () => void;
}

export default function PostAlumno({ onAlumnoCreado }: PostAlumnoProps) {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !apellido.trim()) return;

    try {
      await API.createAlumno({ nombre, apellido });
      setNombre("");
      setApellido("");
      onAlumnoCreado();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border mb-6 text-black">
      <h2 className="text-lg font-bold mb-4">Crear Nuevo Alumno</h2>
      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Nombre"
          className="border p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 text-black"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <input
          type="text"
          placeholder="Apellido"
          className="border p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 text-black"
          value={apellido}
          onChange={(e) => setApellido(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700"
        >
          Crear
        </button>
      </div>
    </form>
  );
}