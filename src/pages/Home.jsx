import React from 'react';
import SEO from '../components/SEO';
import { motion } from 'framer-motion';

export default function Home() {
  // Configuración SEO para la página principal
  useSEO({
    title: 'Chez Barbotine - Asociación Cultural',
    description: 'Asociación cultural para la creatividad y el arte. Talleres de cerámica, clases de baile, fotografía creativa y eventos culturales en un espacio inspirador.',
    keywords: 'asociación, cultural, cerámica, baile, fotografía, talleres, eventos, arte',
    image: 'https://images.unsplash.com/photo-1469474966245-6311d63d02dc?w=1200&h=630&fit=crop',
  });

  return (
    <section className="relative min-h-screen">
      {/* Video de fondo */}
      <div className="video-bg">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source
            src="https://comuns-video.nyc3.cdn.digitaloceanspaces.com/barbotine-bg.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Overlay con gradiente */}
      <div className="hero-overlay"></div>

      {/* Contenido principal */}
      <div className="relative z-10 min-h-full flex flex-col items-center justify-center px-4 py-24 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
          Chez Barbotine
        </h1>
        <p className="text-2xl md:text-lg text-white/80 max-w-xl animate-fade-in delay-200">
          Asociación cultural para la creatividad y el arte
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 animate-fade-in delay-400">
          <button className="btn-primary">Registrarse</button>
          <button className="btn-secondary">Ver Cursos</button>
        </div>
      </div>
    </section>

    {/* Sección de featured courses */}
    <section className="section-padding bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-primary text-center mb-12 animate-fade-in">Nuestros Cursos</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Course cards se insertarán dinámicamente */}
        </div>
      </div>
    </section>

    {/* Galería placeholder */}
    <section className="section-padding">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-primary text-center mb-12">Galería</h2>
        <p className="text-center text-gray-600">Las fotos de Instagram aparecerán aquí</p>
      </div>
    </section>
  );
}

// Ejecutar SEO al montar
const useSEO = (seoProps) => {
  import('../components/SEO').then((module) => {
    module.default(seoProps);
  });
};