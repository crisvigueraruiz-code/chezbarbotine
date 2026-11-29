# Chez Barbotine : site de l'association

Site statique (HTML, CSS, JavaScript) de l'association de céramique Chez Barbotine, à Pessac. Il est hébergé sur Vercel, et les membres modifient les contenus depuis un **espace gestion** (`/admin`), sans toucher au code.

## Pour les membres : modifier le site

1. Aller sur `https://VOTRE-SITE.vercel.app/admin` et cliquer sur **Se connecter avec GitHub**.
2. Choisir ce qu'on veut changer :
   - **Cours & ateliers** : tarifs, descriptions, « Complet » / « Bientôt », ordre d'affichage.
   - **Galerie photos** : ajouter, retirer, réordonner les photos.
   - **Accueil & contact** : titre d'accueil, e-mail, liens Instagram et HelloAsso, bandeau d'annonce.
3. Cliquer sur **Publier**. Le site se met à jour tout seul en 1 à 2 minutes.

Conseils pour les photos : 1600 px de large maximum et moins de 500 Ko (outil gratuit : squoosh.app).

## Pour la personne qui installe : mise en ligne (une seule fois)

1. **GitHub** : créer le dépôt (ex. `chezbarboutine`) et y envoyer ce dossier.
   ```bash
   git remote add origin https://github.com/TU_USUARIO/chezbarboutine.git
   git push -u origin main
   ```
2. **Vercel** : *Add New → Project*, importer le dépôt. Preset « Other », aucune commande de build.
3. **Connexion à l'espace gestion** :
   1. GitHub → *Settings → Developer settings → OAuth Apps → New OAuth App*.
      - Homepage URL : `https://VOTRE-SITE.vercel.app`
      - Authorization callback URL : `https://VOTRE-SITE.vercel.app/api/callback`
   2. Copier le *Client ID* et générer un *Client secret*.
   3. Dans Vercel → *Settings → Environment Variables*, ajouter `GITHUB_CLIENT_ID` et `GITHUB_CLIENT_SECRET`, puis redéployer.
   4. Dans `admin/config.yml`, remplacer `TU_USUARIO` par le nom d'utilisateur GitHub propriétaire du dépôt.
   5. Si le dépôt est public, ajouter la variable `GITHUB_SCOPE` = `public_repo` (plus restrictif).
4. N'importe quel membre ayant un compte GitHub avec **droit d'écriture sur le dépôt** peut se connecter. Les autres sont refusés par GitHub.

## Structure

```
index.html · galerie.html · mentions-legales.html · politique-confidentialite.html · 404.html
style.css · script.js
data/        site.json, cours.json, galerie.json  ← contenus modifiables via /admin
images/uploads/                                    ← photos envoyées via /admin
admin/       index.html, config.yml                ← espace gestion (Decap CMS)
api/         auth.js, callback.js                  ← connexion GitHub (fonctions Vercel)
vendor/ fonts/                                     ← GSAP, Lenis, polices (auto-hébergés)
vercel.json · package.json · robots.txt
```

## Points d'attention

- **Photos provisoires** : les images viennent d'Unsplash. À remplacer par celles de l'atelier via `/admin`, ce qui supprime aussi la dépendance à un service tiers (voir la politique de confidentialité).
- **Textes légaux** : mentions légales et politique de confidentialité sont à faire valider par l'association.
- **Mouvement réduit** : les animations se désactivent si l'appareil le demande, et le site reste lisible sans JavaScript.
- **Licences** : GSAP (licence gratuite GreenSock/Webflow), Lenis (MIT), Cormorant Garamond et Inter (SIL OFL).
