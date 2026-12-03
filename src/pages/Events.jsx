import React, { useEffect, useState } from 'react';
import SEO from '../components/SEO';
import { motion } from 'framer-motion';
import axios from 'axios';

const eventsData = [
  {
    id: 'e1',
    title: 'Taller de Cerámica',
    date: '15 de diciembre de 2026',
    time: '10:00 - 13:00',
    description: 'Aprende técnicas básicas de modelado y esmaltado. Materiales incluidos.',
    image: 'https://images.unsplash.com/photo-1581091011190-7b2c0e58c1d4?w=400&h=300&fit=crop',
    category: 'Taller'
  },
  {
    id: 'e2',
    title: 'Noche de Poesía',
    date: '20 de diciembre de 2026',
    time: '19:00 - 22:00',
    description: 'Un espacio para compartir poemas y letras en un ambiente acogedor. Invitados especiales.',
    image: 'https://images.unsplash.com/photo-1507473885794-e6e2c5d0d33f?w=400&h=300&fit=crop',
    category: 'Cultura'
  },
  {
    id: 'e3',
    title: 'Conferencia: Arte Digital',
    date: '10 de enero de 2027',
    time: '18:00 - 20:00',
    description: 'Explorando las nuevas fronteras del arte con tecnología digital y IA.',
    image: 'https://images.unsplash.com/photo-1511512578031-e6c19b8211b7?w=400&h=300&fit=crop',
    category: 'Charla'
  }
];

// Calendar component
const CalendarView = ({ events }) => {
  const [month, setMonth] = useState(new Date());

  const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  const currentMonthEvents = events.filter(event => {
    const eventDate = new Date(event.date);
    return eventDate.getMonth() === month.getMonth() &&
      eventDate.getFullYear() === month.getFullYear();
  });

  return (
    <div className="mb-8">
      <div className="mb-2 flex items-center gap-2">
        <button
          onClick={() => setMonth(new Date(new Date().setMonth(month.getMonth() - 1)))}
          className="text-primary hover:text-primary/90 transition-colors text-sm"
          >
            ← Anterior
          </button>
          <span className="text-lg font-medium">
            {monthNames[month.getMonth()]} {month.getFullYear()}
          </span>
          <button
            onClick={() => setMonth(new Date(new Date().setMonth(month.getMonth() + 1)))}
            className="text-primary hover:text-primary/90 transition-colors text-sm"
          >
            Siguiente →
          </button>
        </button>
      </div>

      <div className="grid grid-cols-7 text-xs font-bold text-gray-500 mb-2">
        <div>Lun</div>
        <div>Mar</div>
        <div>Mié</div>
        <div>Jue</div>
        <div>Vie</div>
        <div>Sáb</div>
        <div>Dom</div>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {[...Array(42)].map((_, i) => {
          const day = i - (new Date(month.getFullYear(), month.getMonth()).getDay() || 0) + 1;
          const date = new Date(month.getFullYear(), month.getMonth(), day);
          const event = events.find(e => new Date(e.date).getTime() === date.getTime());

          if (day > 0 && day <= 31 && date.getMonth() === month.getMonth()) {
            return (
              <div
                key={day}
                className={`border rounded px-1 py-1 text-center text-${
                  event ? 'primary' : 'gray-500'
                } ${day === new Date().getDate() &&
                month.getMonth() === new Date().getMonth()
                  ? 'bg-primary/10'
                  : ''} ${!event ? 'cursor-default' : 'cursor-pointer hover:text-primary'}`}
                onClick={event && (
                  () => alert(
                    `Evento: ${event.title}\n${event.date} ${event.time}\n${event.description}`
                  )
                )}
              >
                {day > 0 ? day : ''}
              </div>
            );
          }
          return null;
        })}
      </div>
    </div>
  );
};

export default function Events() {
  // Configuración SEO para la página de eventos
  useSEO({
    title: 'Próximos Eventos - Chez Barbotine',
    description: 'Consulta los próximos eventos y talleres de la asociación Chez Barbotine. Talleres de cerámica, noches de poesía y conferencias artísticas.',
    keywords: 'eventos, talleres, cerámica, poesía, conferencias, asociación, cultural',
    image: 'https://images.unsplash.com/photo-1511512578031-e6c19b8211b7?w=1200&h=630&fit=crop',
    type: 'events',
  });

  const [formSent, setFormSent] = useState(false);
  const [formError, setFormError] = useState('');

  const handleContact = async (e, eventId) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const message = form.message.value;
    const subject = `Consulta sobre evento: ${eventId}`;

    try {
      // Enviar a Firebase Functions o guardar en Firestore
      // Usando endpoint que ya existe o creando uno simple
      await axios.post('/.netlify/functions/contact-form', {
        name,
        email,
        message,
        eventId,
        subject,
        timestamp: new Date().toISOString()
      });
      setFormSent(true);
      form.name.value = '';
      form.email.value = '';
      form.message.value = '';
    } catch (error) {
      console.error('Error sending contact form:', error);
      setFormError('Error al enviar. Por favor, inténtalo de nuevo.');
    }
  };

  return (
    <section className="max-w-6xl mx-auto py-12">
      <h1 className="text-4xl font-bold text-primary text-center mb-12 animate-fade-in">
        Próximos Eventos
      </h1>

      {/* Formulario de contacto */}
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto mb-12 animate-fade-in delay-200">
        {formError && (
          <div className="bg-red-100 text-red-800 p-4 rounded mb-4">
            {formError}
          </div>
        )}
        {formSent && (
          <div className="bg-green-100 text-green-800 p-4 rounded mb-4">
            ¡Gracias por tu consulta! Te responderemos pronto.
          </div>
        )}
        <form onSubmit={(e) => handleContact(e, 'general')}
          className="space-y-4">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2"
              >Nombre</label
            >
            <input
              type="text"
              name="name"
              required
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2"
              >Email</label
            >
            <input
              type="email"
              name="email"
              required
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2"
              >Mensaje</label
            >
            <textarea
              name="message"
              rows={3}
              required
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-primary text-white py-3 rounded-md font-medium hover:bg-primary/90 transition-colors"
          >
            Enviar Consulta
          </button>
        </form>
      </div>

      {/* Calendar view */}
      <CalendarView events={eventsData} />

      {/* Lista de eventos (vista lista) */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {eventsData.map((event) => (
          <motion.div
            key={event.id}
            whileHover={{ scale: 1.02 }}
            className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <span className="text-xs uppercase tracking-widest text-primary mb-2 block">{event.category}</span>
              <h2 className="text-xl font-bold mb-2">{event.title}</h2>
              <p className="text-gray-600 text-sm mb-4">{event.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 text-sm">
                  {event.date} · {event.time}
                </span>
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="text-primary font-medium hover:underline"
                >
                  Más información
                </a>
              </div>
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