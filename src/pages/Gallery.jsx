import React, { useEffect, useState } from 'react';
import SEO from '../components/SEO';
import axios from 'axios';
import { motion } from 'framer-motion';

export default function Gallery() {
  // Configuración SEO para la galería
  useSEO({
    title: 'Galería de Instagram - Chez Barbotine',
    description: 'Galería de fotos recientes de Instagram de la asociación Chez Barbotine. Momentos culturales, eventos y actividades creativas.',
    keywords: 'galería, instagram, fotos, asociación, cultural, eventos',
    image: 'https://images.unsplash.com/photo-1507473885794-e6e2c5d0d33f?w=1200&h=630&fit=crop',
  });

  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await axios.get('/.netlify/functions/instagram-feed');
        setPhotos(res.data.photos || []);
      } catch (err) {
        console.error('Error al cargar galería:', err);
        setPhotos([]);
      }
    }
    load();
  }, []);

  return (
    <section className="p-8">
      <h1 className="text-4xl font-bold text-primary mb-6">Galería Instagram</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {photos.map((p) => (
          <motion.div
            key={p.id}
            whileHover={{ scale: 1.02 }}
            className="rounded overflow-hidden shadow-lg transition-shadow"
          >
            <img
              src={p.media_url}
              alt={p.caption || 'Foto de Instagram'}
              className="w-full h-48 object-cover"
            />
            <div className="p-3 text-center">
              <p className="text-sm font-medium">{p.caption || 'Sin descripción'}</p>
            </div>
          </motion.div>
        ))}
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