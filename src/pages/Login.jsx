import React from 'react';
import SEO from '../components/SEO';
import { useFirebase } from '../context/FirebaseContext';
import FormularioBase from '../components/FormularioBase';

export default function Login() {
  const { user } = useFirebase();

  // Si ya está logueado, redirigir
  if (user) {
    window.location.href = '/';
    return null;
  }

  // Configuración SEO para la página de login
  useSEO({
    title: 'Iniciar sesión - Chez Barbotine',
    description: 'Accede a tu cuenta de la asociación Chez Barbotine. Inicia sesión con tu email y contraseña.',
    keywords: 'login, acceso, asociación, cuenta, email',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&h=600&fit=crop',
    type: 'login',
  });

  const handleExito = () => {
    // Pequeño delay para que el usuario vea el mensaje de éxito
    setTimeout(() => {
      window.location.href = '/';
    }, 1500);
  };

  return (
    <section className="p-8 max-w-md mx-auto">
      <h1 className="text-3xl font-bold text-primary text-center mb-8">Bienvenido/a</h1>

      <FormularioBase
        tipo="login"
        onExito={handleExito}
        onError={(err) => alert('Error al iniciar sesión: ' + err)}
      />
    </section>
  );
}