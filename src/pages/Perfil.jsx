import React, { useEffect, useState } from 'react';
import { useFirebase } from '../context/FirebaseContext';
import { collection, getDocs, query, where } from 'firebase/firestore';

export default function Perfil() {
  const { user } = useFirebase();
  const [inscripciones, setInscripciones] = useState([]);
  const [cargando, setCargando] = useState(true);

  // Si no hay usuario logueado, redirigir
  if (!user) {
    window.location.href = '/';
    return null;
  }

  // Cargar solo las inscripciones de este usuario
  useEffect(() => {
    async function fetchData() {
      try {
        const db = user.db;
        if (!db) return;
        const colRef = collection(db, 'inscripciones');
        const q = query(colRef, where('email', '===', user.email));
        const snap = await getDocs(q);
        setInscripciones(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setCargando(false);
      } catch (err) {
        console.error('Error cargando inscripciones del usuario:', err);
        setCargando(false);
      }
    }
    fetchData();
  }, [user]);

  if (cargando) return <p>Cargando perfil...</p>;

  return (
    <section className="p-8 max-w-md mx-auto">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-primary">
          Perfil de {user.email || 'Usuario'}
        </h1>
        <button onClick={() => user.logout()} className="bg-red-600 text-white px-4 py-2 rounded float-right">
          Cerrar sesión
        </button>
      </header>

      {cargando ? null : (
        <div>
          <h2 className="text-xl font-semibold mb-4">Tus Inscripciones</h2>

          {inscripciones.length === 0 ? (
            <p className="text-gray-500">No tienes inscripciones aún.</p>
          ) : (
            <table className="w-full bg-white rounded shadow">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="p-2 text-left">Curso</th>
                  <th className="p-2 text-left">Estado</th>
                  <th className="p-2 text-left">Fecha</th>
                  <th className="p-2 text-left">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {inscripciones.map((i) => (
                  <tr key={i.id} className="border-b">
                    <td className="p-2">{i.cursoNombre || i.curso}</td>
                    <td className="p-2">
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          i.estado === 'pago_confirmado'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {i.estado}
                      </span>
                    </td>
                    <td className="p-2">{i.fecha ? new Date(i.fecha).toLocaleDateString() : 'N/A'}</td>
                    <td className="p-2">
                      {i.estado !== 'pago_confirmado' && (
                        <button
                          onClick={() => alert('Simular pago confirmado')}
                          className="bg-green-500 text-white px-2 py-1 rounded text-xs"
                        >
                          Confirmar pago
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </section>
  );
}