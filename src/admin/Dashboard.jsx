import React, { useEffect, useState } from 'react';
import { useFirebase } from '../context/FirebaseContext';
import { collection, getDocs, doc, updateDoc, addDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export default function Dashboard() {
  const { user, logout } = useFirebase();
  const [inscripciones, setInscripciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [nuevoUsuario, setNuevoUsuario] = useState({ email: '', curso: '' });

  // Verificar que es admin
  useEffect(() => {
    if (!user?.email?.endsWith('@asociacion.org')) {
      alert('Acceso restringido a administradores');
      logout();
      window.location.href = '/';
    }
  }, [user, logout]);

  // Cargar inscripciones
  useEffect(() => {
    async function fetchData() {
      const col = collection(db, 'inscripciones');
      const snap = await getDocs(col);
      setInscripciones(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setCargando(false);
    }
    fetchData();
  }, []);

  const cambiarEstado = async (id, nuevoEstado) => {
    const docRef = doc(db, 'inscripciones', id);
    await updateDoc(docRef, { estado: nuevoEstado });
    setInscripciones((prev) =>
      prev.map((i) => (i.id === id ? { ...i, estado: nuevoEstado } : i)),
    );
  };

  const subirFotoGaleria = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const storageRef = ref(storage, `galeria/${file.name}`);
    await uploadBytes(storageRef, file);
    const url = await getDownloadURL(storageRef);
    await addDoc(collection(db, 'galeria'), { url, fecha: new Date() });
    alert('Foto subida a la galería');
  };

  const agregarInscripcion = async () => {
    if (!nuevoUsuario.email || !nuevoUsuario.curso) return alert('Llena los campos');
    await addDoc(collection(db, 'inscripciones'), {
      email: nuevoUsuario.email,
      cursoNombre: nuevoUsuario.curso,
      estado: 'pendiente',
      fecha: new Date(),
    });
    setNuevoUsuario({ email: '', curso: '' });
  };

  if (cargando) return <p>Cargando...</p>;

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Panel de Administración</h1>
        <button onClick={logout} className="bg-red-600 text-white px-4 py-2 rounded">
          Cerrar sesión
        </button>
      </header>

      {/* Estadísticas rápidas */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white rounded p-4">
          <p className="text-gray-500">Total inscripciones</p>
          <p className="text-3xl font-bold">{inscripciones.length}</p>
        </div>
        <div className="bg-white rounded p-4">
          <p className="text-gray-500">Pagos confirmados</p>
          <p className="text-3xl font-bold">
            {inscripciones.filter((i) => i.estado === 'pago_confirmado').length}
          </p>
        </div>
      </div>

      {/* Lista de inscripciones */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Inscripciones Registradas</h2>
        <table className="w-full bg-white rounded shadow">
          <thead className="bg-primary text-white">
            <tr>
              <th className="p-2 text-left">Email</th>
              <th className="p-2 text-left">Curso</th>
              <th className="p-2 text-left">Estado</th>
              <th className="p-2 text-left">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {inscripciones.map((i) => (
              <tr key={i.id} className="border-b">
                <td className="p-2">{i.email}</td>
                <td className="p-2">{i.cursoNombre}</td>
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
                <td className="p-2">
                  <button
                    onClick={() => cambiarEstado(i.id, 'pago_confirmado')}
                    className="mr-1 bg-green-500 text-white px-2 py-1 rounded text-xs"
                  >
                    Confirmar
                  </button>
                  <button
                    onClick={() => cambiarEstado(i.id, 'cancelado')}
                    className="bg-gray-500 text-white px-2 py-1 rounded text-xs"
                  >
                    Cancelar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Agregar nueva inscripción */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Nueva Inscripción Manual</h2>
        <div className="space-y-3">
          <input
            placeholder="Email del usuario"
            value={nuevoUsuario.email}
            onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, email: e.target.value })}
            className="w-full p-3 rounded border"
          />
          <select
            value={nuevoUsuario.curso}
            onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, curso: e.target.value })}
            className="w-full p-3 rounded border"
          >
            <option value="">-- Seleccionar curso --</option>
            <option value="Taller de Cocina">Taller de Cocina</option>
            <option value="Clase de Baile">Clase de Baile</option>
            <option value="Fotografía Creativa">Fotografía Creativa</option>
            <option value="Cerámica">Cerámica</option>
          </select>
          <button
            onClick={agregarInscripcion}
            className="btn-primary w-full"
          >
            Registrar
          </button>
        </div>
      </section>

      {/* Gestión de Galería */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Gestión de Galería de Fotos</h2>
        <input
          type="file"
          accept="image/*"
          onChange={subirFotoGaleria}
          className="mb-4 bg-white p-3 rounded border"
        />
        <p className="text-gray-600 text-sm">
          Las fotos subidas aparecen automáticamente en la página de galería.
        </p>
      </section>
    </div>
  );
}