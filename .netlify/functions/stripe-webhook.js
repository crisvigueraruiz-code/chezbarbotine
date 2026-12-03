// Netlify Function para webhook de Stripe
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const admin = require('firebase-admin');

// Inicializar Firebase Admin
admin.initializeApp({
  credential: admin.credential.applicationDefault(),
});

// Variable para cacheo simple de la última firma verificada
let lastEventId = null;

exports.handler = async function(event) {
  const sig = event.headers['stripe-signature'];

  let eventStripe;

  try {
    eventStripe = stripe.webhooks.constructEvent(
      event.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error('⚠️ Webhook signature verification failed.', err.message);
    return {
      statusCode: 400,
      body: `Webhook Error: ${err.message}`,
    };
  }

  // Ignorar eventos ya procesados
  if (eventStripe.id === lastEventId) {
    return { statusCode: 200, body: 'ok' };
  }
  lastEventId = eventStripe.id;

  if (eventStripe.type === 'checkout.session.completed') {
    const session = eventStripe.data.object;

    // Extraer metadata
    const { userId, courseId } = session.metadata || {};

    if (!userId || !courseId) {
      console.error('⚠️ Metadata missing en el webhook');
      return { statusCode: 200, body: 'ok' };
    }

    const db = admin.firestore();

    try {
      await db.collection('inscripciones').add({
        userId,
        courseId,
        email: session.customer_details.email,
        estado: 'pago_confirmado',
        fechaPago: admin.firestore.FieldValue.serverTimestamp(),
      });
      console.log('✅ Inscripción guardada tras webhook:', userId, courseId);
    } catch (err) {
      console.error('❌ Error guardando inscripción:', err);
    }
  }

  return { statusCode: 200, body: 'ok' };
};