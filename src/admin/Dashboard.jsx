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

  const verificarAdmin = async () => {
    if (user?.email?.endsWith('@asociacion.org')) return true;
    alert('Acceso restringido a administradores');
    logout();
    window.location.href = '/';
    return false;
  };

  // Verificar admin al montar
  useEffect(() => {
    verificarAdmin();
  }, [user, logout]);

  const cambiarEstado = async (id, nuevoEstado) => {
    const adminOk = await verificarAdmin();
    if (!adminOk) return;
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

  // Verificar acceso de admin
  if (!user?.email?.endsWith('@asociacion.org')) {
    alert('Acceso restringido a administradores');
    logout();
    window.location.href = '/';
    return;
  }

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

      {/* Redes sociales */}
      <div className="mt-8 p-6 bg-primary/10 rounded-lg">
        <h2 className="text-xl font-bold text-primary mb-4">Redes Sociales</h2>
        <div className="grid grid-cols-3 gap-4">
          <a
            href="https://instagram.com/chezbarbotine"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 text-primary hover:text-primary/90 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 mb-1"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M2.453 5.093c-.7.381-1.13.977-1.13 1.625v7.418c0 .65.537 1.253 1.13 1.368h15.812c.601 0 1.13-.508 1.13-1.14v-7.418c0-.653-.528-1.18-1.13-1.218h-2.318l-.427-5.075H1.323l-.426 5.075H-.261zM5.968 14.063l-.719 4.375 5.028 1.437v7.719H5.968v-7.719l-5.028-1.437-.719-4.375V14.063zM12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zm0 2.875c-3.375 0-6.125 2.75-6.125 6.125 0 3.375 2.75 6.125 6.125 6.125 3.375 0 6.125-2.75 6.125-6.125 0-3.375-2.75-6.125-6.125-6.125zm8.125 2.625c-.188.063-.375.125-.563.188l-.575.156-1.95.781.031-2.156c0-.328-.063-.656-.219-.875l-.625-.719-.625.719c-.125.328-.188.656-.188.875 0 1.328.688 2.438 1.813 2.813.5.156 1.047.188 1.516.188s1.031-.031 1.516-.188c1.125-.375 1.813-1.016 1.813-2.563 0-1.625-.813-2.813-2.25-2.813zm-9.875 5.859c1.39 0 2.547-.953 2.547-2.219 0-1.281-.609-2.281-2.516-2.281-1.266 0-2.25.563-2.25 1.39 0 1.172.563 2.094 2.219 2.094 1.219 0 2.25-.528 2.25-1.313zm7.5 0c-.734 0-1.359-.328-1.89-.859.313-.391.563-.859.563-1.5 0-.719-.375-1.359-.89-1.828.266-.281.531-.547.766-.766.359-.453.609-.969.609-1.641 0-1.25-.563-2.328-1.703-3.141zm-5.188-2.625C7.734 4.156 5. 8.063 5 12.688c0 4.406 3.563 7.969 7.938 7.969 4.5 0 8.063-3.438 8.063-7.938 0-4.406-3.438-7.969-8.063-7.969z" />
            </svg>
            Instagram
          </a>
          <a
            href="https://facebook.com/chezbarbotine"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 text-primary hover:text-primary/90 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 mb-1"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M23.953 4.953c-.453.078-1.666.609-3.547 1.39.828 1.375-.813 3.109-2.109 3.828-.813.5-1.866.813-3.39.813-2.641 0-4.766-2.125-5.239-5.094.088-.656.125-1.39.125-2.14s-.453-.866-.609-1.395c1.469 1.266 3.359 2.016 5.594 2.016 4.266 0 6.75-3.563 7.188-7.703-.156-1.578-1.078-3.39-3.328-3.39-1.953 0-3.797.766-5.109 2.062-.563-.328-1.047-.547-1.484-.547-2.666 0-4.875 2.188-5.109 5.078.088.766.328 1.5 1.016 2.109.828 1.016 2.328 1.641 4.016 1.641 2.719 0 4.172-1.109 4.739-2.89.164-.5 .281-1.047.281-1.569 0-2.188-1.656-3.953-3.672-3.953-2.656 0-4.844 2.031-5.109 4.781.117.656.328 1.266.609 1.828.375 1.031.609 1.984.609 3.266 0 4.656-3.375 5.5 -11.666 1.453-5.75 1.109-8.297 1.547-8.297 8.89 0 4.172 2.953 7.734 7.313 7.734 2.734 0 4.766-1.563 6.109-3.703.698-.781.984-1.734.984-2.828 0-1.563-.625-2.969-1.703-4.016zm-9.875 5.859c1.39 0 2.547-.953 2.547-2.219 0-1.281-.609-2.281-2.516-2.281-1.266 0-2.25.563-2.25 1.39 0 1.172.563 2.094 2.219 2.094 1.219 0 2.25-.528 2.25-1.313zm7.5 0c-.734 0-1.359-.328-1.89-.859.313-.391.563-.859.563-1.5 0-.719-.375-1.359-.89-1.828.266-.281.531-.547.766-.766.359-.453.609-.969.609-1.641 0-1.25-.563-2.328-1.703-3.141zm-5.188-2.625C7.734 4.156 5. 8.063 5 12.688c0 4.406 3.563 7.969 7.938 7.969 4.5 0 8.063-3.438 8.063-7.938 0-4.406-3.438-7.969-8.063-7.969z" />
            </svg>
            Facebook
          </a>
          <a
            href="https://twitter.com/chezbarbotine"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 text-primary hover:text-primary/90 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 mb-1"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M18.244 2.253h2.837c.39 0 .708.272.708.653v.085c0 .381-.318.653-.698.653H9.165c-.38 0-.698-.272-.698-.653v-.085c0-.381.318-.653.698-.653zm-1.131 5.006H5.825c-.39 0-.708.272-.708.653v7.468c0 .381.318.653.698.653h12.606c.38 0 .698-.272.698-.653v-7.468c0-.381-.318-.653-.698-.653H17.114zM12 5.348a5.42 5.42 0 0 1 .373 2.658l-.539 3.175a5.428 5.428 0 0 1-2.017 1.061A7.488 7.488 0 0 1 2.5 12.153c0-2.037 1.398-3.774 3.35-4.207.693-.118 1.353-.147 2.017-.147 2.05 0 3.913.512 5.62 1.436l.618-.005a5.431 5.431 0 0 1 1.961-1.055l.54-3.175a5.425 5.425 0 0 1 .373-2.658z" />
            </svg>
            Twitter
          </a>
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