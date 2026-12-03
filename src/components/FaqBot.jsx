import React, { useState } from 'react';

const FaqBot = () => {
  const [open, setOpen] = useState(false);
  const [questions, setQuestions] = useState([
    {
      id: 1,
      question: '¿Cuánto cuestan los cursos?',
      answer: 'Nuestros cursos tienen precios que van desde 25€ hasta 3500€ dependiendo del taller. Puedes ver todos los precios en la sección de "Nuestros Cursos".'
    },
    {
      id: 2,
      question: '¿Cuándo son los próximos eventos?',
      answer: 'Consulta nuestra sección de "Próximos Eventos" donde publicamos todas las actividades programadas: talleres de cerámica, noches de poesía y conferencias artísticas.'
    },
    {
      id: 3,
      question: '¿Cómo me registro?',
      answer: 'Puedes registrarte fácilmente haciendo clic en el botón "Registrarse" en la página principal y seguir los pasos, o visitar la página de "Regístrate" directamente.'
    },
    {
      id: 4,
      question: '¿Dónde están ubicados?',
      answer: 'Estamos en un espacio inspirador para la creatividad y el arte. La dirección exacta la encontrarás en la sección de "Contacto" o al final de cualquier página.'
    },
    {
      id: 5,
      question: '¿Qué tipo de talleres ofrecen?',
      answer: 'Ofrecemos talleres de cerámica, clases de baile (salsa y tango), fotografía creativa, y talleres de cocina. Consulta nuestra sección de cursos para ver el calendario completo.'
    }
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const question = e.target.question.value;
    // Simple search in questions
    const found = questions.filter(q =>
      q.question.toLowerCase().includes(question.toLowerCase())
    );
    if (found.length > 0) {
      alert('Respuesta: ' + found[0].answer);
    } else {
      alert('No tengo esa información específica, pero puedo ayudarte con las preguntas frecuentes. Intenta con: "cuánto cuestan los cursos", "cómo me registro" o "cuándo son los eventos".');
    }
    setOpen(false);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Botón principal */}
      <button
        onClick={() => setOpen(true)}
        className="bg-primary text-white text-sm font-medium rounded-full px-4 py-2 shadow-md hover:bg-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        aria-label="Preguntar al asistente"
      >
        ⓘ
        <span className="sr-only">Asistente de preguntas frecuentes</span>
      </button>

      {/* Panel deslizante */}
      {open && (
        <div className="bg-white rounded-lg shadow-2xl w-80 max-w-md border border-gray-200 transform transition-transform duration-300 ease-out md:translate-x-full md:block" style={{transform: 'translateX(0)'}}>
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="font-medium text-lg text-gray-900">Preguntas Frecuentes</h3>
            <button
              onClick={() => setOpen(false)}
              className="ml-auto text-gray-400 hover:text-gray-500 text-sm font-medium"
              aria-label="Cerrar asistente"
            >
              ✕
            </button>
          </div>

          <div className="p-4 h-40 overflow-y-auto space-y-2">
            {questions.map((q) => (
              <div
                key={q.id}
                onClick={() => alert('Respuesta: ' + q.answer)}
                className="cursor-pointer hover:text-primary transition-colors"
              >
                <p className="font-medium text-gray-700">{q.question}</p>
                <p className="text-xs text-gray-500 line-clamp-1">Ver respuesta</p>
              </div>
            ))}
          </div>

          {/* Campo de búsqueda rápido */}
          <div className="p-2 border-t border-gray-200">
            <input
              type="text"
              placeholder="Escribe tu pregunta..."
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit(e)}
              className="w-full bg-gray-50 rounded border p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label "Pregunta rápida"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default FaqBot;