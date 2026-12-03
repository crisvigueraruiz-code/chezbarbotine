import React from 'react';
import SEO from '../components/SEO';
import { motion } from 'framer-motion';
import FaqBot from '../components/FaqBot';

export default function Home() {
  // Configuración SEO para la página principal
  useSEO({
    title: 'Chez Barbotine - Asociación Cultural',
    description: 'Asociación cultural para la creatividad y el arte. Talleres de cerámica, clases de baile, fotografía creativa y eventos culturales en un espacio inspirador.',
    keywords: 'asociación, cultural, cerámica, baile, fotografía, talleres, eventos, arte',
    image: 'https://images.unsplash.com/photo-1469474966245-6311d63d02dc?w=1200&h=630&fit=crop',
    type: 'website',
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
          <a
            href="https://www.instagram.com/chezbarbotine"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex items-center gap-2"
          >
            Registrarse
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M2.453 5.093c-.7.381-1.13.977-1.13 1.625v7.418c0 .65.537 1.253 1.13 1.368h15.812c.601 0 1.13-.508 1.13-1.14v-7.418c0-.653-.528-1.18-1.13-1.218h-2.318l-.427-5.075H1.323l-.426 5.075H-.261zM5.968 14.063l-.719 4.375 5.028 1.437v7.719H5.968v-7.719l-5.028-1.437-.719-4.375V14.063zM12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zm0 2.875c-3.375 0-6.125 2.75-6.125 6.125 0 3.375 2.75 6.125 6.125 6.125 3.375 0 6.125-2.75 6.125-6.125 0-3.375-2.75-6.125-6.125-6.125z" />
            </svg>
          </a>
          <button className="btn-secondary">Ver Cursos</button>
          <div className="flex gap-2">
            <a
              href="https://facebook.com/chezbarbotine"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary flex items-center gap-2"
            >
              Facebook
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M23.953 4.953c-.453.078-1.666.609-3.547 1.39.828 1.375-.813 3.109-2.109 3.828-.813.5-1.866.813-3.39.813-2.641 0-4.766-2.125-5.239-5.094.088-.656.125-1.39.125-2.14s-.453-.866-.609-1.395c1.469 1.266 3.359 2.016 5.594 2.016 4.266 0 6.75-3.563 7.188-7.703-.156-1.578-1.078-3.39-3.328-3.39-1.953 0-3.797.766-5.109 2.062-.563-.328-1.047-.547-1.484-.547-2.666 0-4.875 2.188-5.109 5.078.088.766.328 1.5 1.016 2.109.828 1.016 2.328 1.641 4.016 1.641 2.719 0 4.172-1.109 4.739-2.89.164-.5 .281-1.047.281-1.569 0-2.188-1.656-3.953-3.672-3.953-2.656 0-4.844 2.031-5.109 4.781.117.656.328 1.266.609 1.828.375 1.031.609 1.984.609 3.266 0 4.656-3.375 5.5 -11.666 1.453-5.75 1.109-8.297 1.547-8.297 8.89 0 4.172 2.953 7.734 7.313 7.734 2.734 0 4.766-1.563 6.109-3.703.698-.781.984-1.734.984-2.828 0-1.563-.625-2.969-1.703-4.016zm-9.875 5.859c1.39 0 2.547-.953 2.547-2.219 0-1.281-.609-2.281-2.516-2.281-1.266 0-2.25.563-2.25 1.39 0 1.172.563 2.094 2.219 2.094 1.219 0 2.25-.528 2.25-1.313zm7.5 0c-.734 0-1.359-.328-1.89-.859.313-.391.563-.859.563-1.5 0-.719-.375-1.359-.89-1.828.266-.281.531-.547.766-.766.359-.453.609-.969.609-1.641 0-1.25-.563-2.328-1.703-3.141zm-5.188-2.625C7.734 4.156 5. 8.063 5 12.688c0 4.406 3.563 7.969 7.938 7.969 4.5 0 8.063-3.438 8.063-7.734 0-4.395-3.438-7.813-8.063-7.813z" />
              </svg>
            </a>
            <a
              href="https://twitter.com/chezbarbotine"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary flex items-center gap-2"
            >
              Twitter
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M18.244 2.253h2.837c.39 0 .708.272.708.653v.085c0 .381-.318.653-.698.653H9.165c-.38 0-.698-.272-.698-.653v-.085c0-.381.318-.653.698-.653zm-1.131 5.006H5.825c-.39 0-.708.272-.708.653v7.468c0 .381.318.653.698.653h12.606c.38 0 .698-.272.698-.653v-7.468c0-.381-.318-.653-.698-.653H17.114zM12 5.348a5.42 5.42 0 0 1 .373 2.658l-.539 3.175a5.428 5.428 0 0 1-2.017 1.061A7.488 7.488 0 0 1 2.5 12.153c0-2.037 1.398-3.774 3.35-4.207.693-.118 1.353-.147 2.017-.147 2.05 0 3.913.512 5.62 1.436l.618-.005a5.431 5.431 0 0 1 1.961-1.055l.54-3.175a5.425 5.425 0 0 1 .373-2.658z" />
              </svg>
            </a>
            <a
              href="https://tiktok.com/@chezbarbotine"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary flex items-center gap-2"
            >
              TikTok
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 3 3h7a3 3 0 0 0 3-3V5a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3zM4.96 7.695h1.985l.005.108c.135.56 1.168 1.395 2.23 1.81 1.058.413 2.322.55 3.43.55s2.37-.137 3.24-.35.854-.77.854-1.635h.005c.002-.86-.023-1.49-.61-2.085-.363-.398-1.053-.665-2.02-.885-.53-.11-1.062-.11-1.605-.11-1.015 0-2.045.055-2.98.165-.805.1-1.58.265-2.32.515-.65.21-1.33.345-2.025.345-.77 0-1.5-.21-2.19-.645-.69-.405-1.155-.96-1.455-1.635-.225-.51-.3-1.155-.3 1.785v.01c.005.585.165 1.125.465 1.635.21.345.525.6.975.6s.75 0 .9-.03.6-.075.825-.255.255-.225.3-.51.075-.15.075-.33.075-.465-.075-.525z" />
              </svg>
            </a>
          </div>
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

  {/* Newsletter section at the bottom */}
  <section className="section-padding bg-gray-100">
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-2xl font-bold text-primary mb-4">Mantente informado/a</h2>
      <p className="text-gray-600 text-sm mb-6">Recibe actualizaciones sobre nuevos cursos, eventos y actividades directamente en tu email</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const email = emailInput.current.value;
          if (email && email.includes('@')) {
            alert('¡Gracias por suscribirte! Te mantendremos informado/a de novedades y eventos.');
            emailInput.current.value = '';
          } else {
            alert('Por favor, introduce un email válido');
          }
        }}
      >
        <div className="relative">
          <input
            type="email"
            placeholder="Tu email"
            ref={emailInput}
            required
            className="w-full bg-white border rounded p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary pr-12"
            aria-label="Email para newsletter"
          />
          <span className="absolute right-2 text-gray-400 text-sm top-1/2 -translate-y-1/2 pointer-events-none">
            ✉
          </span>
        </div>
        <button
          type="submit"
          className="bg-primary text-white absolute right-0 right-2 top-1/2 -translate-y-1/2 px-4 py-2 rounded text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          Suscribirme
        </button>
      </form>
    </div>
  </section>
}

// Ejecutar SEO al montar
const useSEO = (seoProps) => {
  import('../components/SEO').then((module) => {
    module.default(seoProps);
  });
};

// Bot de preguntas frecuentes discreto
<FaqBot />

// Ejecutar SEO al montar
const useSEO = (seoProps) => {
  import('../components/SEO').then((module) => {
    module.default(seoProps);
  });
};