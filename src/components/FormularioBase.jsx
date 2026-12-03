import React, { useState } from 'react';
import { useFirebase } from '../context/FirebaseContext';

export default function FormularioBase({
  tipo, // 'login', 'registro', 'contacto'
  onExito,
  onError
}) {
  const { user, loading, login, logout, register, db } = useFirebase();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    nombre: '',
  });
  const [submitState, setSubmitState] = useState('ready'); // ready, loading, success, error
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitState('loading');
    setErrorMessage('');

    try {
      switch (tipo) {
        case 'login':
          await login(formData.email, formData.password);
          setSubmitState('success');
          if (onExito) onExito();
          break;

        case 'registro':
          await register(formData.email, formData.password);
          setSubmitState('success');
          if (onExito) onExito();
          break;

        case 'contacto':
          // Enviar formulario de contacto vía función Netlify
          const res = await fetch('/.netlify/functions/contact-form', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              name: formData.nombre,
              email: formData.email,
              message: formData.message || 'Consulta general',
              eventId: 'general',
              subject: 'Consulta desde web',
              timestamp: new Date().toISOString(),
            }),
          });
          const data = await res.json();
          if (data.success) {
            setSubmitState('success');
            if (onExito) onExito();
          } else {
            throw new Error(data.error || 'Error desconocido');
          }
          break;

        default:
          throw new Error('Tipo de formulario no válido');
      }
    } catch (err) {
      console.error(`Error en formulario ${tipo}:`, err);
      setErrorMessage(err.message || 'Error inesperado');
      setSubmitState('error');
      if (onError) onError(err);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-primary mb-6 text-center">
        {tipo === 'login'
          ? 'Iniciar sesión'
          : tipo === 'registro'
            ? 'Crear cuenta'
            : 'Formulario de contacto'}
      </h2>

      {submitState === 'error' && (
        <div className="bg-red-100 text-red-800 p-4 rounded mb-4">
          {errorMessage}
        </div>
      )}

      {submitState === 'success' && (
        <div className="bg-green-100 text-green-800 p-4 rounded mb-4">
          ¡Proceso completado con éxito!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {tipo !== 'contacto' && (
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Nombre
            </label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        }}

        {tipo !== 'contacto' && (
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        )}

        {tipo !== 'login' && tipo !== 'registro' && (
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Mensaje
            </label>
            <textarea
              name="message"
              rows={3}
              value={formData.message}
              onChange={handleChange}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
          </div>
        )}

        <div>
          <button
            type="submit"
            disabled={submitState === 'loading'}
            className="w-full bg-primary text-white py-3 rounded-md font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            {submitState === 'loading'
              ? 'Procesando...'
              : tipo === 'login'
                ? 'Ingresar'
                : tipo === 'registro'
                  ? 'Registrarse'
                  : 'Enviar'}
          </button>
        </div>
      </form>

      {submitState === 'error' && (
        <p className="mt-4 text-center text-sm text-gray-600">
          {errorMessage}
        </p>
      )}
    </div>
  );
}