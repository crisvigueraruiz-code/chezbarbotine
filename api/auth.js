// Étape 1 de la connexion à l'espace gestion : renvoie vers GitHub.
// Variables à définir dans Vercel : GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET (voir README).
const crypto = require('crypto');

module.exports = (req, res) => {
  const clientId = process.env.GITHUB_CLIENT_ID;
  if (!clientId) {
    res.status(500).send('Configuration incomplète : variable GITHUB_CLIENT_ID absente dans Vercel.');
    return;
  }

  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const state = crypto.randomBytes(16).toString('hex');

  // Le « state » protège contre les connexions détournées : il est vérifié au retour (callback.js).
  res.setHeader('Set-Cookie', `oauth_state=${state}; HttpOnly; Secure; SameSite=Lax; Path=/api; Max-Age=600`);

  const url = new URL('https://github.com/login/oauth/authorize');
  url.searchParams.set('client_id', clientId);
  url.searchParams.set('redirect_uri', `https://${host}/api/callback`);
  url.searchParams.set('scope', process.env.GITHUB_SCOPE || 'repo'); // 'public_repo' suffit si le dépôt est public
  url.searchParams.set('state', state);

  res.redirect(302, url.toString());
};
