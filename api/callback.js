// Étape 2 : GitHub renvoie ici avec un code ; on l'échange contre un jeton et on le transmet à l'espace gestion.
function readCookie(req, name) {
  const found = (req.headers.cookie || '').split(';').map((c) => c.trim()).find((c) => c.startsWith(name + '='));
  return found ? decodeURIComponent(found.slice(name.length + 1)) : null;
}

function page(res, host, message) {
  // On échappe « < » pour qu'aucun contenu ne puisse fermer la balise <script>.
  const payload = JSON.stringify(message).replace(/</g, '\\u003c');
  const origin = JSON.stringify(`https://${host}`);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).send(`<!DOCTYPE html><html lang="fr"><meta charset="utf-8"><title>Connexion…</title><body>
<p>Connexion en cours…</p>
<script>
(function () {
  var allowed = ${origin};
  function receive(e) {
    if (e.origin !== allowed) return;
    window.opener.postMessage(${payload}, e.origin);
    window.removeEventListener('message', receive, false);
    window.close();
  }
  window.addEventListener('message', receive, false);
  if (window.opener) window.opener.postMessage('authorizing:github', allowed);
})();
</script></body></html>`);
}

module.exports = async (req, res) => {
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const { code, state } = req.query;
  const { GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET } = process.env;

  if (!GITHUB_CLIENT_ID || !GITHUB_CLIENT_SECRET) {
    res.status(500).send('Configuration incomplète : GITHUB_CLIENT_ID ou GITHUB_CLIENT_SECRET absent dans Vercel.');
    return;
  }
  if (!code || !state || state !== readCookie(req, 'oauth_state')) {
    page(res, host, 'authorization:github:error:' + JSON.stringify({ error: 'Connexion refusée : veuillez réessayer.' }));
    return;
  }

  try {
    const r = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        client_id: GITHUB_CLIENT_ID,
        client_secret: GITHUB_CLIENT_SECRET,
        code,
        redirect_uri: `https://${host}/api/callback`
      })
    });
    const data = await r.json();
    if (data.error || !data.access_token) {
      page(res, host, 'authorization:github:error:' + JSON.stringify({ error: data.error_description || data.error || 'Jeton absent' }));
      return;
    }
    page(res, host, 'authorization:github:success:' + JSON.stringify({ token: data.access_token, provider: 'github' }));
  } catch (err) {
    page(res, host, 'authorization:github:error:' + JSON.stringify({ error: 'GitHub ne répond pas, veuillez réessayer.' }));
  }
};
