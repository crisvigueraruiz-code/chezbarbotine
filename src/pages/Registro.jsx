import React from 'react';
import SEO from '../components/SEO';
import { useFirebase } from '../context/FirebaseContext';
import FormularioBase from '../components/FormularioBase';

export default function Registro() {
  const { user } = useFirebase();

  // Si ya está logueado, redirigir
  if (user) {
    window.location.href = '/';
    return null;
  }

  // Configuración SEO para la página de registro
  useSEO({
    title: 'Regístrate - Chez Barbotine',
    description: 'Crea una nueva cuenta en la asociación Chez Barbotine. Regístrate con tu email para acceder a cursos y eventos.',
    keywords: 'registro, cuenta, asociación, inscripción, email',
    image: 'https://images.unsplash.com/photo-1552664730d35938d5cbc768f033524?w=800&h=600&fit=crop',
    type: 'registration',
  });

  const handleExito = () => {
    setTimeout(() => {
      window.location.href = '/';
    }, 1500);
  };

  return (
    <section className="p-8 max-w-md mx-auto">
      <h1 className="text-3xl font-bold text-primary text-center mb-8">Regístrate</h1>

      <FormularioBase
        tipo="registro"
        onExito={handleExito}
        onError={(err) => alert('Error al registrar: ' + err)}
      />
    </section>
  );
}