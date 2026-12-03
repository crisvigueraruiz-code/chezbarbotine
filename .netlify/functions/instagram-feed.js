// Netlify Function para obtener feed de Instagram con cacheo
const fetch = require('node-fetch');

// Cache simple (5 minutos)
let cached = null;
let cachedAt = 0;
const CACHE_TTL = 5 * 60 * 1000; // 5 min

exports.handler = async function(event, context) {
  const now = Date.now();

  // Si tenemos cache válido, devolverlo
  if (cached && now - cachedAt < CACHE_TTL) {
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ photos: cached }),
    };
  }

  try {
    const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
    const url = `https://graph.instagram.com/me/media?fields=id,media_url,caption&access_token=${accessToken}`;

    const resp = await fetch(url);
    if (!resp.ok) {
      throw new Error(`Instagram API error: ${resp.status}`);
    }

    const data = await resp.json();
    const photos = data.data || [];

    // Actualizar cache
    cached = photos;
    cachedAt = now;

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ photos }),
    };
  } catch (error) {
    console.error('Error fetching Instagram feed:', error);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ photos: [], error: error.message }),
    };
  }
};