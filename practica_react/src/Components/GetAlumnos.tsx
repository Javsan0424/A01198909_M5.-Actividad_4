interface Alumno {
  id: number;
  nombre: string;
  apellido: string;
}

interface ListaAlumnosProps {
  estudiantes: Alumno[];
}

export default function ListaAlumnos({ estudiantes }: ListaAlumnosProps) {
  return (
    <div className="mt-6 bg-white rounded-lg pt-3 ">
      <h2 className="text-xl font-bold text-gray-800 mb-4 border-b-2 border-black-500 pb-2">
        Alumnos Registrados
      </h2>
      
      {estudiantes.length > 0 ? (
        <div className="overflow-hidden rounded-lg border border-gray-200 shadow-sm">
          <table className="min-w-full divide-y divide-gray-200 bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre Completo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {estudiantes.map((alumno) => (
                <tr key={alumno.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {alumno.id}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {alumno.nombre} {alumno.apellido}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="p-4">
          <p className="text-black">No hay alumnos para mostrar.</p>
        </div>
      )}
    </div>
  );
}