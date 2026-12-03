import React, { useEffect, useState } from 'react';
import SEO from '../components/SEO';
import { motion } from 'framer-motion';
import axios from 'axios';

export default function Courses() {
  // Configuración SEO para la página de cursos
  useSEO({
    title: 'Nuestros Cursos - Chez Barbotine',
    description: 'Descubre y reserva nuestros talleres y cursos de creatividad: cerámica, fotografía, baile y más. Inscripciones abiertas.',
    keywords: 'cursos, talleres, cerámica, fotografía, baile, creatividad, asociación',
    image: 'https://images.unsplash.com/photo-1581091011190-7b2c0e58c1d4?w=1200&h=630&fit=crop',
    type: 'website',
  });

  const [cursos, setCursos] = useState([
    { id: 'c1', nombre: 'Taller de Cocina', precio: 3500, descripcion: 'Aprende recetas tradicionales y técnicas culinarias.' },
    { id: 'c2', nombre: 'Clase de Baile', precio: 2500, descripcion: 'Salsa y tango para principiantes.' },
    { id: 'c3', nombre: 'Fotografía Creativa', precio: 2000, descripcion: 'Domina la composición y la luz natural.' },
    { id: 'c4', nombre: 'Cerámica', precio: 3000, descripcion: 'Modela arcilla y crea piezas únicas.' },
  ]);

  const [descuento, setDescuento] = useState('');

  const calcularPrecioFinal = (precioBase) => {
    if (!descuento) return precioBase;
    const porcentaje = parseFloat(descuento);
    if (isNaN(porcentaje) || porcentaje < 0 || porcentaje > 100) return precioBase;
    return Math.round(precioBase * (1 - porcentaje / 100));
  };

  const handleBuy = async (curso) => {
    if (!window.Stripe) return alert('Stripe no está cargado');

    const precioFinal = calcularPrecioFinal(curso.precio);
    const stripe = window.Stripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

    // Configuración para Europa/Francia: payment methods SEPA-friendly
    const result = await stripe.redirectToCheckout({
      lineItems: [{ price_data: { currency: 'eur', product_data: { name: curso.nombre, description: descuento ? `Descuento ${descuento}%` : ''}, unit_amount: precioFinal * 100 }, quantity: 1 }],
      mode: 'payment',
      payment_method_types: ['card', 'sepa_debit'],
      success_url: window.location.origin + '?success=true',
      cancel_url: window.location.origin + '?canceled=true',
    });
    if (result.error) alert(result.error.message);
  };

  return (
    <section className="max-w-4xl mx-auto py-12">
      <h1 className="text-4xl font-bold text-primary mb-8">Nuestros Cursos</h1>

      {/* Selector de descuento */}
      <div className="mb-6 animate-fade-in">
        <label className="block text-gray-700 text-sm font-medium mb-2">
          Código promocional (opcional)
        </label>
        <div className="relative">
          <input
            type="text"
            placeholder="Ej: BIENVENIDA10"
            value={descuento}
            onChange={(e) => setDescuento(e.target.value)}
            className="w-full bg-gray-50 border rounded p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary pr-8"
            aria-label="Código promocional"
          />
          <span className="absolute right-2 text-gray-500 text-sm">
            % descuento
          </span>
        </div>
        {descuento && (
          <p className="mt-2 text-green-600 text-sm">
            Descuento del {descuento}% aplicado
          </p>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {cursos.map((c) => (
          <motion.div
            key={c.id}
            whileHover={{ scale: 1.02 }}
            className="p-6 bg-white rounded-lg shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold mb-2">{c.nombre}</h2>
            <p className="text-gray-600 text-sm mb-4">{c.descripcion}</p>
            <div className="flex items-baseline gap-2">
              <p className="text-3xl text-accent mb-4">{calcularPrecioFinal(c.precio).toLocaleString()} €</p>
              <p className="line-through text-gray-400 text-sm opacity-50">{c.precio.toLocaleString()} €</p>
            </div>
            <button
              onClick={() => handleBuy(c)}
              className="w-full bg-primary text-white py-3 rounded-full font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
              disabled={!window.Stripe}
            >
              Inscribirme
            </button>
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