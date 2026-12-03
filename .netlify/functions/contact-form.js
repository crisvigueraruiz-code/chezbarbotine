// Netlify Function para formulario de contacto
const admin = require('firebase-admin');

// Inicializar Firebase Admin
admin.initializeApp({
  credential: admin.credential.applicationDefault(),
});

exports.handler = async function(event) {
  try {
    const { name, email, message, eventId, subject, timestamp } = JSON.parse(event.body);

    if (!name || !email || !message) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Faltan campos obligatorios' }),
      };
    }

    const db = admin.firestore();
    await db.collection('contactForm').add({
      name,
      email,
      message,
      eventId,
      subject,
      timestamp: admin.firestore.FieldValue.serverTimestamp(),
      status: 'pendiente',
    });

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: 'Consulta guardada correctamente'
      }),
    };
  } catch (error) {
    console.error('Error en contact-form:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
};